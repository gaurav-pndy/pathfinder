import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { HERO } from "@/lib/scenes";
import { cx, mask, maskIn, t, wrap } from "@/lib/ui";
import BookingBar from "./BookingBar";

const EASE = [0.22, 1, 0.36, 1];
const DEPTH = [0.18, 0.4, 0.68, 1];

function Layer({ src, depth, scrollY, px, py, i, calm }) {
  const y = useTransform(scrollY, [0, 1], [0, (1 - depth) * 260]);
  const x = useTransform(px, (v) => (calm ? 0 : v * depth * -26));
  const yy = useTransform(py, (v) => (calm ? 0 : v * depth * -12));
  return (
    <motion.div
      className="absolute -inset-x-[3%] -inset-y-[4%] will-change-transform"
      style={{ y, x, translateY: yy }}
      initial={{ opacity: 0, scale: 1.1 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.8, delay: 0.1 + i * 0.12, ease: EASE }}
    >
      <img
        src={src}
        alt=""
        decoding="async"
        className="size-full object-cover object-bottom"
      />
    </motion.div>
  );
}

const LINES = ["Pick a place.", "We’ll plan the days."];

export default function Hero() {
  const ref = useRef(null);
  const calm = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const px = useSpring(useMotionValue(0), { stiffness: 50, damping: 18 });
  const py = useSpring(useMotionValue(0), { stiffness: 50, damping: 18 });
  const fade = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], [0, -120]);

  const onMove = (e) => {
    if (calm || e.pointerType === "touch") return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      className="relative isolate flex min-h-[max(100svh,720px)] flex-col justify-between overflow-hidden pt-36 pb-8 md:pt-44 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:bottom-1/4 before:z-0 before:bg-linear-to-b before:from-[rgb(10_12_26/0.78)] before:via-[rgb(10_12_26/0.5)] before:via-45% before:to-[rgb(10_12_26/0)] before:content-['']"
      ref={ref}
      onPointerMove={onMove}
      aria-label="Plan a trip"
    >
      <div className="absolute inset-0 -z-10 bg-[#0c0e1c]" aria-hidden="true">
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
        >
          <img
            src={HERO.sky}
            alt=""
            className="size-full object-cover object-[50%_30%]"
          />
        </motion.div>
        <motion.div
          className="absolute -inset-x-[3%] -inset-y-[4%] will-change-transform"
          style={{ y: useTransform(scrollYProgress, [0, 1], [0, 200]) }}
        >
          <div
            className="absolute top-0 left-0 h-full w-[200%] animate-drift bg-[length:50%_100%] bg-repeat-x opacity-90 will-change-transform motion-reduce:animate-none"
            style={{ backgroundImage: `url(${HERO.clouds})` }}
          />
        </motion.div>
        {HERO.layers.map((src, i) => (
          <Layer
            key={i}
            i={i}
            src={src}
            depth={DEPTH[i]}
            scrollY={scrollYProgress}
            px={px}
            py={py}
            calm={calm}
          />
        ))}
      </div>

      {/* <Route fade={fade} /> */}

      <motion.div
        className={cx("relative z-[1]", wrap)}
        style={{ opacity: fade, y: lift }}
      >
        <h1 className={cx(t.display, "max-w-[900px] text-white")}>
          {LINES.map((l, i) => (
            <span className={mask} key={l}>
              <motion.span
                className={maskIn}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 1.1,
                  delay: 0.5 + i * 0.12,
                  ease: EASE,
                }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          className="mt-4 max-w-[680px] text-base/6 text-white/85 [text-shadow:0_1px_20px_rgb(8_10_24/0.6)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1, ease: EASE }}
        >
          Any destination, planned day by day.
        </motion.p>
      </motion.div>

      <motion.div
        className={cx("relative z-[1]", wrap)}
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.2, ease: EASE }}
      >
        <BookingBar />
      </motion.div>
    </section>
  );
}
