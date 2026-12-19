export default function DemoBanner({ children }) {
  return (
    <p className="rounded-[var(--radius-sm)] border border-secondary bg-secondary/40 px-4 py-3 text-sm text-primary">
      {children}
    </p>
  );
}
