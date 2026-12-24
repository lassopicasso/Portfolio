export type Project = {
  title: string;
  category: "hobby" | "study";
  text: string;
  // Date of the last code change
  updated: string;
  image: string;
  // Left out when the website no longer works
  url?: string;
  github?: string;
  technologies: string[];
};

export const projects: Project[] = [
  {
    title: "Christmas Games",
    category: "hobby",
    text: "Six mini-games with online Top 10 lists. It started as a fun project for my nephews.",
    updated: "2026-12-24",
    image: "/images/christmasgames.jpg",
    url: "https://christmasGames.netlify.app/",
    technologies: ["React Native", "Expo", "TypeScript"],
  },
  {
    title: "Hangman World",
    category: "hobby",
    text: "Guess the capitals, on one continent or in the whole world.",
    updated: "2022-11-10",
    image: "/images/hangman-world.jpg",
    url: "https://hangman-world.netlify.app/",
    github: "https://github.com/lassopicasso/hangman-world.git",
    technologies: ["React", "Sass"],
  },
  {
    title: "Holidaze",
    category: "study",
    text: "A booking site for the Bergen area. My final exam project.",
    updated: "2022-09-30",
    image: "/images/holidaze.jpg",
    github: "https://github.com/lassopicasso/exam-2.git",
    technologies: ["React", "Sass"],
  },
  {
    title: "Weatherish",
    category: "hobby",
    text: "A weather forecast with a 24-hour chart, the days ahead and favorite places.",
    updated: "2022-08-15",
    image: "/images/weatherforecast.jpg",
    url: "https://forecastsweather.netlify.app",
    github:
      "https://github.com/lassopicasso/WeatherForecast---React-Project.git",
    technologies: ["React", "Bootstrap"],
  },
  {
    title: "Running Shoes",
    category: "study",
    text: "An online shoe store with admin tools.",
    updated: "2022-08-21",
    image: "/images/runningshoes.jpg",
    github: "https://github.com/lassopicasso/running-shoes.git",
    technologies: ["JavaScript", "Sass"],
  },
  {
    title: "Community Museum",
    category: "study",
    text: "A website for a community science museum.",
    updated: "2021-10-05",
    image: "/images/museum.jpg",
    url: "https://communitymuseumm.netlify.app",
    github: "https://github.com/lassopicasso/semester-project-1-updated.git",
    technologies: ["JavaScript", "CSS"],
  },
  {
    title: "Blogland",
    category: "study",
    text: "A blog about strategy games, with WordPress as the CMS.",
    updated: "2022-04-13",
    image: "/images/blog.jpg",
    github: "https://github.com/lassopicasso/Project-Exam---updated.git",
    technologies: ["JavaScript", "CSS"],
  },
  {
    title: "RainyDays",
    category: "study",
    text: "An online store for rain jackets.",
    updated: "2022-04-11",
    image: "/images/rainydays.jpg",
    github: "https://github.com/lassopicasso/cross-course-project-update.git",
    technologies: ["JavaScript", "CSS"],
  },
];
