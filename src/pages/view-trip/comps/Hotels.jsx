import { cx, t, wrapWide } from "@/lib/ui";
import HotelCard from "./HotelCard";

export default function Hotels({ trip }) {
  const hotels = trip.tripData?.hotels || [];
  if (!hotels.length) return null;
  const place = trip.userSelection?.location?.label;
  return (
    <section
      className={cx(wrapWide, "py-20")}
      aria-label="Hotel recommendations"
    >
      <h2 className={cx(t.h2, "mb-10")}>Where to stay</h2>
      <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {hotels.map((h, i) => (
          <HotelCard key={i} hotel={h} place={place} index={i} />
        ))}
      </ul>
    </section>
  );
}
