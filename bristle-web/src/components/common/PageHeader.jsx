export default function PageHeader({ eyebrow, title, description }) {
  return (
    <header className="mb-8 max-w-3xl">
      {eyebrow ? <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-primary">{eyebrow}</p> : null}
      <h1 className="text-4xl leading-tight md:text-5xl">{title}</h1>
      {description ? <p className="mt-4 text-base leading-7 text-muted">{description}</p> : null}
    </header>
  );
}
