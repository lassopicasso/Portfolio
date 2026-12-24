import { useTypewriter } from "../hooks/useTypewriter";
import { SocialMedia } from "./SocialMedia";

// The text is typed one character at a time, and each link in one step
const STEPS = [
  ..."Hi! I'm Lars, a frontend developer. Here you can get to ",
  <a key="about" href="#about">
    know me
  </a>,
  ..." and ",
  <a key="projects" href="#projects">
    my projects
  </a>,
  ".",
];

// Pauses after "Hi! " and after the first sentence
const PAUSES = { 4: 600, 36: 650 };

export const Welcome = () => {
  const typedSteps = useTypewriter(STEPS.length, PAUSES);

  return (
    <section className="welcome">
      <SocialMedia className="welcome__social-media" />
      <div className="welcome__main">
        <h1>Greetings and welcome to my portfolio!</h1>
        <div className="welcome__typewriter">
          <p>{STEPS.slice(0, typedSteps)}</p>
        </div>
        <a className="welcome__cta cta" href="#about">
          Scroll Down
        </a>
      </div>
    </section>
  );
};
