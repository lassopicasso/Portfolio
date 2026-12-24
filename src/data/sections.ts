export const sections = [
  { id: "about", label: "01. About" },
  { id: "skills", label: "02. Skills" },
  { id: "projects", label: "03. Projects" },
  { id: "contact", label: "04. Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
