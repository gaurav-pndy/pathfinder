import { useState } from "react";
import { Link } from "react-router-dom";
import { FOCUS, scene } from "@/lib/scenes";
import { sceneIdFor } from "@/constants/destinations";
import { t } from "@/lib/ui";
import { usePlaceInfo } from "@/service/usePlaceInfo";

export default function MyTripCard({ trip }) {
  const label = trip.userSelection?.location?.label || "Trip";
  const info = usePlaceInfo(label, { width: 900, height: 700 });
  const [bad, setBad] = useState(false);
  const sid = sceneIdFor(label);
  const real = info?.photo && !bad ? info.photo : null;
  return (
    <li>
      <Link to={`/view-trip/${trip.id}`} className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-s1 transition-transform duration-500 ease-pf hover:-translate-y-0.5">
        <img className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-pf group-hover:scale-[1.03]" src={real || scene(sid)} alt="" loading="lazy" onError={() => setBad(true)} style={{ objectPosition: real ? "50% 50%" : `${FOCUS[sid] ?? 50}% 50%` }} />
        <span className="absolute inset-x-0 bottom-0 grid gap-1 bg-linear-to-t from-black/80 to-transparent p-5 pt-16">
          <b className={t.title1}>{label}</b>
          <span className="text-sm/5 text-text/80">{trip.userSelection?.noOfDays} Days trip with {trip.userSelection?.budget} budget</span>
        </span>
      </Link>
    </li>
  );
}
