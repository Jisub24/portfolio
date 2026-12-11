import { profile } from "@/data/profile";
import AboutIcon, { type AboutIconName } from "./AboutIcon";
import Reveal from "./Reveal";
import Section from "./Section";

const items: { icon: AboutIconName; label: string; value: string }[] = [
  { icon: "person", label: "이름", value: profile.name },
  { icon: "pin", label: "위치", value: profile.location },
  { icon: "mail", label: "이메일", value: profile.email },
  { icon: "pencil", label: "학력", value: profile.education },
];

// **굵게** 표시한 부분만 <strong>으로 바꾼다
function withBold(text: string) {
  return text.split("**").map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part));
}

export default function About() {
  return (
    <Section id="about" title="About me">
      <ul className="about-grid">
        {items.map((item, i) => (
          <Reveal as="li" key={item.label} className="about-item" delay={i * 80}>
            <AboutIcon name={item.icon} />
            <div>
              <p className="about-label">{item.label}</p>
              <p className="about-value">{item.value}</p>
            </div>
          </Reveal>
        ))}
      </ul>

      <div className="about-text">
        {profile.about.map((p, i) => (
          <p key={i}>{withBold(p)}</p>
        ))}
      </div>
    </Section>
  );
}
