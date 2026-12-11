"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { ProjectSlide } from "@/data/images";

// 사진이 아직 없는 프로젝트에 보여줄 빈 칸 수
const EMPTY_SLIDES = 3;
// 다음 사진으로 자동으로 넘어가는 간격 (밀리초). 사진 위에 마우스를 올리면 멈춘다
const AUTOPLAY_MS = 4000;

// "애니메이션 끄기" 설정. 한 슬라이드에서 끄면 모든 프로젝트 슬라이드에 같이 적용하고, 다시 와도 기억한다
const MOTION_KEY = "slider-motion-off";
const MOTION_EVENT = "slider-motion-change";
let motionOff: boolean | null = null; // 저장소를 못 쓰는 브라우저에서도 이 페이지 안에서는 유지된다

function getMotionOff() {
  if (motionOff === null) {
    try {
      motionOff = localStorage.getItem(MOTION_KEY) === "1";
    } catch {
      motionOff = false;
    }
  }
  return motionOff;
}

function setMotionOff(off: boolean) {
  motionOff = off;
  try {
    if (off) localStorage.setItem(MOTION_KEY, "1");
    else localStorage.removeItem(MOTION_KEY);
  } catch {
    // 저장하지 못해도 지금 페이지에서는 적용된다
  }
  window.dispatchEvent(new Event(MOTION_EVENT));
}

function subscribeMotion(onChange: () => void) {
  window.addEventListener(MOTION_EVENT, onChange);
  return () => window.removeEventListener(MOTION_EVENT, onChange);
}

function Arrow({ direction }: { direction: "prev" | "next" }) {
  return (
    <svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d={direction === "prev" ? "M15 4l-8 8 8 8" : "M9 4l8 8-8 8"} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// index번째 사진이 가운데 오도록 옆으로 민다 (페이지는 위아래로 움직이지 않는다)
function scrollToSlide(track: HTMLUListElement | null, index: number) {
  const slide = track?.children[index] as HTMLElement | undefined;
  if (!track || !slide) return;
  track.scrollTo({ left: slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2 });
}

export default function ImageSlider({ slides, title }: { slides: ProjectSlide[]; title: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(false); // 슬라이더가 화면에 절반 이상 보이는지
  const [paused, setPaused] = useState(false);
  // 서버에서 그릴 때는 저장된 설정을 모르므로 켜진 상태로 그린다
  const calm = useSyncExternalStore(subscribeMotion, getMotionOff, () => false);
  const count = slides.length || EMPTY_SLIDES;

  // 화면에 보일 때만 효과를 보여 주고 자동으로 넘긴다
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.5 });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // 사진이 바뀔 때마다 시간을 새로 잰다. 마지막 사진 다음에는 처음으로 돌아간다
  useEffect(() => {
    if (!visible || paused || calm || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => scrollToSlide(trackRef.current, (current + 1) % slides.length), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [current, visible, paused, calm, slides.length]);

  // 버튼으로 넘기든 손으로 밀든, 가운데에 가장 가까운 사진을 현재 사진으로 본다
  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    const distances = Array.from(track.children, (el) => {
      const slide = el as HTMLElement;
      return Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center);
    });
    setCurrent(distances.indexOf(Math.min(...distances)));
  }

  function slideClass(i: number) {
    if (i !== current) return "slide";
    // slide-play가 붙는 순간 사진이 밝아지고 설명이 나타났다 사라진다
    return visible ? "slide slide-current slide-play" : "slide slide-current";
  }

  return (
    <div
      ref={rootRef}
      className={calm ? "slider slider-calm" : "slider"}
      role="group"
      aria-label={`${title} 화면 사진`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.length > 0 && (
        // 끄면 자동 넘김 · 사진 어두워짐 · 옆으로 밀리는 움직임을 멈추고, 설명 문구만 나왔다 사라진다
        <div className="slider-toolbar">
          <button type="button" className="slider-motion" onClick={() => setMotionOff(!calm)}>
            {calm ? "애니메이션 켜기" : "애니메이션 끄기"}
          </button>
        </div>
      )}
      <div className="slider-stage">
        <ul className="slider-track" ref={trackRef} onScroll={handleScroll}>
          {Array.from({ length: count }, (_, i) => {
            const slide = slides[i];
            return (
              <li key={slide?.images[0].src ?? i} className={slideClass(i)}>
                {slide ? (
                  <>
                    <div className="slide-images">
                      {slide.images.map((img) => (
                        <img key={img.src} src={img.src} alt={img.alt} loading="lazy" />
                      ))}
                    </div>
                    {slide.caption && <p className="slide-caption">{slide.caption}</p>}
                  </>
                ) : (
                  <p className="slide-empty">사진 준비 중</p>
                )}
              </li>
            );
          })}
        </ul>
        {current > 0 && (
          <button type="button" className="slider-arrow slider-prev" aria-label="이전 사진" onClick={() => scrollToSlide(trackRef.current, current - 1)}>
            <Arrow direction="prev" />
          </button>
        )}
        {current < count - 1 && (
          <button type="button" className="slider-arrow slider-next" aria-label="다음 사진" onClick={() => scrollToSlide(trackRef.current, current + 1)}>
            <Arrow direction="next" />
          </button>
        )}
      </div>
      {count > 1 && (
        <div className="slider-dots">
          {Array.from({ length: count }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={slides[i]?.caption ?? `${i + 1}번째 사진`}
              aria-current={i === current}
              onClick={() => scrollToSlide(trackRef.current, i)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
