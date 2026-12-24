import { useEffect, useState } from "react";
import { sections, type SectionId } from "../data/sections";

const findActiveSection = (): SectionId | undefined =>
  sections.findLast(({ id }) => {
    const top = document.getElementById(id)?.getBoundingClientRect().top;
    return top !== undefined && top < window.screen.height * 0.6;
  })?.id;

export const useActiveSection = () => {
  const [activeSection, setActiveSection] = useState<SectionId>();

  useEffect(() => {
    const update = () => setActiveSection(findActiveSection());
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);

  return activeSection;
};
