import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { cx } from "@/lib/ui";
import { COLS, LAT_SPAN, LAT_TOP, MASK, ROWS } from "@/constants/world";

const ASPECT = 360 / LAT_SPAN;
const CW = 3000;
const CH = Math.round(CW / ASPECT);

const xy = ([lon, lat]) => [((lon + 180) / 360) * CW, ((LAT_TOP - lat) / LAT_SPAN) * CH];

/* A dotted world. `focus` is [lon, lat]; the map glides there and zooms. */
export default function WorldMap({ focus = null, zoom = 3.4, pins = [], arcs = [], className = "" }) {
  const box = useRef(null);
  const cv = useRef(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const c = cv.current;
    if (!c) return;
    const g = c.getContext("2d");
    g.clearRect(0, 0, CW, CH);
    g.fillStyle = "rgba(245,241,232,0.42)";
    const sx = CW / COLS, sy = CH / ROWS;
    for (let r = 0; r < ROWS; r++)
      for (let k = 0; k < COLS; k++)
        if (MASK[r][k] === "1") {
          g.beginPath();
          g.arc((k + 0.5) * sx, (r + 0.5) * sy, 1.9, 0, 6.2832);
          g.fill();
        }
  }, [size.w > 0]);

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(box.current);
    return () => ro.disconnect();
  }, []);

  // inner map is sized to cover the box; the camera moves it
  const iw = Math.max(size.w * 1.04, size.h * ASPECT * 1.04);
  const ih = iw / ASPECT;
  const z = focus ? zoom : 1;
  let tx = (size.w - iw) / 2, ty = (size.h - ih) / 2 - ih * 0.04;
  if (focus) {
    const [fx, fy] = xy(focus);
    tx = size.w / 2 - (fx / CW) * iw * z;
    ty = size.h / 2 - (fy / CH) * ih * z;
  }

  return (
    <div ref={box} className={cx("absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      {size.w > 0 && (
        <motion.div
          className="absolute top-0 left-0 origin-top-left will-change-transform"
          style={{ width: iw, height: ih, "--z": z }}
          initial={false}
          animate={{ x: tx, y: ty, scale: z }}
          transition={{ type: "spring", stiffness: 38, damping: 15, mass: 1.1 }}
        >
          <canvas ref={cv} width={CW} height={CH} className="block size-full" />
          <svg viewBox={`0 0 ${CW} ${CH}`} className="absolute inset-0 size-full overflow-visible">
            {arcs.map(([a, b], i) => {
              const [x1, y1] = xy(a), [x2, y2] = xy(b);
              const mx = (x1 + x2) / 2, my = Math.min(y1, y2) - Math.hypot(x2 - x1, y2 - y1) * 0.28;
              return <path key={i} d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`} className="animate-dash fill-none stroke-sun stroke-2 opacity-85 [stroke-dasharray:4_7] [vector-effect:non-scaling-stroke]" style={{ animationDelay: `${i * 0.35}s` }} />;
            })}
          </svg>
          {pins.map((p) => {
            const [x, y] = xy(p.pos);
            return (
              <span key={`${p.label}-${x}-${y}`} className="absolute size-0 scale-[calc(1/var(--z,1))]" style={{ left: `${(x / CW) * 100}%`, top: `${(y / CH) * 100}%` }}>
                <i className={cx("absolute animate-ping-pin rounded-full bg-sun", p.big ? "-top-[7px] -left-[7px] size-3.5" : "-top-[5px] -left-[5px] size-2.5")} />
                {p.label && <em className="absolute top-[-11px] left-3.5 text-sm/5 font-medium whitespace-nowrap text-text not-italic [text-shadow:0_1px_12px_rgb(0_0_0/0.8)]">{p.label}</em>}
              </span>
            );
          })}
          {focus && (
            <span className="absolute size-0 scale-[calc(1/var(--z,1))]" style={{ left: `${(xy(focus)[0] / CW) * 100}%`, top: `${(xy(focus)[1] / CH) * 100}%` }}>
              <i className="absolute -top-[7px] -left-[7px] size-3.5 animate-ping-pin rounded-full bg-sun" />
            </span>
          )}
        </motion.div>
      )}
    </div>
  );
}
