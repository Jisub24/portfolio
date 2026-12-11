import fs from "node:fs";
import path from "node:path";
import type { Project } from "./types";

export type ProjectImage = { src: string; alt: string };
// 슬라이드 한 칸: 나란히 보일 사진들과 그 위에 잠깐 나오는 설명
export type ProjectSlide = { caption?: string; images: ProjectImage[] };

const IMAGE_FILE = /\.(png|jpe?g|webp|gif|avif)$/i;

// public/projects/<프로젝트 id>/ 폴더의 사진으로 슬라이드를 만든다.
// 프로젝트에 screens가 있으면 그 순서와 묶음대로, 없으면 파일 이름 순서대로 한 장씩.
export function getProjectSlides({ id, title, screens }: Project): ProjectSlide[] {
  const dir = path.join(process.cwd(), "public", "projects", id);
  if (!fs.existsSync(dir)) return [];

  const files = fs.readdirSync(dir).filter((file) => IMAGE_FILE.test(file));
  const toImage = (file: string): ProjectImage => ({
    src: `/projects/${id}/${encodeURIComponent(file)}`,
    alt: `${title} 화면: ${file.replace(IMAGE_FILE, "")}`,
  });

  if (screens && screens.length > 0) {
    // 한글 파일 이름은 자모가 나뉘어 저장되기도 해서 같은 형태로 맞춰 비교한다
    const byName = new Map(files.map((file) => [file.normalize("NFC"), file]));
    return screens
      .map((screen) => ({
        caption: screen.caption,
        images: screen.files.flatMap((name) => {
          const file = byName.get(name.normalize("NFC"));
          if (!file) console.warn(`[사진 없음] public/projects/${id}/${name}`);
          return file ? [toImage(file)] : [];
        }),
      }))
      .filter((slide) => slide.images.length > 0);
  }

  return files
    .sort((a, b) => a.localeCompare(b, "ko", { numeric: true }))
    .map((file) => ({ images: [toImage(file)] }));
}
