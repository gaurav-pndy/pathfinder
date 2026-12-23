/* Shared Tailwind class strings for patterns used in many places. Pure utilities, no CSS. */
export const cx = (...a) => a.filter(Boolean).join(" ");

export const wrap = "mx-auto w-full max-w-[1232px] px-[max(16px,env(safe-area-inset-left))]";
export const wrapWide = "mx-auto w-full max-w-[1232px] px-[max(16px,env(safe-area-inset-left))] min-[900px]:max-w-[1360px]";

/* surfaces */
export const glass = "bg-glass backdrop-blur-xl shadow-[inset_0_0_0_1px_var(--color-line)]";
export const popSurface =
  "bg-s1/95 backdrop-blur-xl shadow-[inset_0_0_0_1px_var(--color-line),0_24px_48px_rgb(0_0_0/0.4)]";

/* type scale */
export const t = {
  display: "text-5xl leading-none font-semibold tracking-[-0.03em] md:text-7xl min-[1100px]:text-8xl",
  h2: "text-[32px]/10 font-semibold tracking-[-0.02em] md:text-5xl/[48px]",
  h3: "text-[30px]/9 font-semibold tracking-[-0.02em]",
  h4: "text-2xl/8 font-semibold tracking-[-0.01em]",
  title1: "text-xl/7 font-medium",
  title2: "text-lg/7 font-medium",
  title3: "text-base/6 font-medium",
  title4: "text-sm/5 font-medium",
  body: "text-base/6",
  cap1: "text-sm/5 font-medium",
  cap2: "text-sm/5",
  cap3: "text-xs/4 font-semibold",
  muted: "text-muted",
};

/* buttons */
const btnBase =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition-[transform,background-color,opacity] duration-200 ease-pf active:scale-[0.97] disabled:cursor-default disabled:opacity-60";
const sizes = {
  sm: "rounded-lg px-3 py-2 text-sm/5",
  md: "rounded-xl px-4 py-3 text-base/6",
  lg: "rounded-xl px-6 py-3 text-lg/7",
};
const tones = {
  primary: "bg-sun text-bg hover:bg-sun-hi",
  ghost: `${glass} text-text hover:bg-s2/80`,
  quiet: "bg-text/10 text-text hover:bg-text/20",
};
export const btn = (size = "md", tone = "primary", extra = "") => cx(btnBase, sizes[size], tones[tone], extra);

export const iconBtn =
  "grid size-11 place-items-center rounded-xl bg-s2 transition-[transform,background-color] duration-200 ease-pf hover:bg-s3 active:scale-95";

/* text link with a line that draws in */
export const link =
  "relative inline-flex items-center gap-2 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-pf after:content-[''] hover:after:scale-x-100";

/* headline that fades from white to grey */
export const grad = "bg-linear-to-r from-white to-[#9b9b9b] bg-clip-text text-transparent";
export const mask = "block overflow-hidden pb-[0.08em]";
export const maskIn = "block will-change-transform";

/* day blocks, shared by the home page sample plan and the trip itinerary */
export const bandCls = (wide) =>
  cx(
    "relative h-[clamp(240px,36vw,480px)] overflow-hidden rounded-2xl bg-s1",
    wide ? "mx-[max(16px,calc((100vw-1232px)/2+16px))] min-[900px]:mx-[max(16px,calc((100vw-1360px)/2+16px))]" : "mx-[max(16px,calc((100vw-1232px)/2+16px))]"
  );
export const bandImg = "absolute top-[-10%] left-0 h-[120%] w-full object-cover will-change-transform";
export const bandNum =
  "absolute bottom-2 left-6 text-[96px]/none font-semibold tracking-[-0.04em] text-text [text-shadow:0_2px_24px_rgb(0_0_0/0.4)] md:left-8 md:text-[160px]";
export const dayBody = "grid gap-8 pt-10 min-[900px]:grid-cols-[3fr_7fr] min-[900px]:gap-12";
export const dayHead = "grid content-start gap-2 min-[900px]:sticky min-[900px]:top-28 min-[900px]:self-start";
export const stopsCls = "relative grid gap-8 pl-10";
export const trailCls = "absolute top-3 left-[7px] w-0.5 overflow-hidden rounded-sm bg-line";
export const trailFill = "block size-full origin-top bg-sun";
export const dotCls = "absolute top-1 -left-10 size-4 rounded-full bg-bg shadow-[inset_0_0_0_2px_var(--color-sun)]";
