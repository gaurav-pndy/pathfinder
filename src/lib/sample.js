import { DESTINATIONS } from "@/constants/destinations";

/* Static two day plan for the home page, built from the built in Paris data. Never calls the AI. */
export function samplePlan() {
  const dest = DESTINATIONS.find((d) => d.id === "paris");
  const slots = ["Morning", "Afternoon", "Evening"];
  let seq = 0;
  const days = [0, 1].map((n) => {
    const stops = dest.stops.slice(n * 3, n * 3 + 3).map(([name, , , note], i) => ({ seq: ++seq, name, note, slot: slots[i] }));
    return {
      n: n + 1,
      title: `${stops[0].name} to ${stops[stops.length - 1].name}`,
      meal: n === 0 ? `Lunch at a bistro near the river: ${dest.dish}.` : "A long dinner in Le Marais, booked ahead.",
      stops,
    };
  });
  return { dest: { id: dest.id, name: dest.name, sceneId: dest.id }, days, stay: "A small hotel in Le Marais.", tip: dest.tip };
}
