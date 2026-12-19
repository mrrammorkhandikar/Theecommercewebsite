"use client";

export default function QuantitySelector({ value, onChange, min = 1, max = 10, label = "Quantity" }) {
  return (
    <div className="inline-flex items-center rounded-[var(--radius-sm)] border border-border bg-surface">
      <span className="sr-only">{label}</span>
      <button
        type="button"
        className="min-h-11 min-w-11 text-lg"
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        −
      </button>
      <input
        className="w-12 border-x border-border bg-transparent py-2 text-center"
        type="number"
        min={min}
        max={max}
        value={value}
        aria-label={label}
        onChange={(event) => {
          const next = Number(event.target.value);
          if (Number.isNaN(next)) return;
          onChange(Math.min(max, Math.max(min, next)));
        }}
      />
      <button
        type="button"
        className="min-h-11 min-w-11 text-lg"
        aria-label="Increase quantity"
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        +
      </button>
    </div>
  );
}
