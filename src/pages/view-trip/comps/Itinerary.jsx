import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Clock } from "@phosphor-icons/react";
import { FOCUS, scene } from "@/lib/scenes";
import { sceneIdFor } from "@/constants/destinations";
import { usePlaceInfo } from "@/service/usePlaceInfo";
import { useTrailEnd } from "@/lib/useTrailEnd";
import { bandCls, bandImg, bandNum, cx, dayBody, dayHead, stopsCls, t, trailCls, trailFill, wrapWide } from "@/lib/ui";
import PlaceCard from "./PlaceCard";
import { getDays } from "./tripUtils";

function Day({ day, place }) {
  const band = useRef(null);
  const list = useRef(null);
  const trailH = useTrailEnd(list);
  const first = day.schedule[0];
  const { scrollYProgress: bp } = useScroll({ target: band, offset: ["start end", "end start"] });
  const y = useTransform(bp, [0, 1], ["-9%", "9%"]);
  const { scrollYProgress: lp } = useScroll({ target: list, offset: ["start 70%", "end 60%"] });
  const info = usePlaceInfo(first?.placeName ? `${first.placeName} ${place || ""}` : "", { photoIndex: 1, width: 2000, height: 1200 });
  const sid = sceneIdFor(place);
  const img = info?.photo || scene(sid);

  return (
    <article>
      <motion.div
        ref={band}
        className={bandCls(true)}
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        whileInView={{ clipPath: "inset(0 0 0% 0)" }}
        viewport={{ once: true, margin: "-12% 0px" }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.img src={img} alt="" style={{ y, objectPosition: info?.photo ? "50% 50%" : `${FOCUS[sid] ?? 50}% 50%` }} loading="lazy" className={bandImg} />
        <span className={bandNum} aria-hidden="true">{String(day.n).padStart(2, "0")}</span>
      </motion.div>
      <div className={cx(dayBody, wrapWide)}>
        <header className={dayHead}>
          <p className={cx(t.cap1, t.muted)}>Day {day.n}</p>
          <h3 className={t.h4}>{day.theme || `Day ${day.n}`}</h3>
          {day.bestTime && (
            <p className={cx(t.body, t.muted, "flex items-center gap-2")}>
              <Clock size={16} aria-hidden="true" className="shrink-0 text-sun" /> Best time: {day.bestTime}
            </p>
          )}
        </header>
        <ol className={stopsCls} ref={list}>
          <span className={trailCls} aria-hidden="true" style={{ height: trailH }}>
            <motion.i className={trailFill} style={{ scaleY: lp }} />
          </span>
          {day.schedule.map((s, i) => (
            <PlaceCard key={i} stop={s} place={place} index={i} />
          ))}
        </ol>
      </div>
    </article>
  );
}

export default function Itinerary({ trip }) {
  const days = getDays(trip);
  const place = trip.userSelection?.location?.label;
  if (!days.length) return null;
  return (
    <section className="pt-16 pb-32" aria-label="Itinerary">
      <div className={cx(wrapWide, "mb-12")}>
        <h2 className={t.h2}>Your itinerary</h2>
      </div>
      <div className="grid gap-24">
        {days.map((d) => <Day key={d.key} day={d} place={place} />)}
      </div>
    </section>
  );
}
