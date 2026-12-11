# 포트폴리오 웹사이트

Next.js + TypeScript 한 페이지 포트폴리오입니다.

## 실행

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다.

## 내용 고치는 곳

| 파일 | 내용 |
| --- | --- |
| `data/profile.ts` | 한 줄 소개, About me, Skills, Experience, 이메일·GitHub 주소(Contact) |
| `data/projects.ts` | 프로젝트 내용과 문제 해결 사례 |
| `public/projects/<프로젝트 id>/` | 프로젝트 화면 사진 (파일 이름 순서대로 나옴) |
| `data/types.ts` | 각 항목의 형식 |
| `app/globals.css` | 색상, 여백 등 스타일 |

`TODO`로 표시된 값을 채우면 됩니다.

### 프로젝트 문제 해결 사례 작성 순서

문제 상황 → 측정 → 원인 → 검토한 대안(버린 이유) → 해결 → 정합성 · 장애 대비 → 결과

- 값이 비어 있는 항목(`measure`, `consideration` 등)은 화면에 표시되지 않습니다.

## 구조

```
app/          layout.tsx, page.tsx, globals.css
components/   섹션별 컴포넌트 (Header, Intro, About, Skills, Projects, ProjectCard, Experience, Contact), 사진 슬라이드(ImageSlider), 스크롤 효과(Reveal)
data/         화면에 나오는 텍스트
```
