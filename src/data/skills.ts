export type Skill = {
  title: string;
  paragraphs: string[];
  keywords: string[];
};

export const skills: Skill[] = [
  {
    title: "JavaScript",
    paragraphs: [
      "I work with React and TypeScript at Digdir, where I develop Altinn Inbox. Before that, I used them to develop Altinn 3 in Altinn Studio.",
      "I also use them in my own projects, such as this portfolio. I have a little experience with React Native and Expo too, from building Christmas Games.",
    ],
    keywords: ["React,", "TypeScript,", "React Native,", "Expo"],
  },
  {
    title: "CSS",
    paragraphs: [
      "These days I usually use CSS Modules, which keep the styles for each component separate.",
      "I've also styled several of my own projects with Sass and BEM class names, including this portfolio. I've used Bootstrap in “Weatherish”, and have some experience with Tailwind.",
    ],
    keywords: ["CSS Modules,", "Sass,", "Bootstrap,", "Tailwind"],
  },
  {
    title: "Design",
    paragraphs: [
      "At Digdir, I work closely with designers.",
      "I've designed my own projects myself, with tools like Adobe XD. I aim for websites that look nice and are easy to use, with both UX and UI in focus.",
    ],
    keywords: ["Adobe XD,", "UX,", "UI"],
  },
  {
    title: "Backend",
    paragraphs: [
      "Frontend is my main field, but I also work on the parts closest to it. On Altinn Inbox we use GraphQL in a backend for frontend (BFF), and at Altinn Studio I also worked with C#.",
      "In my own projects, I've built REST APIs with Strapi and WordPress. I also learned SQL and database design at Molde University College.",
    ],
    keywords: ["GraphQL,", "C#,", "REST API,", "SQL"],
  },
];
