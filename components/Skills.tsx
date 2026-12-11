import { certificateNotes, skills } from "@/data/profile";
import Reveal from "./Reveal";
import Section from "./Section";
import SkillIcon from "./SkillIcon";

export default function Skills() {
  return (
    <Section id="skills" title="Skills" tone="muted">
      <Reveal className="card skills-card">
        {skills.map((group, i) => (
          <Reveal key={group.category} className="skill-row" delay={i * 80}>
            <div className="skill-head">
              <SkillIcon name={group.icon} />
              <h3 className="skill-category">{group.category}</h3>
            </div>
            <ul className="tag-list">
              {group.items.map((s) => (
                <li
                  key={s.name}
                  className={s.darkText ? "tag tag-dark-text" : "tag"}
                  style={{ backgroundColor: s.color }}
                >
                  {s.name}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </Reveal>
      <ul className="certificate-notes">
        {certificateNotes.map((note, i) => (
          <li key={note}>
            {i === 0 && "※ 자격증: "}
            {note}
          </li>
        ))}
      </ul>
    </Section>
  );
}
