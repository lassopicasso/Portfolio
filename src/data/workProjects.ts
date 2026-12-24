export type WorkProject = {
  title: string;
  period: string;
  team: string;
  text: string;
  contributions: string[];
  image: string;
  technologies: string[];
  links: { label: string; url: string }[];
};

export const workProjects: WorkProject[] = [
  {
    title: "Altinn Inbox",
    period: "October 2026 – present",
    team: "Small team",
    text: "The inbox in Altinn, where people and businesses get messages from Norwegian public agencies.",
    contributions: [
      "Improved screen reader and keyboard support in the inbox, menus and dialogs",
      "Brought the main menu over to a new design, in the app and in the shared component library",
      "Added analytics that show how search and filters are used",
    ],
    image: "/images/altinn-inbox.svg",
    technologies: ["React", "TypeScript", "GraphQL"],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/Altinn/dialogporten-frontend",
      },
      {
        label: "Altinn Components",
        url: "https://github.com/Altinn/altinn-components",
      },
      {
        label: "My commits",
        url: "https://github.com/Altinn/dialogporten-frontend/commits?author=lassopicasso",
      },
    ],
  },
  {
    title: "Altinn Studio",
    period: "February 2023 – October 2026",
    team: "Large team",
    text: "The platform Norwegian public agencies use to build, deploy and run digital services on Altinn 3.",
    contributions: [
      "Had the main responsibility for remaking the Designer, the visual form builder, for version 9 of Altinn apps",
      "Built the new C# API endpoints that the Designer needed for version 9",
      "Built an image upload component from scratch, without dependencies, where people can crop their images",
      "Built Designer tools for subforms, task navigation and validation rules",
      "Replaced old components with a shared library based on the public sector's design system",
      "Improved accessibility in the forms people fill in",
    ],
    image: "/images/altinn-studio.svg",
    technologies: ["React", "TypeScript", "C#"],
    links: [
      { label: "GitHub", url: "https://github.com/Altinn/altinn-studio" },
      {
        label: "My commits",
        url: "https://github.com/Altinn/altinn-studio/commits?author=lassopicasso",
      },
    ],
  },
];
