import { client } from "./client";
import { sanityConfigured } from "../env";
import {
  projects as fallbackProjects,
  posts as fallbackPosts,
  songs as fallbackSongs,
  type Post,
  type Project,
  type Song,
} from "@/lib/site";

/*
  CMS reads with a safety net: whenever Sanity isn't configured, returns
  nothing, or errors, the site renders the hand-editable content in
  src/lib/site.ts. Content edits therefore can never take the site down.
*/

const REVALIDATE = { next: { revalidate: 300 } };

const MONTHS = [
  "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
  "JUL", "AUG", "SEP", "OCT", "NOV", "DEC",
];

function displayDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export async function getProjects(): Promise<Project[]> {
  if (!sanityConfigured) return fallbackProjects;
  try {
    const rows = await client.fetch<Project[]>(
      `*[_type == "project"] | order(order asc, year desc) {
        kicker, title, blurb, tags, year, palette, href
      }`,
      {},
      REVALIDATE,
    );
    return rows.length > 0 ? rows : fallbackProjects;
  } catch (err) {
    console.error("[sanity] projects fetch failed", err);
    return fallbackProjects;
  }
}

export async function getSongs(): Promise<Song[]> {
  if (!sanityConfigured) return fallbackSongs;
  try {
    const rows = await client.fetch<Song[]>(
      `*[_type == "song"] | order(order asc) {
        title, artist, "cover": cover.asset->url
      }`,
      {},
      REVALIDATE,
    );
    return rows.length > 0 ? rows : fallbackSongs;
  } catch (err) {
    console.error("[sanity] songs fetch failed", err);
    return fallbackSongs;
  }
}

export async function getPosts(): Promise<Post[]> {
  if (!sanityConfigured) return fallbackPosts;
  try {
    const rows = await client.fetch<
      { title: string; publishedAt: string; href?: string }[]
    >(
      `*[_type == "post"] | order(publishedAt desc) {
        title, publishedAt, href
      }`,
      {},
      REVALIDATE,
    );
    if (rows.length === 0) return fallbackPosts;
    return rows.map((r) => ({
      title: r.title,
      date: displayDate(r.publishedAt),
      href: r.href ?? "#",
    }));
  } catch (err) {
    console.error("[sanity] posts fetch failed", err);
    return fallbackPosts;
  }
}
