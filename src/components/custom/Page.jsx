import { motion } from "motion/react";
import { useEffect } from "react";
import { scrollTop } from "@/lib/smooth";

/* Every route fades in from slightly below and fades out quickly. */
export default function Page({ children, title }) {
  useEffect(() => {
    scrollTop();
    if (title) document.title = title;
  }, [title]);
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
      exit={{ opacity: 0, transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] } }}
    >
      {children}
    </motion.div>
  );
}
