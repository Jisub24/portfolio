import Reveal from "./Reveal";

export default function Section({
  id,
  title,
  children,
  tone = "default",
  wide = false,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
  tone?: "default" | "muted";
  wide?: boolean;
}) {
  return (
    <section id={id} className={`section section-${tone}`}>
      <div className={wide ? "container container-wide" : "container"}>
        <Reveal className="section-head">
          <h2 className="section-title">{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
