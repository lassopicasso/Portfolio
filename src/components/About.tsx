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
          I'm a frontend developer at the Norwegian Digitalisation Agency
          (Digdir) in Oslo, where I've worked since February 2023. I'm part of
          Arbeidsflate, a small team that develops Altinn Inbox. We also
          contribute to Altinn Components, which we develop together with other
          teams. Before that, I worked on Altinn 3 in the much larger Altinn
          Studio team. Moving to a smaller team has given me more
          responsibility.{" "}
          <span>
            I like building user-friendly products and solving problems that make
            a positive difference in people's everyday lives.
          </span>
        </p>
        <p>
          My way here wasn't a straight line. When I was young, my dream was to
          become a professional footballer. Instead I studied sports science, got
          an MBA in finance and worked as a financial controller. A year of
          information technology opened my eyes to development, and I went on to
          complete a 2-year program in front-end development in 2022. I also work
          part-time as a personal assistant.
        </p>
        <p>
          Check out my <a href="#">links at the top</a>, and my skills and
          projects below, if you want to know more. 😊
        </p>
      </div>
    </div>
  </Section>
);
