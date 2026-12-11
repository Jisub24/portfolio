import type { Metadata } from "next";
// 글꼴을 사이트에 포함해 방문자 컴퓨터에 없어도 똑같이 보이게 한다
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  // 카카오톡 등 링크 미리보기는 공유 이미지(app/opengraph-image.png)를 전체 주소로 읽는다
  metadataBase: new URL("https://jisub-portfolio.vercel.app"),
  title: `${profile.name} 포트폴리오`,
  description: profile.intro,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
