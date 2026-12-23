import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "@phosphor-icons/react";
import { DESTINATIONS } from "@/constants/destinations";
import { FOCUS, scene } from "@/lib/scenes";
import { cx, t, wrap } from "@/lib/ui";

/* A fan of panels. One is open at a time and shows the place; the rest stay as narrow strips with
   the name running down them. Hover or focus opens a panel, a tap opens it, a second tap plans it. */
export default function Destinations() {
  const [on, setOn] = useState(0);

  return (
    <section className="pt-24 pb-16" id="destinations" aria-label="Destinations">
      <div className={cx(wrap, "mb-8 flex items-end justify-between gap-4")}>
        <h2 className={t.h2}>Popular places to start</h2>
        <p className={cx(t.body, t.muted, "hidden max-w-[36ch] text-right min-[721px]:block")}>Pick one to prefill your trip, or search any place above.</p>
      </div>
      <ul className={cx(wrap, "flex h-auto flex-col gap-2 min-[721px]:h-[clamp(420px,44vw,540px)] min-[721px]:flex-row min-[721px]:gap-2.5")}>
        {DESTINATIONS.map((d, i) => {
          const open = on === i;
          const label = `${d.name}, ${d.country}`;
          return (
            <li
              key={d.id}
              className={cx(
                "min-w-0 transition-[height,flex-grow] duration-700 ease-pf motion-reduce:duration-75",
                "max-[720px]:flex-none min-[721px]:basis-0",
                open ? "h-[340px] min-[721px]:h-auto min-[721px]:grow-[9]" : "h-[60px] min-[721px]:h-auto min-[721px]:grow"
              )}
            >
              <Link
                to="/create-trip"
                state={{ location: { label, value: { description: label } } }}
                aria-label={`Plan a trip to ${label}`}
                aria-current={open ? "true" : undefined}
                onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}
                onFocus={() => setOn(i)}
                onClick={(e) => {
                  if (!open) {
                    e.preventDefault();
                    setOn(i);
                  }
                }}
                className="group relative isolate block h-full cursor-pointer overflow-hidden rounded-2xl bg-s1 after:pointer-events-none after:absolute after:inset-0 after:z-[1] after:bg-linear-to-t after:from-bg/90 after:to-bg/0 after:to-70% after:content-[''] min-[721px]:after:from-bg/80 min-[721px]:after:to-55% focus-visible:outline-offset-[3px]"
              >
                <img
                  src={scene(d.id)}
                  alt=""
                  loading="lazy"
                  draggable="false"
                  style={{ objectPosition: `${FOCUS[d.id] ?? 50}% 50%` }}
                  className={cx(
                    "pointer-events-none absolute top-0 h-full max-w-none object-cover transition-[filter] duration-700 ease-pf group-hover:filter-none",
                    "left-0 w-full min-[721px]:left-1/2 min-[721px]:w-[max(100%,760px)] min-[721px]:-translate-x-1/2",
                    open ? "filter-none" : "brightness-[0.62] saturate-90"
                  )}
                />
                <span
                  aria-hidden="true"
                  className={cx(
                    "absolute z-[2] text-base/none font-medium tracking-[0.02em] whitespace-nowrap transition-opacity duration-300 ease-pf",
                    "top-1/2 left-4 -mt-2 min-[721px]:top-auto min-[721px]:bottom-5 min-[721px]:left-1/2 min-[721px]:mt-0 min-[721px]:-translate-x-1/2 min-[721px]:rotate-180 min-[721px]:[writing-mode:vertical-rl]",
                    open && "opacity-0"
                  )}
                >
                  {d.name}
                </span>
                <span
                  className={cx(
                    "pointer-events-none absolute right-4 bottom-4 left-4 z-[2] grid justify-items-start gap-1.5 transition-[opacity,transform] duration-700 ease-pf min-[721px]:right-7 min-[721px]:bottom-7 min-[721px]:left-7",
                    open ? "translate-y-0 opacity-100 delay-200" : "translate-y-3 opacity-0"
                  )}
                >
                  <span className={cx(t.cap1, "text-sun")}>{d.country}</span>
                  <b className={t.h4}>{d.name}</b>
                  <span className={cx(t.body, "text-text/85")}>
                    Stay in {d.base}. Order the {d.dish}.
                  </span>
                  <span className="mt-3 inline-flex items-center gap-2 rounded-[10px] bg-sun px-3.5 py-2 text-sm/5 font-semibold text-bg">
                    Plan this trip <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
