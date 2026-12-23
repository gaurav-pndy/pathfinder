import { useState } from "react";
import { ArrowUpRight, Star, Ticket, Timer } from "@phosphor-icons/react";
import { sceneIdFor } from "@/constants/destinations";
import { scene } from "@/lib/scenes";
import { cx, dotCls, t } from "@/lib/ui";
import { usePlaceInfo } from "@/service/usePlaceInfo";
import { mapsUrl } from "./tripUtils";

const row = "grid grid-cols-[20px_96px_1fr] items-center gap-3 border-t border-line py-3 text-sm/5 first:border-t-0 sm:grid-cols-[20px_120px_1fr]";
const lab = "text-muted";

function Stars({ value }) {
  const n = Math.max(0, Math.min(5, Math.round(Number(value) || 0)));
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="inline-flex" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} size={14} weight={i < n ? "fill" : "regular"} className={i < n ? "text-sun" : "text-muted/50"} />
        ))}
      </span>
      <span className="font-medium">{value}</span>
    </span>
  );
}

export default function PlaceCard({ stop, place, index = 0 }) {
  const info = usePlaceInfo(stop.placeName ? `${stop.placeName} ${place || ""}` : "", { width: 900, height: 900 });
  const [bad, setBad] = useState(false);
  const img = info?.photo && !bad ? info.photo : scene(sceneIdFor(place));
  return (
    <li className="relative grid gap-3">
      <span className={dotCls} aria-hidden="true" />
      {stop.time && <p className={cx(t.cap1, "text-sun")}>{stop.time}</p>}
      <a
        className="group grid overflow-hidden rounded-2xl bg-s1 shadow-[inset_0_0_0_1px_var(--color-line)] transition-transform duration-500 ease-pf hover:-translate-y-0.5 min-[700px]:grid-cols-[2fr_3fr]"
        href={mapsUrl(stop.placeName, place)}
        target="_blank"
        rel="noreferrer"
      >
        <span className="relative block aspect-[16/10] overflow-hidden bg-s2 min-[700px]:aspect-auto min-[700px]:min-h-[320px]">
          <img
            src={img}
            alt=""
            loading="lazy"
            onError={() => setBad(true)}
            className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-pf group-hover:scale-[1.03]"
          />
          <span className="absolute top-3 left-3 grid size-8 place-items-center rounded-lg bg-bg/70 text-sm/5 font-semibold backdrop-blur-md">
            {String(index + 1).padStart(2, "0")}
          </span>
        </span>
        <span className="flex flex-col gap-2 p-5 md:p-6">
          <b className={t.h4}>{stop.placeName}</b>
          <span className={cx(t.body, t.muted)}>{stop.placeDetails}</span>
          <span className="mt-auto grid pt-4">
            {stop.ticketPricing && (
              <span className={row}>
                <Ticket size={18} aria-hidden="true" className="text-sun" />
                <span className={lab}>Ticket</span>
                <span className="font-medium">{stop.ticketPricing}</span>
              </span>
            )}
            {stop.travelTime && (
              <span className={row}>
                <Timer size={18} aria-hidden="true" className="text-sun" />
                <span className={lab}>Travel time</span>
                <span className="font-medium">{stop.travelTime}</span>
              </span>
            )}
            {stop.rating != null && (
              <span className={row}>
                <Star size={18} aria-hidden="true" className="text-sun" />
                <span className={lab}>Rating</span>
                <Stars value={stop.rating} />
              </span>
            )}
            <span className={row}>
              <ArrowUpRight size={18} aria-hidden="true" className="text-sun" />
              <span className={lab}>Map</span>
              <span className="font-medium underline decoration-line underline-offset-4 transition-colors group-hover:decoration-sun">Open in Google Maps</span>
            </span>
          </span>
        </span>
      </a>
    </li>
  );
}
