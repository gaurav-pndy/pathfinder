import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "@phosphor-icons/react";
import Select from "@/components/custom/Select";
import Stepper from "@/components/custom/Stepper";
import PlacePicker from "@/components/custom/PlacePicker";
import { btn, cx, glass, t } from "@/lib/ui";
import { BudgetOptions, MAX_DAYS, NoOfTravellers } from "@/constants/options";

const field =
  "flex min-w-0 flex-col justify-start gap-1 rounded-lg px-3 py-2 transition-colors duration-300 ease-pf hover:bg-text/[0.06]";

/* Quick start from the hero. It hands the choices to /create-trip, which does the real work. */
export default function BookingBar() {
  const nav = useNavigate();
  const [place, setPlace] = useState(null);
  const [days, setDays] = useState(3);
  const [people, setPeople] = useState(NoOfTravellers[1].people);
  const [budget, setBudget] = useState(BudgetOptions[1].title);

  const submit = (e) => {
    e.preventDefault();
    nav("/create-trip", {
      state: {
        location: place,
        noOfDays: String(days),
        noOfPeople: people,
        budget,
      },
    });
  };

  return (
    <form
      className={cx(
        "grid grid-cols-2 gap-2 rounded-2xl p-2 backdrop-blur-2xl min-[1020px]:grid-cols-[1.3fr_1.2fr_1.2fr_1fr_auto] ",
        glass,
      )}
      onSubmit={submit}
      aria-label="Plan a trip"
    >
      <div
        className={cx(
          field,
          "col-span-2 focus-within:bg-text/[0.06] min-[1020px]:col-auto",
        )}
      >
        <span className={cx(t.cap3, t.muted)}>Where</span>
        <PlacePicker value={place} onChange={setPlace} up />
      </div>
      <div className={field}>
        <span className={cx(t.cap3, t.muted)}>How long</span>
        <Stepper
          label="Days"
          value={days}
          max={MAX_DAYS}
          onChange={setDays}
          unit={(n) => (n === 1 ? "day" : "days")}
        />
      </div>
      <div className={field}>
        <span className={cx(t.cap3, t.muted)}>Who</span>
        <Select
          label="Who is travelling"
          value={people}
          onChange={setPeople}
          up
          options={NoOfTravellers.map((g) => ({
            id: g.people,
            label: g.title,
            hint: g.people,
          }))}
        />
      </div>
      <div className={field}>
        <span className={cx(t.cap3, t.muted)}>Budget</span>
        <Select
          label="Budget"
          value={budget}
          onChange={setBudget}
          up
          options={BudgetOptions.map((b) => ({
            id: b.title,
            label: b.title,
            hint: b.desc,
          }))}
        />
      </div>
      <button
        type="submit"
        className={btn(
          "md",
          "primary",
          "col-span-2 min-[1020px]:col-auto min-[1020px]:self-center",
        )}
      >
        Plan my trip <ArrowRight size={18} weight="bold" aria-hidden="true" />
      </button>
    </form>
  );
}
