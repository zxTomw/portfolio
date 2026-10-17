import { Intro } from "@/components/intro";
import { Projects } from "@/components/projects";
import { Experiences } from "@/components/experiences";
import { About } from "@/components/about";
import { getProjects, getSiteSettings } from "@/lib/cms";

export default async function Home() {
  const [projects, links] = await Promise.all([
    getProjects(),
    getSiteSettings(),
  ]);

  return (
    <main id="main">
      <Intro projectIds={projects.map((project) => project.id)} />
      <Projects projects={projects} links={links} />
      <Experiences />
      <About github={links.github} />
    </main>
  );
}
