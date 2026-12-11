"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

// 누르면 이메일 주소를 복사하고, 글자를 2초 동안 '복사됨'으로 바꾼다
export default function CopyEmailButton({ email, children }: { email: string; children: ReactNode }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // 복사가 막힌 환경에서는 대신 메일 앱을 연다
      window.location.href = `mailto:${email}`;
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button type="button" onClick={copy} title={`${email} 복사`}>
      {children}
      <span aria-live="polite">{copied ? "복사됨" : "Mail"}</span>
    </button>
  );
}
