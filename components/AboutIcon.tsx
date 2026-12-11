export type AboutIconName = "person" | "calendar" | "pin" | "phone" | "mail" | "pencil";

const shapes: Record<AboutIconName, React.ReactNode> = {
  person: (
    <>
      <circle cx="12" cy="7.5" r="4.5" />
      <path d="M3.5 19c0-3.4 3.8-5.5 8.5-5.5s8.5 2.1 8.5 5.5v1a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z" />
    </>
  ),
  calendar: (
    <>
      <path d="M7 2h2v2h6V2h2v2h2a2 2 0 0 1 2 2v2H3V6a2 2 0 0 1 2-2h2z" />
      <path d="M3 9.5h18V20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </>
  ),
  pin: (
    <path
      fillRule="evenodd"
      d="M12 2a7.5 7.5 0 0 0-7.5 7.5C4.5 15 12 22 12 22s7.5-7 7.5-12.5A7.5 7.5 0 0 0 12 2zm0 4.5a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"
    />
  ),
  phone: (
    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02z" />
  ),
  mail: (
    <>
      <rect x="2" y="4.5" width="20" height="15" rx="2" />
      {/* 봉투 접힌 선은 배경색으로 그어 뚫린 것처럼 보이게 한다 */}
      <path
        d="M2 6l10 7.5L22 6M2 18.5l7.2-7M22 18.5l-7.2-7"
        fill="none"
        stroke="var(--bg)"
        strokeWidth="1.3"
      />
    </>
  ),
  pencil: (
    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75z" />
  ),
};

export default function AboutIcon({ name }: { name: AboutIconName }) {
  return (
    <svg className="about-icon" viewBox="0 0 24 24" width="36" height="36" fill="currentColor" aria-hidden>
      {shapes[name]}
    </svg>
  );
}
