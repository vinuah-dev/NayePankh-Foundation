export default function SectionHeading({ eyebrow, title, subtitle, center }) {
  return (
    <div className={`mb-10 ${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
      <h2 className="font-display text-3xl font-bold sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-ink-mute dark:text-paper/70">{subtitle}</p>}
    </div>
  );
}
