import { About } from "@/components/home/About";
import { Capabilities } from "@/components/home/Capabilities";
import { Contact } from "@/components/home/Contact";
import { Experience } from "@/components/home/Experience";
import { Hero } from "@/components/home/Hero";
import { Loader } from "@/components/home/Loader";
import { Projects } from "@/components/home/Projects";
import { WorkTurn } from "@/components/home/WorkTurn";

export default function Home() {
  return (
    <>
      <Loader />
      <main id="main">
        <Hero />
        <div data-tone="night">
          <About />
          <Capabilities />
        </div>
        <WorkTurn />
        <Projects />
        <Experience />
      </main>
      <Contact />
    </>
  );
}
