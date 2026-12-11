import type { Problem, Project } from "@/data/types";
import type { ProjectSlide } from "@/data/images";
import ImageSlider from "./ImageSlider";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="project-row">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

// 배열이면 점 목록으로, 문장 하나면 그대로
function textOrList(value: string | string[]) {
  if (!Array.isArray(value)) return value;
  return (
    <ul>
      {value.map((v) => (
        <li key={v}>{v}</li>
      ))}
    </ul>
  );
}

// 제목만 보이다가 누르면 펼쳐진다
function ProblemItem({ problem }: { problem: Problem }) {
  const alternatives = problem.alternatives ?? [];
  const rows: { label: string; value?: React.ReactNode }[] = [
    { label: "문제 상황", value: problem.situation },
    { label: "측정", value: problem.measure },
    { label: "원인", value: textOrList(problem.cause) },
    {
      label: "고려했던 방법",
      value: alternatives.length > 0 && (
        <ul>
          {alternatives.map((a) => (
            <li key={a.option}>
              <strong>{a.option}</strong>: {a.reason}
            </li>
          ))}
        </ul>
      ),
    },
    { label: "해결", value: textOrList(problem.solution) },
    { label: "결과", value: problem.result },
  ];

  return (
    <details className="problem">
      <summary>{problem.title}</summary>
      <dl className="problem-body">
        {rows.map((r) =>
          r.value ? (
            <div key={r.label}>
              <dt>{r.label}</dt>
              <dd>{r.value}</dd>
            </div>
          ) : null
        )}
      </dl>
    </details>
  );
}

export default function ProjectCard({
  project,
  index,
  slides,
}: {
  project: Project;
  index: number;
  slides: ProjectSlide[];
}) {
  return (
    <article className="project">
      <h3 className="project-title">
        <span className="project-index">{String(index + 1).padStart(2, "0")}</span> {project.title}
      </h3>

      <div className="project-content">
        <div className="project-text">
          {project.summary && <p>{project.summary}</p>}
          {project.work && <p>{project.work}</p>}
          {project.motivation && <p>{project.motivation}</p>}
          {project.result && <p>{project.result}</p>}
          {project.role && <p className="project-role">{project.role}</p>}
        </div>

        <dl className="project-info">
          <Row label="참여 인원">{project.team}</Row>
          <Row label="개발 기간">{project.period}</Row>
          {project.bullets.length > 0 && (
            <Row label="주요 기능">
              <ul className="project-bullets">
                {project.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </Row>
          )}
          <Row label="기술 스택">{project.stack.join(", ")}</Row>
          {project.problems.length > 0 && (
            <Row label="문제 해결">
              <div className="problem-list">
                {project.problems.map((p) => (
                  <ProblemItem key={p.title} problem={p} />
                ))}
              </div>
            </Row>
          )}
        </dl>

        {project.links.length > 0 && (
          <div className="project-links">
            {project.links.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noreferrer">
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>

      {/* 사진이 없는 프로젝트(포트폴리오 사이트 등)는 사진 칸을 그리지 않는다 */}
      {slides.length > 0 && <ImageSlider slides={slides} title={project.title} />}
    </article>
  );
}
