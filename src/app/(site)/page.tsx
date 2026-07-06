import fs from "node:fs";
import path from "node:path";
import Hero from "@/components/Hero";
import NeonRoom from "@/components/NeonRoom";
import Pathway from "@/components/Pathway";

/** Serve an optional public asset only if it has actually been dropped in. */
function publicAsset(rel: string): string | undefined {
  return fs.existsSync(path.join(process.cwd(), "public", rel))
    ? `/${rel.replace(/\\/g, "/")}`
    : undefined;
}

export default function Home() {
  return (
    <main>
      <Hero />
      <NeonRoom figuresSrc={publicAsset("images/room-figures.png")} />
      <Pathway
        imageSrc={
          publicAsset("images/pathway.png") ?? "/images/pathway.svg"
        }
      />
    </main>
  );
}
