import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "@phosphor-icons/react";
import { samplePlan } from "@/lib/sample";
import { cx, link, t, wrap } from "@/lib/ui";
import SampleDay from "./SampleDay";

export default function Sample() {
  const trip = useMemo(() => samplePlan(), []);
  return (
    <section className="pt-16 pb-24" id="sample" aria-label="A sample plan">
      <div className={cx(wrap, "mb-12 flex flex-wrap items-end justify-between gap-4")}>
        <h2 className={t.h2}>Two days in Paris, laid out</h2>
        <Link to="/create-trip" state={{ location: { label: "Paris, France", value: { description: "Paris, France" } }, noOfDays: "2" }} className={link}>
          Plan your own <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <div className="grid gap-24">
        {trip.days.map((d, i) => (
          <SampleDay key={d.n} day={d} dest={trip.dest} stay={trip.stay} index={i} />
        ))}
      </div>
    </section>
  );
}
