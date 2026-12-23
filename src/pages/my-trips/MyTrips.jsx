import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Page from "@/components/custom/Page";
import { useUser } from "@/context/UserContext";
import { getUserTrips } from "@/service/trips";
import { btn, cx, t, wrap } from "@/lib/ui";
import MyTripCard from "./MyTripCard";

const grid = "grid gap-6 sm:grid-cols-2 xl:grid-cols-3";

export default function MyTrips() {
  const { user } = useUser();
  const navigate = useNavigate();
  const [trips, setTrips] = useState(null);

  useEffect(() => {
    if (!user) return navigate("/");
    let live = true;
    getUserTrips(user.email)
      .then((t) => live && setTrips(t))
      .catch((e) => {
        console.error(e);
        live && setTrips([]);
      });
    return () => {
      live = false;
    };
  }, [user]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Page title="My trips · Pathfinder">
      <main
        id="main"
        tabIndex={-1}
        className={cx(wrap, "min-h-svh pt-32 pb-24")}
      >
        <h1 className={cx(t.h2, "mb-10")}>My Trips</h1>
        {trips === null ? (
          <div className={grid} aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="aspect-[4/3] animate-pulse-soft rounded-2xl bg-s1"
              />
            ))}
          </div>
        ) : trips.length === 0 ? (
          <div className="grid justify-items-start gap-6 rounded-2xl bg-s1 p-8 shadow-[inset_0_0_0_1px_var(--color-line)]">
            <p className={t.title2}>
              No trips yet. Your generated plans will show up here.
            </p>
            <Link to="/create-trip" className={btn("md")}>
              Create New Trip
            </Link>
          </div>
        ) : (
          <ul className={grid}>
            {trips.map((t) => (
              <MyTripCard key={t.id} trip={t} />
            ))}
          </ul>
        )}
      </main>
    </Page>
  );
}
