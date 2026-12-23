import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import Page from "@/components/custom/Page";
import Loading from "@/components/custom/Loading";
import { btn, cx, t, wrap } from "@/lib/ui";
import { scene } from "@/lib/scenes";
import { getTrip } from "@/service/trips";
import InfoSection from "../comps/InfoSection";
import Hotels from "../comps/Hotels";
import Itinerary from "../comps/Itinerary";

export default function ViewTrip() {
  const { tripid } = useParams();
  const [trip, setTrip] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    if (!tripid) return;
    let live = true;
    setStatus("loading");
    getTrip(tripid)
      .then((t) => live && (t ? (setTrip(t), setStatus("ok")) : setStatus("missing")))
      .catch((e) => {
        console.error(e);
        live && setStatus("missing");
      });
    return () => { live = false; };
  }, [tripid]);

  const name = trip?.userSelection?.location?.label?.split(",")[0];
  return (
    <Page title={name ? `${name} · Pathfinder` : "Your trip · Pathfinder"}>
      <main id="main" tabIndex={-1}>
        <AnimatePresence>{status === "loading" && <Loading text="Opening your trip" />}</AnimatePresence>
        {status === "missing" && (
          <div className="relative grid min-h-svh place-items-center overflow-hidden">
            <img src={scene("ladakh")} alt="" className="absolute inset-0 -z-10 size-full object-cover opacity-40" />
            <div className={cx(wrap, "grid justify-items-start gap-4 py-32")}>
              <h1 className={t.h2}>We couldn’t find that trip</h1>
              <p className={cx(t.body, t.muted)}>It may have been removed, or the link is wrong.</p>
              <Link to="/create-trip" className={btn("lg")}>Create a trip</Link>
            </div>
          </div>
        )}
        {status === "ok" && trip && (
          <>
            <InfoSection trip={trip} />
            <Hotels trip={trip} />
            <Itinerary trip={trip} />
          </>
        )}
      </main>
    </Page>
  );
}
