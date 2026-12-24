import { useState } from "react";
import { skills } from "../data/skills";
import { Section, type SectionProps } from "./Section";

export const Skills = ({ isVisible }: SectionProps) => {
  const [selectedSkill, setSelectedSkill] = useState(skills[0]);
  const [intro, ...blocks] = selectedSkill.paragraphs;

  return (
    <Section id="skills" isVisible={isVisible}>
      <h2>02. My Skills</h2>
      <div className="skills">
        <ul className="skills__nav">
          {skills.map((skill) => (
            <li key={skill.title}>
              <button
                className={`skills__nav-link ${
                  skill === selectedSkill ? "skills__nav-link--active" : ""
                }`}
                aria-pressed={skill === selectedSkill}
                onClick={() => setSelectedSkill(skill)}
              >
                {skill.title}
              </button>
            </li>
          ))}
        </ul>
        <div className="skills__content">
          <div>
            <h3>{selectedSkill.title}</h3>
            <p>
              {intro}
              {blocks.map((block) => (
                <span key={block} className="text--block">
                  {block}
                </span>
              ))}
            </p>
          </div>
          <div>
            <span className="keywords">Keywords</span>
            <ul className="keywords-wrapper">
              {selectedSkill.keywords.map((keyword) => (
                <li key={keyword}>{keyword}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
};
