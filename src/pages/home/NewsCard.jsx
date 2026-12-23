import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { DESTINATIONS } from "@/constants/destinations";
import { cx, t } from "@/lib/ui";
import { scene } from "@/lib/scenes";

export default function NewsCard({ news, index = 0 }) {
  const [bad, setBad] = useState(false);
  const fallback = scene(DESTINATIONS[index % DESTINATIONS.length].id);
  const img = news.image_url?.trim() && !bad ? news.image_url : fallback;
  const date = news.pubDate ? new Date(news.pubDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";
  const country = news.country?.[0];

  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <a href={news.link} target="_blank" rel="noreferrer" className="grid gap-4 transition-transform duration-500 ease-pf hover:-translate-y-0.5">
        <img src={img} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setBad(true)} className="aspect-[16/10] w-full rounded-2xl bg-s1 object-cover" />
        <span className="grid gap-2">
          <span className={cx(t.cap2, t.muted)}>{[date, country && country.toUpperCase(), news.source_name].filter(Boolean).join(" · ")}</span>
          <b className={cx(t.title1, "line-clamp-3")}>{news.title}</b>
          <span className={cx(t.cap2, "inline-flex items-center gap-1 text-sun")}>Read more <ArrowUpRight size={14} aria-hidden="true" /></span>
        </span>
      </a>
    </motion.li>
  );
}
