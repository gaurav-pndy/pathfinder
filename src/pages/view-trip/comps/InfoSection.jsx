import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowLeft, CalendarBlank, Check, Coins, ShareNetwork, UsersThree } from "@phosphor-icons/react";
import { FOCUS, scene } from "@/lib/scenes";
import { sceneIdFor } from "@/constants/destinations";
import { btn, cx, grad, mask, maskIn, wrap } from "@/lib/ui";
import { HERO_MIN_W, getHeroPhoto } from "@/service/placeInfo";

const EASE = [0.22, 1, 0.36, 1];

export default function InfoSection({ trip }) {
  const sel = trip.userSelection || {};
  const label = sel.location?.label || "Your trip";
  const ref = useRef(null);
  const [copied, setCopied] = useState(false);
  const [photo, setPhoto] = useState(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(p, [0, 1], ["0%", "22%"]);
  const s = useTransform(p, [0, 1], [1.02, 1.18]);
  const t = useTransform(p, [0, 0.8], [1, 0]);
  const sid = sceneIdFor(label);

  // Hero only uses a photo that is big and wide enough. Otherwise the generated artwork stays.
  useEffect(() => {
    let live = true;
    setPhoto(null);
    getHeroPhoto(label).then((u) => live && setPhoto(u));
    return () => { live = false; };
  }, [label]);

  const check = (e) => {
    const im = e.currentTarget;
    if (im.naturalWidth < HERO_MIN_W * 0.7) setPhoto(null);
  };

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch { setCopied(false); }
  };

  return (
    <section
      className="relative isolate flex h-svh min-h-[560px] items-end overflow-hidden bg-s1 after:absolute after:inset-0 after:-z-10 after:bg-linear-to-t after:from-bg after:via-bg/30 after:to-bg/20 after:content-[]"
      ref={ref}
    >
      <motion.img
        key={photo || "art"}
        src={photo || scene(sid)}
        alt=""
        onLoad={photo ? check : undefined}
        onError={() => setPhoto(null)}
        className="absolute top-[-20%] left-0 -z-20 h-[120%] w-full object-cover will-change-transform"
        style={{ y, scale: s, objectPosition: photo ? "50% 50%" : `${FOCUS[sid] ?? 50}% 50%` }}
      />
      <motion.div className={cx(wrap, "grid gap-6 pt-28 pb-12 md:pb-16")} style={{ opacity: t }}>
        <h1 className={cx("max-w-[14ch] text-5xl leading-[1.02] font-semibold tracking-[-0.03em] md:text-7xl min-[1100px]:text-8xl", grad)}>
          <span className={mask}>
            <motion.span className={maskIn} initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.25, ease: EASE }}>
              {label}
            </motion.span>
          </span>
        </h1>
        <motion.ul className="flex flex-wrap gap-x-6 gap-y-2 text-base/6 text-text" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.8 }}>
          <li className="inline-flex items-center gap-2"><CalendarBlank size={18} aria-hidden="true" className="text-sun" /> {sel.noOfDays} {Number(sel.noOfDays) === 1 ? "Day" : "Days"}</li>
          <li className="inline-flex items-center gap-2"><Coins size={18} aria-hidden="true" className="text-sun" /> {sel.budget} budget</li>
          <li className="inline-flex items-center gap-2"><UsersThree size={18} aria-hidden="true" className="text-sun" /> {sel.noOfPeople}</li>
        </motion.ul>
        <motion.div className="flex flex-wrap gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.8 }}>
          <Link to="/my-trips" className={btn("md", "ghost")}><ArrowLeft size={18} aria-hidden="true" /> My trips</Link>
          <button type="button" className={btn("md", "ghost")} onClick={share}>
            {copied ? <Check size={18} weight="bold" aria-hidden="true" /> : <ShareNetwork size={18} aria-hidden="true" />}
            {copied ? "Link copied" : "Copy link"}
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
