/* Gemini returns itinerary as { day1: {...}, day2: {...} }; tolerate an array too. */
export function getDays(trip) {
  const it = trip?.tripData?.itinerary;
  if (!it) return [];
  const entries = Array.isArray(it) ? it.map((d, i) => [`day${i + 1}`, d]) : Object.entries(it);
  return entries
    .map(([key, d]) => ({ key, n: parseInt(key.replace(/\D/g, ""), 10) || 0, ...d }))
    .sort((a, b) => a.n - b.n)
    .map((d, i) => ({ ...d, n: d.n || i + 1, schedule: d.schedule || d.plan || [] }));
}

export const mapsUrl = (...parts) =>
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(parts.filter(Boolean).join(" "));
