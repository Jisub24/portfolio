"use client";

import { useEffect, useRef, useState } from "react";

// 화면 위쪽은 모두 "보이는 곳"으로 치고, 화면 아래쪽 경계만 기준으로 삼는다.
// 그래서 위로 지나간 요소는 그대로 있고, 스크롤을 올려 화면 아래로 빠진 요소만 다시 숨는다.
const ABOVE = "100000px 0px";

export default function Reveal({
  children,
  as = "div",
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  as?: "div" | "li";
  className?: string;
  delay?: number; // ms. 여러 개를 차례로 나타낼 때 사용
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const Tag = as as "div";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // 화면 아래에서 12% 올라오면 나타난다
    const show = new IntersectionObserver(
      (entries) => {
        if (entries[entries.length - 1].isIntersecting) setShown(true);
      },
      { rootMargin: `${ABOVE} -12% 0px` }
    );
    // 화면 아래로 완전히 빠지면 숨겨서, 다시 내려올 때 또 나타나게 한다
    const hide = new IntersectionObserver(
      (entries) => {
        if (!entries[entries.length - 1].isIntersecting) setShown(false);
      },
      { rootMargin: `${ABOVE} 0px 0px` }
    );

    show.observe(el);
    hide.observe(el);
    return () => {
      show.disconnect();
      hide.disconnect();
    };
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? "reveal-in" : ""} ${className}`}
      style={{ transitionDelay: shown ? `${delay}ms` : undefined }}
    >
      {children}
    </Tag>
  );
}
