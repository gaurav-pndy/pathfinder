import { useEffect, useState } from "react";

/* Height for a timeline line so it stops at the last dot instead of running past the last card. */
export function useTrailEnd(ref) {
  const [h, setH] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const last = el.querySelector(":scope > li:last-child");
      setH(last ? last.offsetTop : 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return h;
}
