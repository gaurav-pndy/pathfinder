import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Page from "@/components/custom/Page";
import Words from "@/components/custom/Words";
import Hero from "./Hero";
import Destinations from "./Destinations";
import HowItWorks from "./HowItWorks";
import Sample from "./Sample";
import TravelNews from "./TravelNews";
import Closing from "./Closing";
import { cx, t, wrap } from "@/lib/ui";
import { scrollToId } from "@/lib/smooth";

export default function HomePage() {
  const { state } = useLocation();
  useEffect(() => {
    if (state && state.scroll) {
      const t = setTimeout(() => scrollToId(state.scroll), 250);
      return () => clearTimeout(t);
    }
  }, [state]);
  return (
    <Page title="Pathfinder — day by day trip plans">
      <main id="main" tabIndex={-1}>
        <Hero />
        <Destinations />
        <section className="pt-24 pb-32" aria-label="Tagline">
          <div className={wrap}>
            <Words
              className={cx(t.h2, "max-w-[880px]")}
              text="Skip the forty open tabs. Pick a place, say how long you have, and get a plan you can walk, one morning at a time."
            />
          </div>
        </section>
        <HowItWorks />
        <Sample />
        <TravelNews />
        <Closing />
      </main>
    </Page>
  );
}
