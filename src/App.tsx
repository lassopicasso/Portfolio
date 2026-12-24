import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { Welcome } from "./components/Welcome";
import { sections, type SectionId } from "./data/sections";
import { useActiveSection } from "./hooks/useActiveSection";
import { useScrollToHash } from "./hooks/useScrollToHash";

export const App = () => {
  const activeSection = useActiveSection();
  useScrollToHash();
  const sectionIds = sections.map(({ id }) => id);

  // Sections stay visible after you have scrolled past them
  const isReached = (id: SectionId) =>
    activeSection !== undefined &&
    sectionIds.indexOf(id) <= sectionIds.indexOf(activeSection);

  return (
    <>
      <Header activeSection={activeSection} />
      <main>
        <Welcome />
        <About isVisible={isReached("about")} />
        <Skills isVisible={isReached("skills")} />
        <Projects isVisible={isReached("projects")} />
        <Contact isVisible={isReached("contact")} />
      </main>
      <Footer />
    </>
  );
};
