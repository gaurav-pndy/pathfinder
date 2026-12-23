import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "@phosphor-icons/react";
import { toast } from "sonner";
import Page from "@/components/custom/Page";
import WorldMap from "@/components/custom/WorldMap";
import Stepper from "@/components/custom/Stepper";
import PlacePicker from "@/components/custom/PlacePicker";
import OptionIcon from "@/components/custom/OptionIcon";
import SignInDialog from "@/components/custom/SignInDialog";
import Loading from "@/components/custom/Loading";
import { AI_PROMPT, BudgetOptions, MAX_DAYS, NoOfTravellers } from "@/constants/options";
import { COORDS, DESTINATIONS, posOf } from "@/constants/destinations";
import { generateTripData } from "@/service/AIModel";
import { getPlaceInfo } from "@/service/placeInfo";
import { saveTrip } from "@/service/trips";
import { btn, cx, t } from "@/lib/ui";
import { useUser } from "@/context/UserContext";

const lbl = cx(t.title4, "mb-3 block");
const opt = (on) =>
  cx(
    "relative grid cursor-pointer content-start gap-1 rounded-2xl p-4 transition-[transform,background-color,box-shadow] duration-300 ease-pf active:scale-[0.98] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-sun",
    on ? "bg-sun/10 shadow-[inset_0_0_0_2px_var(--color-sun)]" : "bg-s1 shadow-[inset_0_0_0_1px_var(--color-line)] hover:bg-s2"
  );
const optIco = "mb-2 grid size-10 place-items-center rounded-xl bg-s3 text-sun";

const EASE = [0.22, 1, 0.36, 1];
const POPULAR = DESTINATIONS.map((d) => ({ label: "", pos: COORDS[d.id] }));
const fmt = ([lon, lat]) => `${Math.abs(lat).toFixed(2)}° ${lat >= 0 ? "N" : "S"}, ${Math.abs(lon).toFixed(2)}° ${lon >= 0 ? "E" : "W"}`;

export default function CreateTrip() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { user } = useUser();
  const [form, setForm] = useState({
    location: state?.location || null,
    noOfDays: state?.noOfDays || "3",
    budget: state?.budget || "",
    noOfPeople: state?.noOfPeople || "",
  });
  const [openDialog, setOpenDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pos, setPos] = useState(null);

  const set = (name, value) => setForm((f) => ({ ...f, [name]: value }));
  const label = form.location?.label || "";

  // Move the map to whatever place is chosen. Built in places are instant, others use Google Places.
  useEffect(() => {
    if (!label) return setPos(null);
    const known = posOf(label);
    if (known) return setPos(known);
    let live = true;
    getPlaceInfo(label, { width: 200, height: 200 }).then((r) => live && setPos(r.pos));
    return () => { live = false; };
  }, [label]);

  const generate = async (u = user) => {
    if (!u) return setOpenDialog(true);
    const days = Number(form.noOfDays);
    if (!form.location || !days || days < 1 || days > MAX_DAYS || !form.budget || !form.noOfPeople) {
      return toast("Please fill all details");
    }
    setLoading(true);
    try {
      const prompt = AI_PROMPT.replace("{location}", form.location.label)
        .replace(/{totalDays}/g, form.noOfDays)
        .replace("{noOfPeople}", form.noOfPeople)
        .replace("{budget}", form.budget);
      const tripData = await generateTripData(prompt);
      const id = await saveTrip({ formData: form, tripData, email: u.email });
      navigate("/view-trip/" + id);
    } catch (e) {
      console.error(e);
      toast.error(e?.message || "We couldn't generate that trip. Please try again.");
      setLoading(false);
    }
  };

  const name = label.split(",")[0];
  const rest = label.split(",").slice(1).join(",").trim();

  return (
    <Page title="Create a trip · Pathfinder">
      <main id="main" tabIndex={-1} className="grid min-h-svh min-[1000px]:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="relative h-[44svh] overflow-hidden bg-s1 min-[1000px]:sticky min-[1000px]:top-0 min-[1000px]:h-svh" aria-hidden="true">
          <WorldMap focus={pos} zoom={2.6} pins={pos ? [] : POPULAR} />
          <div className="absolute inset-x-0 bottom-0 grid gap-1 bg-linear-to-t from-bg to-transparent p-6 pt-24 md:p-10">
            <AnimatePresence mode="wait">
              <motion.div key={name || "none"} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: EASE }}>
                <p className={t.h3}>{name || "Anywhere"}</p>
                <p className={cx(t.cap2, t.muted)}>{name ? [rest, pos && fmt(pos)].filter(Boolean).join(" · ") : "Start typing a city or country"}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <form className="grid content-start gap-8 px-[max(16px,env(safe-area-inset-left))] pt-12 pb-24 min-[1000px]:px-14 min-[1000px]:pt-32" onSubmit={(e) => { e.preventDefault(); generate(); }} noValidate>
          <h1 className={t.h3}>Tell us your travel preferences</h1>
          <p className={cx(t.body, t.muted)}>Just provide some basic information, and our trip planner will generate a customized itinerary based on your preferences.</p>

          <section>
            <h2 className={lbl}>What is destination of choice?</h2>
            <PlacePicker boxed value={form.location} onChange={(v) => set("location", v)} />
          </section>

          <section>
            <h2 className={lbl}>How many days are you planning your trip?</h2>
            <Stepper label="Days" value={Number(form.noOfDays) || 1} max={MAX_DAYS} onChange={(n) => set("noOfDays", String(n))} unit={(n) => (n === 1 ? "day" : "days")} />
          </section>

          <fieldset>
            <legend className={lbl}>Who do you plan on traveling with on your next adventure?</legend>
            <div className="grid grid-cols-2 gap-3" role="radiogroup">
              {NoOfTravellers.map((g) => (
                <label key={g.id} className={opt(form.noOfPeople === g.people)}>
                  <input className="sr-only" type="radio" name="people" value={g.people} checked={form.noOfPeople === g.people} onChange={() => set("noOfPeople", g.people)} />
                  <span className={optIco}><OptionIcon name={g.icon} /></span>
                  <b className={t.title2}>{g.title}</b>
                  <span className={cx(t.cap3, t.muted)}>{g.people}</span>
                  <span className={cx(t.cap2, t.muted)}>{g.desc}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className={lbl}>What is Your Budget?</legend>
            <div className="grid gap-3 sm:grid-cols-3" role="radiogroup">
              {BudgetOptions.map((b) => (
                <label key={b.id} className={opt(form.budget === b.title)}>
                  <input className="sr-only" type="radio" name="budget" value={b.title} checked={form.budget === b.title} onChange={() => set("budget", b.title)} />
                  <span className={optIco}><OptionIcon name={b.icon} /></span>
                  <b className={t.title2}>{b.title}</b>
                  <span className={cx(t.cap2, t.muted)}>{b.desc}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <button type="submit" className={btn("lg", "primary", "justify-self-start")} disabled={loading}>
            Generate Trip <ArrowRight size={20} weight="bold" aria-hidden="true" />
          </button>
        </form>
      </main>

      <AnimatePresence>{loading && <Loading text={`Planning ${form.noOfDays} ${Number(form.noOfDays) === 1 ? "day" : "days"} in ${name}`} />}</AnimatePresence>
      <SignInDialog open={openDialog} onOpenChange={setOpenDialog} onSuccess={(u) => generate(u)} />
    </Page>
  );
}
