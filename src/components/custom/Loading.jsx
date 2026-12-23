import { motion } from "motion/react";
import { t } from "@/lib/ui";

export default function Loading({ text }) {
  return (
    <motion.div className="fixed inset-0 z-[150] flex flex-col items-center justify-center gap-6 bg-bg p-6 text-center" role="status" aria-live="polite" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <svg viewBox="0 0 320 120" width="320" height="120" aria-hidden="true">
        <motion.path d="M12 98 C 60 98, 70 40, 120 52 S 190 100, 236 60 S 290 20, 308 22" fill="none" stroke="var(--color-sun)" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 9" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1], repeat: Infinity, repeatDelay: 0.4 }} />
        <circle cx="12" cy="98" r="6" fill="var(--color-text)" />
        <circle cx="308" cy="22" r="7" fill="var(--color-sun)" />
      </svg>
      <p className={t.title2}>{text}</p>
    </motion.div>
  );
}
