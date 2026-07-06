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
import { getPosts, getProjects, getSongs } from "@/sanity/lib/fetch";

/** Serve an optional public asset only if it has actually been dropped in. */
function publicAsset(rel: string): string | undefined {
  return fs.existsSync(path.join(process.cwd(), "public", rel))
    ? `/${rel.replace(/\\/g, "/")}`
    : undefined;
}

export default async function Home() {
  // CMS-backed content with a hand-editable fallback in src/lib/site.ts.
  const [projects, songs, posts] = await Promise.all([
    getProjects(),
    getSongs(),
    getPosts(),
  ]);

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
