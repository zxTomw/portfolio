import { Intro } from "@/components/intro";
import { Projects } from "@/components/projects";
import { Experiences } from "@/components/experiences";
import { About } from "@/components/about";

export default function Home() {
  return (
    <main id="main">
      <Intro />
      <Projects />
      <Experiences />
      <About />
    </main>
  );
}
