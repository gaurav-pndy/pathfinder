import { useEffect, useRef } from "react";

/* Words warm from muted to full colour one at a time as they cross a line
   two thirds down the screen. Reduced motion shows everything at once. */
export default function Words({ text, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const spans = ref.current.querySelectorAll("[data-w]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      spans.forEach((s) => s.setAttribute("data-on", ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting || e.boundingClientRect.top < 0) {
            e.target.setAttribute("data-on", "");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -34% 0px" }
    );
    spans.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={i}>
          <span data-w className="opacity-[0.28] transition-opacity duration-700 ease-pf data-[on]:opacity-100">{w}</span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
