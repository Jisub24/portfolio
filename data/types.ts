export type Profile = {
  name: string;
  greeting: string; // 맨 위 큰 제목 바로 위의 작은 글씨
  headline: string; // 맨 위 큰 제목 첫 줄. **로 감싼 부분은 초록 글씨
  intro: string; // 맨 위 이름 아래의 작은 글씨
  location: string;
  email: string;
  github: string;
  education: string;
  about: string[]; // About me 소개글. 문단 하나를 따옴표 하나로 적는다
};

export type SkillIconName = "language" | "frontend" | "data" | "backend" | "deploy";

export type Skill = {
  name: string;
  color: string; // 태그 배경색
  darkText?: boolean; // 배경이 밝으면 true (글자를 어둡게)
};

export type SkillGroup = {
  category: string; // Language / Frontend / Data / Backend ...
  icon: SkillIconName; // 그림은 components/SkillIcon.tsx
  items: Skill[];
};

// 고려했던 방법: 고려했다가 쓰지 않은 방법과 그 이유
export type Alternative = {
  option: string;
  reason: string;
};

// 문제 해결 사례: 문제 상황 → 측정 → 원인 → 고려했던 방법 → 해결 → 결과
// 원인과 해결은 배열로 적으면 점으로 나뉘어 나온다
export type Problem = {
  title: string;
  situation: string; // 문제 상황 / 증상
  measure?: string; // 재현, 로그, DB, 소스 분석
  cause: string | string[]; // 근본 원인
  alternatives?: Alternative[];
  solution: string | string[];
  result: string;
};

export type ProjectLink = {
  label: string; // 버튼에 적힌 글씨 그대로: GitHub, Live Demo ...
  url: string;
};

// 사진 슬라이드 한 칸: 함께 보일 사진과, 그 위에 잠깐 나왔다 사라지는 설명
export type ProjectScreen = {
  caption: string; // 예: "로그인, 회원가입"
  files: string[]; // public/projects/<프로젝트 id>/ 안의 파일 이름. 2장을 적으면 나란히 나온다
};

export type Project = {
  id: string;
  title: string;
  period: string; // YYYY.MM - YYYY.MM
  team: string; // 예: "2인 팀 프로젝트"
  role: string; // 제목 아래 글의 마지막 줄 (초록 글씨): 맡은 역할과 그 과정에서 키운 역량
  summary: string; // 제목 바로 아래 첫 문장: 어디에 참여해 만든 어떤 프로젝트인지
  work: string; // 두 번째 문장: 내가 구현한 기능
  motivation: string; // 개발 동기
  bullets: string[]; // 주요 기능 3~4개
  result: string; // 성과 1~2문장 (비워 두면 화면에 안 나옴)
  stack: string[];
  links: ProjectLink[];
  screens?: ProjectScreen[]; // 비워 두면 폴더의 사진을 파일 이름 순서대로 한 장씩 설명 없이 보여 준다
  problems: Problem[];
};

export type Experience = {
  name: string;
  period: string; // YYYY.MM - YYYY.MM
  role: string;
  description: string;
};
