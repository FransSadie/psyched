"use client";

type Props = {
  label: string;
  value: number;
  onChange: (value: number) => void;
};

export function MetricSlider({ label, value, onChange }: Readonly<Props>) {
  return (
    <label className="block rounded-[24px] border bg-[color:var(--surface-soft)] p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-semibold">{label}</span>
        <span className="rounded-full bg-[color:var(--accent-soft)] px-3 py-1 text-xs font-semibold">{value}/10</span>
      </div>
      <input
        type="range"
        min={1}
        max={10}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full accent-[color:var(--accent)]"
      />
    </label>
  );
}
