import { useRef } from "react";
import { motion, useTransform, useScroll } from "motion/react";
import { MapPin, CalendarDots, Footprints } from "@phosphor-icons/react";
import WorldMap from "@/components/custom/WorldMap";
import { COORDS } from "@/constants/destinations";
import { HERO, scene } from "@/lib/scenes";
import { cx, glass, t, wrap } from "@/lib/ui";

const STEPS = [
  { icon: MapPin, title: "Pick anywhere", text: "Search any city or country. Suggestions appear as you type." },
  { icon: CalendarDots, title: "Set the pace", text: "Days, travellers and budget decide how much fits in each day." },
  { icon: Footprints, title: "Walk it", text: "Morning to evening, with where to eat and where to sleep." },
];

const PINS = [
  { label: "Paris", pos: COORDS.paris, big: true },
  { label: "Rishikesh", pos: COORDS.rishikesh, big: true },
  { label: "Tokyo", pos: COORDS.tokyo, big: true },
  { label: "Machu Picchu", pos: COORDS["machu-picchu"], big: true },
  { label: "Bali", pos: COORDS.bali, big: true },
];
const ARCS = [
  [COORDS.paris, COORDS.rishikesh],
  [COORDS.rishikesh, COORDS.tokyo],
  [COORDS.tokyo, COORDS.bali],
  [COORDS["machu-picchu"], COORDS.paris],
];

function Step({ s, i, p }) {
  const a = i / 3, b = (i + 1) / 3;
  const opacity = useTransform(p, [a, a + 0.05, b - 0.06, b], i === 0 ? [1, 1, 1, 0] : i === 2 ? [0, 1, 1, 1] : [0, 1, 1, 0]);
  const y = useTransform(p, [a, a + 0.05, b - 0.06, b], i === 0 ? [0, 0, 0, -24] : i === 2 ? [32, 0, 0, 0] : [32, 0, 0, -24]);
  const Icon = s.icon;
  return (
    <motion.div className="col-start-1 row-start-1 flex flex-col gap-2 will-change-[transform,opacity]" style={{ opacity, y }}>
      <span className="mb-2 grid size-10 place-items-center rounded-xl bg-sun text-bg"><Icon size={24} aria-hidden="true" /></span>
      <h3 className={t.h4}>{s.title}</h3>
      <p className={cx(t.body, t.muted)}>{s.text}</p>
    </motion.div>
  );
}

function TickBar({ i, p }) {
  const sx = useTransform(p, [i / 3, (i + 1) / 3], [0, 1], { clamp: true });
  return (
    <span className="h-0.5 overflow-hidden rounded-sm bg-line">
      <motion.i className="block h-full origin-left bg-sun" style={{ scaleX: sx }} />
    </span>
  );
}

