import { Section, type SectionProps } from "./Section";

export const Contact = ({ isVisible }: SectionProps) => (
  <Section id="contact" isVisible={isVisible}>
    <div className="contact__textbox">
      <h2>04. Get In Touch</h2>
      <p>Hit the button below if you want to contact me :)</p>
    </div>
    <a className="cta" href="mailto:lars.walderhaug@hotmail.com">
      Contact
    </a>
  </Section>
);
