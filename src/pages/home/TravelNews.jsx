import { useEffect, useState } from "react";
import { cx, t, wrap } from "@/lib/ui";
import NewsCard from "./NewsCard";

/* Same newsdata.io tourism feed as before. The section hides itself when there is nothing to show. */
export default function TravelNews() {
  const key = import.meta.env.VITE_NEWSDATA_API_KEY;
  const [news, setNews] = useState([]);

  useEffect(() => {
    if (!key) return;
    let live = true;
    (async () => {
      try {
        const res = await fetch(
          `https://newsdata.io/api/1/latest?apiKey=${key}&category=tourism&language=en`,
        );
        if (!res.ok) throw new Error(`Error: ${res.status} ${res.statusText}`);
        const data = await res.json();
        if (live) setNews(Array.isArray(data.results) ? data.results : []);
      } catch (error) {
        console.error("Failed to fetch travel news:", error);
      }
    })();
    return () => {
      live = false;
    };
  }, [key]);

  if (!news.length) return null;
  return (
    <section className="py-24" aria-label="Tourism news">
      <div className={cx(wrap, "grid gap-8")}>
        <h2 className={t.h2}>What’s new in tourism</h2>
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-10">
          {news.slice(0, 6).map((n, i) => (
            <NewsCard key={n.article_id || i} news={n} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