/* Step 1: a dotted world with routes. Step 2: one day, sunrise to dusk. Step 3: a trail across a real stop. */
export default function Story() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const aOp = useTransform(p, [0.26, 0.38], [1, 0]);
  const bOp = useTransform(p, [0.26, 0.38, 0.62, 0.72], [0, 1, 1, 0]);
  const cOp = useTransform(p, [0.6, 0.72], [0, 1]);
  const mapScale = useTransform(p, [0, 0.33], [1, 1.22]);

  const t = useTransform(p, [0.33, 0.67], [0, 1], { clamp: true });
  const sky = useTransform(t, [0, 0.5, 1], ["#222b4a", "#3f6ea8", "#d0804f"]);
  const sunX = useTransform(t, (v) => `${12 + 76 * v}%`);
  const sunY = useTransform(t, (v) => `${56 - 40 * Math.sin(Math.PI * v)}%`);
  const lab = (c) => useTransform(t, (v) => 0.35 + 0.65 * Math.max(0, 1 - Math.abs(v - c) * 3.2)); // eslint-disable-line react-hooks/rules-of-hooks
  const l1 = lab(0.12), l2 = lab(0.5), l3 = lab(0.88);

  const w = useTransform(p, [0.68, 1], [0, 1], { clamp: true });
  const camS = useTransform(p, [0.66, 1], [1.05, 1.55]);
  const camX = useTransform(p, [0.66, 1], ["0%", "-6%"]);
  const camY = useTransform(p, [0.66, 1], ["0%", "-9%"]);
  const stop = (a) => useTransform(w, [a, a + 0.08], [0, 1]); // eslint-disable-line react-hooks/rules-of-hooks
  const s1 = stop(0.02), s2 = stop(0.3), s3 = stop(0.62), s4 = stop(0.92);

  return (
    <section className="relative h-[320svh]" id="how" ref={ref} aria-label="How it works">
      <div className="sticky top-0 h-svh overflow-hidden bg-s1">
        <motion.div className="absolute inset-0 overflow-hidden bg-[#0d0c06]" style={{ opacity: aOp }} aria-hidden="true">
          <motion.div className="absolute inset-0 origin-[40%_40%]" style={{ scale: mapScale }}>
            <WorldMap pins={PINS} arcs={ARCS} idle={false} />
          </motion.div>
        </motion.div>

        <motion.div className="absolute inset-0 overflow-hidden bg-[#222b4a]" style={{ opacity: bOp, backgroundColor: sky }} aria-hidden="true">
          <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M12 56 Q50 -24 88 56" vectorEffect="non-scaling-stroke" className="fill-none stroke-text/40 [stroke-dasharray:3_8] [stroke-width:1.5]" />
          </svg>
          <motion.span className="absolute -mt-9 -ml-9 size-[72px] rounded-full bg-sun shadow-[0_0_80px_24px_rgb(255_180_90/0.5)]" style={{ left: sunX, top: sunY }} />
          <img className="absolute inset-x-0 bottom-0 h-[46%] w-full object-cover object-bottom" src={HERO.layers[2]} alt="" />
          <img className="absolute inset-x-0 bottom-0 h-[46%] w-full object-cover object-bottom" src={HERO.layers[3]} alt="" />
          <motion.span className="absolute -translate-x-1/2 text-sm/5 font-semibold text-white" style={{ left: "12%", top: "60%", opacity: l1 }}>Morning</motion.span>
          <motion.span className="absolute -translate-x-1/2 text-sm/5 font-semibold text-white" style={{ left: "50%", top: "26%", opacity: l2 }}>Afternoon</motion.span>
          <motion.span className="absolute -translate-x-1/2 text-sm/5 font-semibold text-white" style={{ left: "88%", top: "60%", opacity: l3 }}>Evening</motion.span>
        </motion.div>

        <motion.div className="absolute inset-0 overflow-hidden" style={{ opacity: cOp }} aria-hidden="true">
          <motion.div className="absolute top-1/2 left-1/2 aspect-[1.6] w-[max(100%,calc(100svh*1.6))] origin-[50%_70%] -translate-x-1/2 -translate-y-1/2 will-change-transform" style={{ scale: camS, x: camX, y: camY }}>
            <img src={scene("rishikesh")} alt="" className="absolute inset-0 size-full" />
            <svg viewBox="0 0 1800 1125" className="absolute inset-0 size-full">
              <path d="M180 835 C 260 835 330 700 400 682 L 1435 682 C 1500 700 1520 840 1585 835" className="fill-none stroke-[rgb(19_18_9/0.35)] [stroke-linecap:round] [stroke-width:10]" />
              <motion.path d="M180 835 C 260 835 330 700 400 682 L 1435 682 C 1500 700 1520 840 1585 835" className="fill-none stroke-sun [stroke-dasharray:1_14] [stroke-linecap:round] [stroke-width:7]" style={{ pathLength: w }} />
              {[[180, 835, s1], [400, 682, s2], [1435, 682, s3], [1585, 835, s4]].map(([x, y, o], i) => (
                <motion.g key={i} style={{ opacity: o }}>
                  <circle cx={x} cy={y} r="26" className="fill-[rgb(19_18_9/0.55)]" />
                  <circle cx={x} cy={y} r="11" className="fill-sun" />
                </motion.g>
              ))}
            </svg>
          </motion.div>
        </motion.div>

        <div className="absolute inset-0 bg-bg/[0.28]" aria-hidden="true" />
        <div className={cx("absolute inset-x-0 bottom-0 pb-[max(32px,env(safe-area-inset-bottom))]", wrap)}>
          <div className={cx("grid w-[min(440px,100%)] gap-6 rounded-2xl p-6", glass)}>
            {STEPS.map((s, i) => (
              <Step key={s.title} s={s} i={i} p={p} />
            ))}
            <div className="col-start-1 row-start-2 grid grid-cols-3 gap-2" aria-hidden="true">
              {STEPS.map((_, i) => (
                <TickBar key={i} i={i} p={p} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
