const menu = [
  { id: "about", label: "About me" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#top" className="logo">
          PJS&apos;s Portfolio
        </a>
        <nav className="nav">
          {menu.map((m) => (
            <a key={m.id} href={`#${m.id}`}>
              {m.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
