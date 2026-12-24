import { Section, type SectionProps } from "./Section";

export const About = ({ isVisible }: SectionProps) => (
  <Section id="about" isVisible={isVisible}>
    <div className="about__wrapper">
      <h2>01. About Me</h2>
      <div className="about__image-wrapper">
        <div className="about__image" />
      </div>
      <div className="about__text">
        <p>
          When I was young, my dream was to become a professional footballer, but
          that didn't happen. Since then, I've done other things; studied Sports
          Science, got an MBA in finance and studied Information Technology. I've
          been bartender, UCP assistant and financial controller. After the MBA I
          studied a year of Information Technology to strengthen my skills, and
          it was then I got my eyes opened to IT Development.{" "}
          <span>
            It allows me to solve challenges by creating elements and functions
            that others can enjoy using.
          </span>
        </p>
        <p>
          Now, October 16th, I've finished my 2-year studies in Front-end
          development. Here I've learned the A to Z steps in developing websites.
          Design, prototype and with main focus on building the websites. Check
          out my <a href="#">links at top</a> and my skills and projects below if
          you want to learn more. 😊
        </p>
      </div>
    </div>
  </Section>
);
