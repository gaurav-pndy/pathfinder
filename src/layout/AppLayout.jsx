import { useLocation } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import Header from "@/components/custom/Header";
import Footer from "@/pages/home/Footer";

/* Header and footer stay put; only the page between them animates on route changes. */
export default function AppLayout({ children }) {
  const location = useLocation();
  return (
    <>
      <a href="#main" className="fixed top-4 left-4 z-[100] -translate-y-24 rounded-lg bg-sun px-4 py-2 font-semibold text-bg transition-transform focus:translate-y-0" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }}>
        Skip to content
      </a>
      <Header />
      <AnimatePresence mode="wait" initial={false}>
        {children({ location, key: location.pathname })}
      </AnimatePresence>
      <Footer />
    </>
  );
}
