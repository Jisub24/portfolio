import { experiences } from "@/data/profile";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ul className="timeline">
        {experiences.map((e, i) => (
          <Reveal as="li" key={e.name} className="timeline-item" delay={i * 120}>
            <p className="timeline-period">{e.period}</p>
            <h3 className="timeline-title">
              <span className="timeline-name">{e.name}</span> · {e.role}
            </h3>
            <p>{e.description}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
