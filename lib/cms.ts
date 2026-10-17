import { cache } from "react";
import { getPayloadClient } from "@/lib/payload";
import { defaultProjects, defaultSiteLinks } from "@/lib/default-content";
import type { PortfolioProject } from "@/portfolio";

export type SiteLinks = typeof defaultSiteLinks;
export type ProjectCard = PortfolioProject;

const hasCMSConfiguration = () =>
  Boolean(
    process.env.PAYLOAD_SECRET &&
    (process.env.DATABASE_URL || process.env.POSTGRES_URL),
  );

export const getSiteSettings = cache(async (): Promise<SiteLinks> => {
  if (!hasCMSConfiguration()) return defaultSiteLinks;

  const payload = await getPayloadClient();
  const settings = await payload.findGlobal({
    slug: "site-settings",
    draft: false,
    overrideAccess: false,
  });

  if (settings._status !== "published") return defaultSiteLinks;

  return {
    email: settings.email || defaultSiteLinks.email,
    linkedin: settings.linkedin || defaultSiteLinks.linkedin,
    github: settings.github || defaultSiteLinks.github,
  };
});

export const getProjects = cache(async (): Promise<ProjectCard[]> => {
  if (!hasCMSConfiguration()) return defaultProjects;

  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "projects",
    draft: false,
    overrideAccess: false,
    where: { _status: { equals: "published" } },
    depth: 1,
    limit: 100,
    pagination: false,
    sort: "sortOrder",
  });

  // A configured but empty CMS stays empty. Unpublishing must not resurrect
  // fallback projects, and connection failures must surface instead of hiding edits.
  return docs.map((doc, index) => {
    const presentation = defaultProjects.find((item) => item.slug === doc.slug);
    const media = doc.image && typeof doc.image === "object" ? doc.image : null;

    return {
      id: doc.slug,
      title: doc.title,
      description: doc.description,
      github: doc.github,
      gitlab: doc.gitlab,
      techStack: (doc.techStack || []).map((item) => item.name),
      image: media?.url ?? null,
      imageAlt: media?.alt || `${doc.title} project preview`,
      number: String(index + 1).padStart(2, "0"),
      category: presentation?.category ?? "Software & experiments",
      caption: presentation?.caption ?? doc.title,
      detail: presentation?.detail,
      theme: presentation?.theme ?? "general",
    };
  });
});
