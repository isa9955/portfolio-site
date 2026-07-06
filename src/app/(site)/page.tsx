import fs from "node:fs";
import path from "node:path";
import Hero from "@/components/Hero";
import NeonRoom from "@/components/NeonRoom";
import Pathway from "@/components/Pathway";
import ProjectsRail from "@/components/ProjectsRail";
import SkillsMarquee from "@/components/SkillsMarquee";
import ResumeCta from "@/components/ResumeCta";
import OnRepeat from "@/components/OnRepeat";
import Writing from "@/components/Writing";
import Contact from "@/components/Contact";
import { projects, songs, posts } from "@/lib/site";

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
      <ProjectsRail projects={projects} />
      <SkillsMarquee />
      <ResumeCta />
      <OnRepeat songs={songs} />
      <Writing posts={posts} />
      <Contact />
    </main>
  );
}
