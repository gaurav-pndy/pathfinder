import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, MapPin, Star } from "@phosphor-icons/react";
import { sceneIdFor } from "@/constants/destinations";
import { scene } from "@/lib/scenes";
import { usePlaceInfo } from "@/service/usePlaceInfo";
import { cx, t } from "@/lib/ui";
import { mapsUrl } from "./tripUtils";

export default function HotelCard({ hotel, place, index }) {
  const info = usePlaceInfo(`${hotel.hotelName} ${place || ""}`, {
    width: 900,
    height: 700,
  });
  const [bad, setBad] = useState(false);
  const img = info?.photo && !bad ? info.photo : scene(sceneIdFor(place));
  return (
    <motion.li
      className="h-full"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{
        duration: 0.7,
        delay: (index % 3) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <a
        className="group grid h-full overflow-hidden rounded-2xl bg-s1 shadow-[inset_0_0_0_1px_var(--color-line)] transition-transform duration-500 ease-pf hover:-translate-y-0.5"
        href={mapsUrl(hotel.hotelName, hotel.hotelAddress)}
        target="_blank"
        rel="noreferrer"
      >
        <span className="block aspect-[4/3] overflow-hidden bg-s2">
          <img
            src={img}
            alt={hotel.hotelName}
            loading="lazy"
            onError={() => setBad(true)}
            className="size-full object-cover transition-transform duration-700 ease-pf group-hover:scale-[1.03]"
          />
        </span>
        <span className="flex flex-col gap-2 p-5">
          <b className={t.title1}>{hotel.hotelName}</b>
          <span className={cx(t.cap2, t.muted, "flex items-start gap-1.5")}>
            <MapPin size={14} aria-hidden="true" className="mt-0.5 shrink-0" />{" "}
            {hotel.hotelAddress}
          </span>
          <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
            {hotel.price && (
              <span className={t.cap1}>
                {typeof hotel.price === "object"
                  ? hotel.price.range
                  : hotel.price}
              </span>
            )}
            {hotel.rating != null && (
              <span
                className={cx(
                  t.cap1,
                  "inline-flex items-center gap-1 text-sun",
                )}
              >
                <Star size={14} weight="fill" aria-hidden="true" />{" "}
                {hotel.rating}
              </span>
            )}
          </span>
          <span
            className={cx(
              t.cap2,
              "mt-1 inline-flex items-center gap-1 text-muted transition-colors group-hover:text-sun",
            )}
          >
            View on map <ArrowUpRight size={14} aria-hidden="true" />
          </span>
        </span>
      </a>
    </motion.li>
  );
}
