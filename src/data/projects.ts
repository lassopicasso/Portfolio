export type FeaturedProject = {
  title: string;
  text: string;
  image: string;
  url: string;
  github?: string;
  githubName?: string;
  javascript: string;
  css: string;
};

export type Project = Omit<FeaturedProject, "text"> & {
  theme: string;
  date: string;
};

export const featuredProjects: FeaturedProject[] = [
  {
    title: "Christmas Games",
    text: "A collection of six Christmas mini-games with online Top 10 lists. It started as a fun project for my nephews. It's one React Native app, written in TypeScript and published as a website.",
    image: "/images/christmasgames.jpg",
    url: "https://christmasGames.netlify.app/",
    javascript: "React Native, Expo",
    css: "TypeScript",
  },
  {
    title: "Hangman World",
    text: "Hangman game that makes geography fun. Choose a continent or the world. It uses an API with capitals around the world. If the player gets a top 10 score, it will be saved in a REST API that is built in strapi and displayed on the top 10-page",
    image: "/images/hangman-world.jpg",
    url: "https://hangman-world.netlify.app/",
    github: "https://github.com/lassopicasso/hangman-world.git",
    githubName: "HangMan",
    javascript: "React",
    css: "Scss",
  },
  // {
  //   title: "Holidaze",
  //   text: "Final exam in my studies. Built a booking website for the Bergen area. Strapi and heroku as back-end. The website consists of both visitor- and admin-facing pages. It let visitors send enquiries to accommodation owners, post/read reviews of accommodation.",
  //   image: "/images/holidaze.jpg",
  //   url: "https://holidays.netlify.app",
  //   github: "https://github.com/lassopicasso/exam-2.git",
  //   javascript: "React",
  //   css: "Scss",
  // },
  // {
  //   title: "Blogland",
  //   text: "A design that covers nicely the theme of this website. Easy to navigate with sort functions that gives a good usability when searching for content. The website use headless CMS from WordPress.",
  //   image: "/images/blog.jpg",
  //   url: "https://bloglaand.netlify.app",
  //   github: "https://github.com/lassopicasso/Project-Exam---updated.git",
  //   javascript: "JS Vanilla",
  //   css: "CSS",
  // },
  // {
  //   title: "Weatherish",
  //   text: "React Project. Weather forecast which includes current weather info, 24 hours chart, 8 days interactive forecast and a favorite page with your chosen places. Much work laid down on handle the data from API by using React.",
  //   image: "/images/weatherforecast.jpg",
  //   url: "https://forecastsweather.netlify.app/",
  // },
];

export const projects: Project[] = [
  {
    title: "Christmas Games",
    theme: "Memory game",
    date: "2023-12-23",
    image: "/images/christmasgames.jpg",
    url: "https://christmasGames.netlify.app/",
    javascript: "React Native",
    css: "StyleSheet",
  },
  {
    title: "Hangman World",
    theme: "Quiz game",
    date: "2022-11-05",
    image: "/images/hangman-world.jpg",
    url: "https://hangman-world.netlify.app/",
    github: "https://github.com/lassopicasso/hangman-world.git",
    githubName: "Repo: Hangman World",
    javascript: "React",
    css: "Scss",
  },
  {
    title: "Holidaze",
    theme: "Booking service",
    date: "2022-10-03",
    image: "/images/holidaze.jpg",
    url: "https://holidays.netlify.app",
    github: "https://github.com/lassopicasso/exam-2.git",
    githubName: "Repo: Holidaze",
    javascript: "React",
    css: "Scss",
  },
  {
    title: "Weatherish",
    theme: "Weather service",
    date: "2022-07-30",
    image: "/images/weatherforecast.jpg",
    url: "https://forecastsweather.netlify.app",
    github:
      "https://github.com/lassopicasso/WeatherForecast---React-Project.git",
    githubName: "Whatever Weather",
    javascript: "React",
    css: "Bootstrap",
  },
  {
    title: "Running Shoes",
    theme: "E-commerce",
    date: "2022-03-06",
    image: "/images/runningshoes.jpg",
    url: "https://running-shoes.netlify.app",
    github: "https://github.com/lassopicasso/running-shoes.git",
    githubName: "Flying Shoes",
    javascript: "Vanilla",
    css: "Scss",
  },
  {
    title: "Community Museum",
    theme: "Museum",
    date: "2021-02-28",
    image: "/images/museum.jpg",
    url: "https://communitymuseumm.netlify.app",
    github: "https://github.com/lassopicasso/semester-project-1-updated.git",
    githubName: "Museum of Exploring",
    javascript: "Vanilla",
    css: "Vanilla",
  },
  {
    title: "Blogland",
    theme: "Blog",
    date: "2021-10-09",
    image: "/images/blog.jpg",
    url: "https://bloglaand.netlify.app",
    github: "https://github.com/lassopicasso/Project-Exam---updated.git",
    githubName: "Landblog",
    javascript: "Vanilla",
    css: "Vanilla",
  },
  {
    title: "RainyDays",
    theme: "E-commerce",
    date: "2021-02-06",
    image: "/images/rainydays.jpg",
    url: "https://rainydayss.netlify.app",
    github: "https://github.com/lassopicasso/cross-course-project-update.git",
    githubName: "Bergen",
    javascript: "Vanilla",
    css: "Vanilla",
  },
];
