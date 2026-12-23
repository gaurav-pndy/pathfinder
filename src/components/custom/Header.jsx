import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import * as Popover from "@radix-ui/react-popover";
import { googleLogout } from "@react-oauth/google";
import { LogoMark } from "./Logo";
import SignInDialog from "./SignInDialog";
import { useUser } from "@/context/UserContext";
import { lockScroll, scrollToId } from "@/lib/smooth";
import { btn, cx, glass, link, popSurface, t } from "@/lib/ui";

const LINKS = [
  { id: "destinations", label: "Destinations" },
  { id: "how", label: "How it works" },
  { id: "sample", label: "A sample plan" },
];

const brand = "mr-auto inline-flex items-center gap-2 text-lg font-semibold tracking-[-0.01em]";
const bigLink = "block py-1 text-left text-4xl/10 font-semibold tracking-[-0.02em]";

export default function Header() {
  const { user, setUser } = useUser();
  const [open, setOpen] = useState(false);
  const [signIn, setSignIn] = useState(false);
  const loc = useLocation();
  const navigate = useNavigate();

  useEffect(() => setOpen(false), [loc.pathname]);
  useEffect(() => {
    lockScroll(open);
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    if (loc.pathname === "/") scrollToId(id);
    else navigate("/", { state: { scroll: id } });
  };

  // Same behaviour as the original site.
  const logout = () => {
    googleLogout();
    localStorage.clear();
    setUser(null);
    window.location.href = "/";
  };

  const delay = (i) => (open ? { transitionDelay: `${i * 60 + 80}ms` } : undefined);
  const item = cx("transition-[opacity,transform] duration-500 ease-pf", open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0");

  return (
    <header className="pointer-events-none fixed inset-x-0 top-[max(16px,env(safe-area-inset-top))] z-[100] flex justify-center px-4">
      <nav className={cx("pointer-events-auto relative z-[2] flex w-[min(920px,100%)] items-center gap-6 rounded-2xl py-2 pr-2 pl-4", glass)} aria-label="Main">
        <Link to="/" className={brand} aria-label="Pathfinder, home">
          <LogoMark />
          <span>Pathfinder</span>
        </Link>
        <ul className="mr-2 hidden gap-6 text-sm/5 font-medium min-[820px]:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} onClick={go(l.id)} className={link}>{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="hidden items-center gap-4 text-sm/5 font-medium min-[820px]:flex">
          {user ? (
            <>
              <Link to="/my-trips" className={link} aria-current={loc.pathname === "/my-trips" ? "page" : undefined}>My trips</Link>
              <Popover.Root>
                <Popover.Trigger className="size-9 overflow-hidden rounded-full bg-s2 transition-transform duration-200 ease-pf hover:scale-105 active:scale-95" aria-label="Account">
                  <img src={user.picture} alt="" referrerPolicy="no-referrer" className="size-full object-cover" />
                </Popover.Trigger>
                <Popover.Portal>
                  <Popover.Content className={cx("z-[80] grid min-w-[220px] justify-items-start gap-1 rounded-2xl p-4", popSurface)} align="end" sideOffset={10}>
                    <p className={t.title3}>{user.name}</p>
                    <p className={cx(t.cap2, t.muted)}>{user.email}</p>
                    <button type="button" className={btn("sm", "quiet", "mt-3")} onClick={logout}>Logout</button>
                  </Popover.Content>
                </Popover.Portal>
              </Popover.Root>
            </>
          ) : (
            <button type="button" className={btn("sm", "quiet")} onClick={() => setSignIn(true)}>Sign In</button>
          )}
        </div>
        <Link to="/create-trip" className={btn("sm", "primary", "hidden min-[820px]:inline-flex")} aria-current={loc.pathname === "/create-trip" ? "page" : undefined}>
          {user ? "Create New Trip" : "Plan a trip"}
        </Link>
        <button type="button" className="group ml-auto grid size-10 place-items-center rounded-xl min-[820px]:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
          <span className="relative block h-3 w-5" aria-hidden="true">
            <i className="absolute inset-x-0 top-px h-0.5 rounded-sm bg-text transition-transform duration-500 ease-pf group-aria-expanded:translate-y-1 group-aria-expanded:rotate-45" />
            <i className="absolute inset-x-0 bottom-px h-0.5 rounded-sm bg-text transition-transform duration-500 ease-pf group-aria-expanded:-translate-y-1 group-aria-expanded:-rotate-45" />
          </span>
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={cx(
          "fixed inset-0 z-[1] flex items-center bg-bg/95 px-6 pt-24 pb-8 backdrop-blur-2xl transition-[opacity,visibility] duration-500 ease-pf min-[820px]:hidden",
          open ? "pointer-events-auto visible opacity-100" : "pointer-events-none invisible opacity-0 [transition-delay:0s,0.5s]"
        )}
        aria-hidden={!open}
      >
        <ul className="grid w-full gap-4">
          {LINKS.map((l, i) => (
            <li key={l.id} className={item} style={delay(i)}>
              <a href={`#${l.id}`} onClick={go(l.id)} className={bigLink} tabIndex={open ? 0 : -1}>{l.label}</a>
            </li>
          ))}
          {user && (
            <li className={item} style={delay(LINKS.length)}>
              <Link to="/my-trips" className={bigLink} tabIndex={open ? 0 : -1}>My trips</Link>
            </li>
          )}
          <li className={item} style={delay(LINKS.length + 1)}>
            {user ? (
              <button type="button" className={bigLink} tabIndex={open ? 0 : -1} onClick={logout}>Logout</button>
            ) : (
              <button type="button" className={bigLink} tabIndex={open ? 0 : -1} onClick={() => { setOpen(false); setSignIn(true); }}>Sign In</button>
            )}
          </li>
          <li className={item} style={delay(LINKS.length + 2)}>
            <Link to="/create-trip" className={btn("lg", "primary", "mt-4 w-full")} tabIndex={open ? 0 : -1}>{user ? "Create New Trip" : "Plan a trip"}</Link>
          </li>
        </ul>
      </div>
      <SignInDialog open={signIn} onOpenChange={setSignIn} />
    </header>
  );
}
