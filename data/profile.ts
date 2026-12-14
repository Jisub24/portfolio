import type { Experience, Profile, SkillGroup } from "./types";

// TODO 표시가 있는 값은 직접 채워 주세요.
export const profile: Profile = {
  name: "박지섭",
  greeting: "안녕하세요.",
  headline: "**데이터 기반** 웹 개발자",
  intro:
    "기획·개발·데이터 분석을 두루 경험하며, 사용자 관점에서 찾은 문제를 데이터로 확인하고 개선하는 개발을 지향합니다.",
  location: "인천광역시",
  email: "pjs11245370@gmail.com",
  github: "https://github.com/Jisub24",
  education: "가톨릭대학교 컴퓨터공학과",
  // **별표 두 개**로 감싼 부분은 굵게 나옵니다.
  about: [
    "안녕하세요. 가톨릭대학교에서 컴퓨터공학을 전공했고, **프론트엔드 개발에서 출발해 기획(PM)까지 맡아 온 신입 웹 개발자**입니다. 최근에는 데이터 분석 역량을 키우며 데이터 기반 웹 개발자로 방향을 넓히고 있습니다.",
    "셈틀쟁이 학회의 학술제 프로젝트 **'경기 파트너스'에서 프론트엔드**를 맡아, 기획한 기능을 화면으로 구현하고 API를 연결해 서비스를 완성했습니다. 이 과정에서 아이디어를 구현으로 연결하는 일의 가치를 배워 프론트엔드 개발로 방향을 잡았습니다. 일상에서는 알지 못했던 문제를 마주하고, 이를 직접 해결해 본 경험이 그 출발점이었습니다.",
    "멋쟁이사자처럼 프론트엔드 부트캠프에서는 **PM을 맡아 반려동물 용품 거래 서비스**를 만들었습니다. OpenAI 임베딩으로 상품과 검색어의 유사도를 비교하는 검색을 구현하고, 의도와 다른 결과를 하나씩 확인하며 기준을 수정했습니다. 이 과정에서 기능이 '동작하는 것'과 '원하는 결과를 주는 것'을 구분해 보는 역량을 키웠습니다.",
    "최근에는 **데이터 분석으로 관심을 넓혀** 빅데이터분석기사를 준비하고 있으며, 서울시 공공데이터와 현장 측정 데이터를 수집·정제하고 분석해, 가공되지 않은 데이터를 사용자가 이해할 수 있는 화면으로 연결하는 경험을 쌓고 있습니다.",
  ],
};

export const skills: SkillGroup[] = [
  {
    category: "Language",
    icon: "language",
    items: [
      { name: "TypeScript", color: "#3178c6" },
      { name: "JavaScript", color: "#f7df1e", darkText: true },
      { name: "Kotlin", color: "#7f52ff" },
    ],
  },
  {
    category: "Frontend",
    icon: "frontend",
    items: [
      { name: "HTML", color: "#c9401a" },
      { name: "CSS", color: "#1572b6" },
      { name: "Tailwind CSS", color: "#06b6d4", darkText: true },
      { name: "React", color: "#61dafb", darkText: true },
      { name: "Next.js", color: "#000000" },
    ],
  },
  {
    category: "Data",
    icon: "data",
    items: [
      { name: "Python", color: "#2b5b84" },
      { name: "SQL", color: "#e38c00", darkText: true },
      { name: "NumPy", color: "#4dabcf", darkText: true },
    ],
  },
  {
    category: "Backend",
    icon: "backend",
    items: [
      { name: "Supabase", color: "#8fd14f", darkText: true },
      { name: "PostgreSQL", color: "#31539f" },
    ],
  },
  {
    category: "Deployment & Tools",
    icon: "deploy",
    items: [
      { name: "Git", color: "#f05032", darkText: true },
      { name: "GitHub", color: "#0969da" },
      { name: "Vercel", color: "#000000" },
      { name: "Netlify", color: "#00c7b7", darkText: true },
      { name: "Figma", color: "#a259ff", darkText: true },
    ],
  },
];

// Skills 박스 아래에 '※ 자격증:'으로 시작하는 작은 글씨
export const certificateNotes: string[] = [
  "SQL 개발자(SQLD), 데이터분석 준전문가(ADsP) · 한국데이터산업진흥원",
  "정보처리기사 · 한국산업인력공단",
  "OPIc IM1 · ACTFL",
];

// 적은 순서대로 화면에 나옵니다. 최신 활동을 위에 적어 주세요.
export const experiences: Experience[] = [
  {
    name: "멋쟁이사자처럼",
    period: "2025.08 - 2026.02",
    role: "프론트엔드 부트캠프",
    description:
      "HTML, CSS, Tailwind CSS, JavaScript, TypeScript, React, Next.js, Git과 같은 프론트엔드 개발 전반에 대한 학습을 했습니다. 그리고 교육 마지막 과정인 한 달간의 팀 프로젝트에서는 PM을 맡아 일정 조율과 업무 분배를 담당하며 프로젝트를 기한 내 완수했습니다. 이를 통해 지식뿐만 아니라 진행 상황을 공유하고 의견을 조율하며 함께 일하는 협업 방식도 배웠습니다.",
  },
  {
    name: "셈틀쟁이",
    period: "2025.03 - 2025.12",
    role: "학회",
    description:
      "교내 학과 학술제에 참여해, 주민이 함께 지역 문제의 해결 방안을 만들어 제안하는 시민 참여 플랫폼 '경기 파트너스'를 6인 팀으로 개발하며 프론트엔드를 맡았습니다.",
  },
  {
    name: "ALCUK(알쿡)",
    period: "2024.05 - 2025.02",
    role: "알고리즘 동아리",
    description:
      "다양한 알고리즘 문제 풀이를 지속하며 논리적 사고력과 문제 해결 능력을 키웠습니다.",
  },
  {
    name: "가톨릭대학교 컴퓨터공학과 학생회",
    period: "2024.03 - 2024.12",
    role: "부회장",
    description:
      "복수전공생이 늘면서 컴퓨터공학과 1전공생이 졸업에 필요한 전공 과목을 수강하지 못하는 일이 학기마다 반복됐습니다. 학과 학생회 부회장으로서 학생들의 사례를 모아 학생들이 어떤 과목에서 수강신청에 어려움을 겪었는지 조사했고 이를 바탕으로 교내 학생회 간담회에서 컴퓨터공학과의 수강신청 절차를 개선해 달라고 건의했습니다. 1전공생에게 먼저 수강신청할 수 있는 기간을 주고, 이후 복수전공생도 신청할 수 있도록 신청 순서를 조정하는 방안을 제안했습니다. 이 제안이 반영돼 1전공생 우선 수강신청 제도가 도입됐고, 컴퓨터공학과 1전공생이 졸업에 필요한 전공 과목을 먼저 신청할 수 있게 됐습니다.",
  },
  {
    name: "가톨릭대학교 중앙 보드게임 동아리",
    period: "2022.07 - 2022.12",
    role: "회장",
    description:
      "교내 중앙동아리인 보드게임 동아리에서 회장을 맡아 동아리 운영 전반을 담당했습니다. 신입 부원 모집을 기획하고 진행했으며, 매주 수요일 정기 모임을 열어 게임 준비와 장소 대여, 참석 관리를 맡았습니다. 또한 교내 동아리 행사와 축제에 참가해 체험 부스를 기획하고, 부원들과 역할을 나누어 운영을 진행했습니다.",
  },
];
