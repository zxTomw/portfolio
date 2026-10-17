import { projectList, socialLinks } from "@/portfolio";

// Shared by the unconfigured local preview and the explicit CMS seed command.
export const defaultSiteLinks = socialLinks;
export const defaultProjects = projectList.map((project) => ({
  ...project,
  slug: project.id,
}));
