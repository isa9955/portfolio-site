/** @type {import('next').NextConfig} */

// Security headers applied to every response.
// NOTE: Content-Security-Policy is intentionally NOT here — it is generated
// per-request with a fresh nonce in middleware.ts (the strongest form of CSP).
const securityHeaders = [
  // Force HTTPS for 2 years, including subdomains, and allow preload-list submission.
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  // Disallow the site being embedded in an <iframe> anywhere (clickjacking defense).
  { key: "X-Frame-Options", value: "DENY" },
  // Stop browsers from MIME-sniffing responses away from the declared content-type.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Only send the origin (not the full path) on cross-origin navigations.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Explicitly deny access to powerful browser features this site never uses.
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  // Opt out of cross-origin DNS prefetch metadata.
  { key: "X-DNS-Prefetch-Control", value: "off" },
  // Isolate this origin's browsing context group (Spectre-class defense).
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false, // don't advertise the framework in the X-Powered-By header
  images: {
    // Song cover art uploaded through Sanity Studio.
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
