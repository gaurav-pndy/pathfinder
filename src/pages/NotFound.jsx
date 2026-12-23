import { Link } from "react-router-dom";
import Page from "@/components/custom/Page";
import { btn, cx, t } from "@/lib/ui";
import { scene } from "@/lib/scenes";

export default function NotFound() {
  return (
    <Page title="Page not found · Pathfinder">
      <main id="main" tabIndex={-1} className="relative isolate grid min-h-svh place-items-center bg-s1 after:absolute after:inset-0 after:-z-[1] after:bg-bg/50 after:content-['']">
        <img src={scene("ladakh")} alt="" className="absolute inset-0 -z-[2] size-full object-cover" />
        <div className="grid justify-items-center gap-4 px-4 py-24 text-center">
          <p className={cx(t.cap1, t.muted)}>404</p>
          <h1 className={t.display}>Off the map.</h1>
          <p className={cx(t.body, t.muted)}>That page doesn’t exist. The trail back starts here.</p>
          <Link to="/" className={btn("lg", "primary", "mt-4")}>Back to the start</Link>
        </div>
      </main>
    </Page>
  );
}
