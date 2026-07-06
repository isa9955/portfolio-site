import { NextRequest, NextResponse } from "next/server";
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

/**
 * Generates a fresh Content-Security-Policy with a per-request nonce.
 *
 * Why a nonce instead of a static CSP header in next.config?
 *  - script-src can be locked to 'self' + this exact nonce + 'strict-dynamic',
 *    so an injected inline <script> without the nonce simply will not execute.
 *    This is the strongest practical XSS mitigation.
 *  - Next.js automatically stamps the nonce onto the framework's own <script>
 *    tags when it sees a nonce in the CSP, so the app keeps working.
 *
 * style-src keeps 'unsafe-inline' because Framer Motion, Sanity Studio
 * (styled-components), and Next write inline `style="..."` attributes —
 * nonces do not apply to style attributes, and inline styles are a low XSS
 * risk compared to inline scripts.
 *
 * Third-party allowances (each tied to one feature):
 *  - challenges.cloudflare.com  → Cloudflare Turnstile script + widget iframe
 *  - *.sanity.io                → Studio/API traffic (incl. live listeners)
 *  - cdn.sanity.io              → CMS-hosted cover art
 */
function applySecurityHeaders(request: NextRequest): NextResponse {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const isDev = process.env.NODE_ENV !== "production";

  // 'unsafe-eval' is only needed in dev for React Fast Refresh / HMR.
  // The challenges.cloudflare.com host entry is a fallback for browsers
  // without 'strict-dynamic'; with it, trust flows from our nonced loader.
  const scriptSrc = isDev
    ? `'self' 'nonce-${nonce}' 'strict-dynamic' 'unsafe-eval' https://challenges.cloudflare.com`
    : `'self' 'nonce-${nonce}' 'strict-dynamic' https://challenges.cloudflare.com`;

  const csp = [
    `default-src 'self'`,
    `script-src ${scriptSrc}`,
    `style-src 'self' 'unsafe-inline'`,
    `img-src 'self' blob: data: https://cdn.sanity.io`,
    `font-src 'self' data:`,
    `connect-src 'self' https://*.sanity.io wss://*.sanity.io`,
    `media-src 'self'`,
    `worker-src 'self' blob:`,
    `frame-src https://challenges.cloudflare.com`,
    `object-src 'none'`,
    `base-uri 'self'`,
    `form-action 'self'`,
    `frame-ancestors 'none'`,
    `upgrade-insecure-requests`,
  ]
    .join("; ")
    .replace(/\s{2,}/g, " ")
    .trim();

  // Pass the nonce down to the app (server components can read it) and set CSP.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

const isStudioRoute = createRouteMatcher(["/studio(.*)"]);

// Clerk gates the Studio only when its keys exist, so the site still builds
// and runs (with /studio protected solely by Sanity's own login) before
// Clerk is configured.
const clerkEnabled = Boolean(
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY &&
    process.env.CLERK_SECRET_KEY,
);

export default clerkEnabled
  ? clerkMiddleware(async (auth, request) => {
      if (isStudioRoute(request)) await auth.protect();
      return applySecurityHeaders(request);
    })
  : applySecurityHeaders;

export const config = {
  // Run on all paths except static assets and image optimizer output.
  matcher: [
    {
      source: "/((?!_next/static|_next/image|favicon.ico).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
