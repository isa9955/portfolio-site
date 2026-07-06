import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { sanityConfigured } from "@/sanity/env";

export const dynamic = "force-static";

export { metadata, viewport } from "next-sanity/studio";

/**
 * Sanity Studio, embedded at /studio — add or edit projects, posts, and
 * songs without touching code. Access is additionally gated by Clerk in
 * middleware.ts when Clerk keys are configured.
 */
export default function StudioPage() {
  if (!sanityConfigured) {
    return (
      <main
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          fontFamily: "var(--font-mono), monospace",
          padding: 24,
        }}
      >
        <div style={{ maxWidth: 560, lineHeight: 1.7 }}>
          <h1 style={{ fontFamily: "var(--font-display), serif" }}>
            Studio isn&apos;t configured yet
          </h1>
          <p>
            1. Create a project at sanity.io/manage
            <br />
            2. Set <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> (and optionally{" "}
            <code>NEXT_PUBLIC_SANITY_DATASET</code>) in <code>.env.local</code>
            <br />
            3. Restart the dev server and revisit <code>/studio</code>
          </p>
          <p>
            Until then the site renders the fallback content from{" "}
            <code>src/lib/site.ts</code>.
          </p>
        </div>
      </main>
    );
  }
  return <NextStudio config={config} />;
}
