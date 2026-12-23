import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "@phosphor-icons/react";
import { btn, cx, t, wrap } from "@/lib/ui";
import { scene } from "@/lib/scenes";

export default function Closing() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(p, [0, 1], ["-8%", "8%"]);
  return (
    <section className="relative isolate grid h-[max(80svh,560px)] place-items-center overflow-hidden bg-s1 after:absolute after:inset-0 after:-z-[1] after:bg-bg/50 after:content-['']" ref={ref}>
      <motion.img src={scene("ladakh")} alt="" style={{ y }} loading="lazy" className="absolute top-[-10%] left-0 -z-[2] h-[120%] w-full object-cover" />
      <div className={cx("flex flex-col items-center gap-8 text-center", wrap)}>
        <h2 className={t.display}>Where next?</h2>
        <Link to="/create-trip" className={btn("lg")}>
          Plan a trip <ArrowRight size={20} weight="bold" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
