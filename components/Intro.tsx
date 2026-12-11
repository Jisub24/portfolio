import { profile } from "@/data/profile";
import Reveal from "./Reveal";

export default function Intro() {
  return (
    <section id="top" className="intro">
      <div className="container">
        <Reveal>
          <p className="intro-greeting">{profile.greeting}</p>
        </Reveal>
        <Reveal delay={120}>
          {/* **로 감싼 부분은 초록 글씨 */}
          <h1 className="intro-title">
            <span>
              {profile.headline
                .split("**")
                .map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part))}
            </span>
            <span>{profile.name}입니다.</span>
          </h1>
        </Reveal>
        <Reveal delay={180}>
          <p className="intro-text">{profile.intro}</p>
        </Reveal>
        <Reveal className="intro-buttons" delay={240}>
          <a href="#projects" className="intro-button intro-button-primary">
            프로젝트 보기 <span className="intro-arrow">→</span>
          </a>
          <a href="#contact" className="intro-button">
            연락하기
          </a>
        </Reveal>
        <Reveal className="intro-links" delay={320}>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </Reveal>
      </div>
    </section>
  );
}
