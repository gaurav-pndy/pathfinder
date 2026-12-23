import { Link, useLocation, useNavigate } from "react-router-dom";
import { LogoMark } from "@/components/custom/Logo";
import { scrollToId } from "@/lib/smooth";
import { cx, link, t, wrap } from "@/lib/ui";

export default function Footer() {
  const loc = useLocation();
  const navigate = useNavigate();
  const go = (id) => (e) => {
    e.preventDefault();
    if (loc.pathname === "/") scrollToId(id);
    else navigate("/", { state: { scroll: id } });
  };
  return (
    <footer className="bg-s1 py-12">
      <div className={cx(wrap, "flex flex-wrap items-center gap-x-12 gap-y-6")}>
        <Link to="/" className="inline-flex items-center gap-2 text-lg font-semibold tracking-[-0.01em]" aria-label="Pathfinder, home">
          <LogoMark />
          <span>Pathfinder</span>
        </Link>
        <ul className="mr-auto flex flex-wrap gap-6 text-sm/5">
          <li><a href="#destinations" onClick={go("destinations")} className={link}>Destinations</a></li>
          <li><a href="#how" onClick={go("how")} className={link}>How it works</a></li>
          <li><Link to="/create-trip" className={link}>Plan a trip</Link></li>
          <li><a href="mailto:gauravpandey2310@gmail.com" className={link}>Contact Us</a></li>
        </ul>
        <p className={cx(t.cap2, t.muted)}>A portfolio project. Artwork is generated for this site.</p>
      </div>
    </footer>
  );
}
