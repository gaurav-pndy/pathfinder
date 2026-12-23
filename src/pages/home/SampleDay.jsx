import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Bed, ForkKnife } from "@phosphor-icons/react";
import { FOCUS, scene } from "@/lib/scenes";
import { bandCls, bandImg, bandNum, cx, dayBody, dayHead, dotCls, stopsCls, t, trailCls, trailFill, wrap } from "@/lib/ui";
import { useTrailEnd } from "@/lib/useTrailEnd";

const SHIFT = [-22, 4, 24, -10, 14, 30, -30, 10, 20, -4];
const VERT = [78, 30, 60, 20, 85, 45, 70, 35, 55, 25];

export default function SampleDay({ day, dest, stay, index = 0 }) {
  const band = useRef(null);
  const list = useRef(null);
  const { scrollYProgress: bp } = useScroll({ target: band, offset: ["start end", "end start"] });
  const y = useTransform(bp, [0, 1], ["-9%", "9%"]);
  const { scrollYProgress: lp } = useScroll({ target: list, offset: ["start 70%", "end 60%"] });
  const trailH = useTrailEnd(list);
  const base = FOCUS[dest.sceneId] ?? 50;
  const pos = Math.max(8, Math.min(92, base + SHIFT[index % SHIFT.length]));

  return (
    <article>
      <motion.div
        ref={band}
        className={bandCls(false)}
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        whileInView={{ clipPath: "inset(0 0 0% 0)" }}
        viewport={{ once: true, margin: "-12% 0px" }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.img src={scene(dest.sceneId)} alt="" style={{ y, objectPosition: `${pos}% ${VERT[index % VERT.length]}%` }} loading="lazy" className={bandImg} />
        <span className={bandNum} aria-hidden="true">
          {String(day.n).padStart(2, "0")}
        </span>
      </motion.div>

      <div className={cx(dayBody, wrap)}>
        <header className={dayHead}>
          <p className={cx(t.cap1, t.muted)}>Day {day.n}</p>
          <h3 className={t.h4}>{day.title}</h3>
          {day.summary && <p className={cx(t.body, t.muted)}>{day.summary}</p>}
        </header>

        <div className="grid gap-8">
          {day.stops.length > 0 && (
            <ol className={stopsCls} ref={list}>
              <span className={trailCls} aria-hidden="true" style={{ height: trailH }}>
                <motion.i className={trailFill} style={{ scaleY: lp }} />
              </span>
              {day.stops.map((s) => (
                <li key={s.seq} className="relative grid gap-1">
                  <span className={dotCls} aria-hidden="true" />
                  <p className={cx(t.cap1, "text-sun")}>{s.slot}</p>
                  <h4 className={t.title1}>{s.name}</h4>
                  <p className={cx(t.body, t.muted)}>{s.note}</p>
                </li>
              ))}
            </ol>
          )}
          <ul className="grid gap-3 pt-6">
            <li className="grid grid-cols-[24px_1fr] items-start gap-3 text-muted">
              <ForkKnife size={20} aria-hidden="true" className="mt-0.5 text-sun" />
              <span className={t.body}>{day.meal}</span>
            </li>
            {index === 0 && stay && (
              <li className="grid grid-cols-[24px_1fr] items-start gap-3 text-muted">
                <Bed size={20} aria-hidden="true" className="mt-0.5 text-sun" />
                <span className={t.body}>{stay}</span>
              </li>
            )}
          </ul>
        </div>
      </div>
    </article>
  );
}
