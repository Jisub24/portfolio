import type { SkillIconName } from "@/data/types";

const LINE = "#ffffff";
const BASE = "#1f3d2c";
const POINT = "#15803d";

const shapes: Record<SkillIconName, React.ReactNode> = {
  // 코드가 뜬 모니터
  language: (
    <>
      <path d="M20 35h8v7h-8z" fill={BASE} />
      <path d="M14 43h20" />
      <rect x="4" y="6" width="40" height="29" rx="3" fill={BASE} />
      <rect x="9" y="11" width="30" height="19" rx="1" fill={POINT} />
      <path d="m18 16-5 4.5 5 4.5M30 16l5 4.5-5 4.5M26 15l-4 11" />
    </>
  ),
  // 브라우저 창
  frontend: (
    <>
      <rect x="4" y="7" width="40" height="34" rx="3" />
      <path d="M4 16v-6a3 3 0 0 1 3-3h34a3 3 0 0 1 3 3v6z" fill={BASE} />
      <path d="M9.5 11.5h.01M14.5 11.5h.01M19.5 11.5h.01" strokeWidth="3" />
      <rect x="9" y="21" width="13" height="15" rx="1" fill={POINT} />
      <path d="M27 22h12M27 28.5h12M27 35h7" />
    </>
  ),
  // 막대그래프
  data: (
    <>
      <path d="M5 5v38h38" />
      <rect x="11" y="26" width="7" height="12" rx="1" fill={BASE} />
      <rect x="22" y="18" width="7" height="20" rx="1" fill={POINT} />
      <rect x="33" y="9" width="7" height="29" rx="1" fill={BASE} />
    </>
  ),
  // 서버
  backend: (
    <>
      <rect x="5" y="5" width="38" height="12" rx="3" fill={BASE} />
      <rect x="5" y="18" width="38" height="12" rx="3" fill={POINT} />
      <rect x="5" y="31" width="38" height="12" rx="3" fill={BASE} />
      <path d="M12 11h.01M17 11h.01M12 24h.01M17 24h.01M12 37h.01M17 37h.01" strokeWidth="3.5" />
      <path d="M27 11h10M27 24h10M27 37h10" />
    </>
  ),
  // 구름과 연결선
  deploy: (
    <>
      <path d="M24 29v10M12 29v5M36 29v5" />
      <path
        d="M13 30a8.5 8.5 0 0 1-.8-17A12 12 0 0 1 35 14.6 7.8 7.8 0 0 1 35.5 30z"
        fill={BASE}
      />
      <circle cx="12" cy="37" r="3" fill={POINT} />
      <circle cx="24" cy="41" r="3" fill={POINT} />
      <circle cx="36" cy="37" r="3" fill={POINT} />
    </>
  ),
};

export default function SkillIcon({ name }: { name: SkillIconName }) {
  return (
    <svg
      className="skill-icon"
      viewBox="0 0 48 48"
      width="40"
      height="40"
      fill="none"
      stroke={LINE}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {shapes[name]}
    </svg>
  );
}
