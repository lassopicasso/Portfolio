export type Skill = {
  title: string;
  paragraphs: string[];
  keywords: string[];
};

export const skills: Skill[] = [
  {
    title: "JavaScript",
    paragraphs: [
      "I master JS vanilla on a solid level where I can use my commitment to create well-functioning solutions. I've gradually gained experience with React. I enjoy working with it, and plan to use it in the upcoming projects; Disc Golf Tour and Hangman World.",
      "From the studies I also gained some experience with NextJS and TypeScript, and further down the road I would like to build some projects using them.",
    ],
    keywords: ["React,", "TypeScript,", "NextJS"],
  },
  {
    title: "CSS",
    paragraphs: [
      "The newer projects are styled with Sass. It has some nice features and by using BEM class it lets me build neat and concise styling scripts.",
      "I have built some projects with Bootstrap, e.g. “Weatherish”.",
      "And have some experience with Tailwind, but not yet in any larger project.",
    ],
    keywords: ["Sass,", "Bootstrap,", "Tailwind"],
  },
  {
    title: "Design",
    paragraphs: [
      "At present time I've designed all my projects. With tools like Adobe XD, and following design principles, I manage to create websites that look nice with a good usability, where both UX and UI is in focus.",
    ],
    keywords: ["Adobe XD,", "UX,", "UI"],
  },
  {
    title: "Backend",
    paragraphs: [
      "I've built several REST APIs through services such as Strapi and WordPress. Also have some experience with database design and SQL from when I studied at Molde University College. Unfortunately, it's been a while. Need to strengthen this knowledge before I can start implementing it in larger projects. That is my goal.",
    ],
    keywords: ["Rest API,", "SQL"],
  },
];
