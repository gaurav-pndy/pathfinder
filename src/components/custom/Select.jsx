import { useEffect, useId, useRef, useState } from "react";
import { CaretDown, Check } from "@phosphor-icons/react";
import { cx, popSurface, t } from "@/lib/ui";

/* A listbox that looks like the rest of the site. Keyboard: arrows, Home, End, Enter, Escape, type to jump. */
export default function Select({ value, onChange, options, label, up = false, className = "" }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef(null);
  const sel = Math.max(0, options.findIndex((o) => o.id === value));

  useEffect(() => {
    const out = (e) => root.current && !root.current.contains(e.target) && setOpen(false);
    document.addEventListener("pointerdown", out);
    return () => document.removeEventListener("pointerdown", out);
  }, []);

  const show = () => { setActive(sel); setOpen(true); };
  const choose = (i) => { onChange(options[i].id); setOpen(false); };
  const key = (e) => {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) { e.preventDefault(); show(); }
      return;
    }
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(options.length - 1, a + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (e.key === "Home") setActive(0);
    else if (e.key === "End") setActive(options.length - 1);
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(active); }
    else if (e.key === "Escape" || e.key === "Tab") setOpen(false);
    else if (e.key.length === 1) {
      const i = options.findIndex((o) => o.label.toLowerCase().startsWith(e.key.toLowerCase()));
      if (i >= 0) setActive(i);
    }
  };

  return (
    <div className={cx("relative", className)} ref={root}>
      <button
        type="button"
        className="flex w-full items-center justify-between gap-2 text-left text-base/6 font-medium text-text"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-l`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={key}
      >
        <span>{options[sel].label}</span>
        <CaretDown size={14} weight="bold" aria-hidden="true" className={cx("flex-none text-muted transition-transform duration-500 ease-pf", open && "rotate-180")} />
      </button>
      <ul
        className={cx(
          "absolute z-20 -left-3 w-max min-w-[calc(100%+24px)] max-w-[300px] rounded-2xl p-2 transition-[opacity,transform,visibility] duration-300 ease-pf",
          popSurface,
          up ? "bottom-[calc(100%+16px)] origin-bottom-left" : "top-[calc(100%+16px)] origin-top-left",
          open ? "visible translate-y-0 scale-100 opacity-100" : cx("pointer-events-none invisible scale-[0.98] opacity-0", up ? "translate-y-1.5" : "-translate-y-1.5")
        )} id={`${id}-l`} role="listbox" aria-label={label}>
        {options.map((o, i) => (
          <li
            key={o.id}
            id={`${id}-${i}`}
            role="option"
            aria-selected={o.id === value}
            className={cx("flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2 transition-colors duration-200", i === active && "bg-text/10")}
            onPointerDown={(e) => { e.preventDefault(); choose(i); }}
            onMouseEnter={() => setActive(i)}
          >
            <span className="grid">
              <b className={t.title3}>{o.label}</b>
              {o.hint && <span className={cx(t.cap2, t.muted)}>{o.hint}</span>}
            </span>
            {o.id === value && <Check size={16} weight="bold" aria-hidden="true" className="flex-none text-sun" />}
          </li>
        ))}
      </ul>
    </div>
  );
}
