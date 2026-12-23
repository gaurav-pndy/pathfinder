// Every scene is rendered art that ships with the project (src/assets/scenes).
// To use real photographs instead, drop files with the same names into that folder.
const files = import.meta.glob("../assets/scenes/*.webp", { eager: true, query: "?url", import: "default" });
const byName = Object.fromEntries(Object.entries(files).map(([p, u]) => [p.split("/").pop().replace(".webp", ""), u]));

export const scene = (id) => byName[id === "machu-picchu" ? "machu" : id];

export const HERO = {
  sky: byName["hero-sky"],
  clouds: byName["hero-clouds"],
  layers: [byName["hero-l1"], byName["hero-l2"], byName["hero-l3"], byName["hero-l4"]],
};

// Horizontal focus (percent) so portrait crops keep the landmark in frame.
export const FOCUS = {
  paris: 62,
  rishikesh: 50,
  singapore: 56,
  "machu-picchu": 66,
  darjeeling: 55,
  tokyo: 58,
  nainital: 50,
  bali: 46,
  rome: 50,
  ladakh: 56,
};
