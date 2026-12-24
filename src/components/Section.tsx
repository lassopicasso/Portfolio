import type { ReactNode } from "react";
import type { SectionId } from "../data/sections";

export type SectionProps = { isVisible: boolean };

export const Section = ({
  id,
  isVisible,
  children,
}: SectionProps & { id: SectionId; children: ReactNode }) => (
  <section id={id} className={isVisible ? "visible" : undefined}>
    {children}
  </section>
);
