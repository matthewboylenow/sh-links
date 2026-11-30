import data from "../data/links.json";

export type Link = {
  id: string;
  title: string;
  url: string;
  note?: string;
  label?: string;
  /** ISO date with offset. Item hides before this. */
  start?: string;
  /** ISO date with offset. Item hides at or after this. */
  end?: string;
};

export type Post = Link & {
  /** Public image URL for the grid tile (same image as the Instagram post). */
  image: string;
  alt?: string;
  /** Date the post went out, ISO. Newest first. */
  postedAt?: string;
  bufferId?: string;
};

export type Section = { id: string; title: string; links: Link[] };

export type Parish = {
  mass: { days: string; times: string }[];
  confession?: string;
  address: string;
  phone: string;
  officeHours?: string;
  maps: { apple: string; google: string };
};

export type LinksData = {
  meta: { updatedAt: string; note?: string };
  parish: Parish;
  featured: Link[];
  posts: Post[];
  sections: Section[];
};

function isLive<T extends Link>(item: T, now: number) {
  if (item.start && Date.parse(item.start) > now) return false;
  if (item.end && Date.parse(item.end) <= now) return false;
  return true;
}

export function getLinks(): LinksData {
  const d = data as LinksData;
  const now = Date.now();
  // The grid is the three newest Instagram posts that send people to a link.
  // A post's `start` is the moment it goes out, so scheduled posts appear on time.
  const when = (p: Post) => Date.parse(p.start ?? p.postedAt ?? "0");
  const posts = d.posts
    .filter((p) => isLive(p, now))
    .sort((a, b) => when(b) - when(a))
    .slice(0, 3);
  return {
    meta: d.meta,
    parish: d.parish,
    featured: d.featured.filter((l) => isLive(l, now)),
    posts,
    sections: d.sections
      .map((s) => ({ ...s, links: s.links.filter((l) => isLive(l, now)) }))
      .filter((s) => s.links.length > 0),
  };
}

/** Tag links into our own sites so link-in-bio traffic shows up in analytics. */
export function tracked(url: string, id: string) {
  try {
    const u = new URL(url);
    if (!/(^|\.)sainthelen\.org$/.test(u.hostname)) return url;
    if (!u.searchParams.has("utm_source")) {
      u.searchParams.set("utm_source", "link_in_bio");
      u.searchParams.set("utm_medium", "social");
      u.searchParams.set("utm_campaign", "link_in_bio");
      u.searchParams.set("utm_content", id);
    }
    return u.toString();
  } catch {
    return url;
  }
}
