import { Minus, Plus } from "@phosphor-icons/react";

const b =
  "grid size-6 flex-none place-items-center rounded-lg bg-text/10 transition-[transform,background-color] duration-200 ease-pf enabled:hover:bg-text/20 enabled:active:scale-90 disabled:cursor-default disabled:opacity-35";

export default function Stepper({ label, value, min = 1, max, onChange, unit }) {
  return (
    <div className="flex items-center gap-2" role="group" aria-label={label}>
      <button type="button" className={b} aria-label={`Fewer ${label.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(value - 1)}>
        <Minus size={16} weight="bold" />
      </button>
      <output className="min-w-[72px] whitespace-nowrap text-center" aria-live="polite">
        <b className="font-semibold">{value}</b> <span className="text-muted">{unit(value)}</span>
      </output>
      <button type="button" className={b} aria-label={`More ${label.toLowerCase()}`} disabled={value >= max} onClick={() => onChange(value + 1)}>
        <Plus size={16} weight="bold" />
      </button>
    </div>
  );
}
