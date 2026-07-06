import { NextRequest, NextResponse } from "next/server";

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
 * style-src keeps 'unsafe-inline' because Framer Motion (and Next) write inline
 * `style="..."` attributes for animation — nonces do not apply to style
 * attributes, and inline styles are a low XSS risk compared to inline scripts.
 */
export function middleware(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const isDev = process.env.NODE_ENV !== "production";

  // 'unsafe-eval' is only needed in dev for React Fast Refresh / HMR.
  const scriptSrc = isDev
    ? `'self' 'nonce-${nonce}' 'strict-dynamic' 'unsafe-eval'`
    : `'self' 'nonce-${nonce}' 'strict-dynamic'`;

  const csp = [
    `default-src 'self'`,
    `script-src ${scriptSrc}`,
    `style-src 'self' 'unsafe-inline'`,
    `img-src 'self' blob: data:`,
    `font-src 'self' data:`,
    `connect-src 'self'`,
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
