import { GetPhotoRefUrl, GetPlaceDetails } from "@/service/GlobalAPI";

/* One cached, throttled lookup per search text. Returns { photo, pos } and never throws. */
const cache = new Map();
let running = 0;
const waiting = [];

const next = () => {
  while (running < 4 && waiting.length) {
    const job = waiting.shift();
    running++;
    job().finally(() => {
      running--;
      next();
    });
  }
};
const queue = (fn) =>
  new Promise((resolve) => {
    waiting.push(() => fn().then(resolve));
    next();
  });

export function getPlaceInfo(query, { photoIndex = 0, width = 1600, height = 1200 } = {}) {
  const key = `${query}|${photoIndex}|${width}`;
  if (!cache.has(key)) {
    cache.set(
      key,
      queue(async () => {
        try {
          const resp = await GetPlaceDetails({ textQuery: query });
          const place = resp.data?.places?.[0];
          const photos = place?.photos || [];
          const p = photos[Math.min(photoIndex, photos.length - 1)];
          return {
            photos: photos.map((x) => ({ name: x.name, w: x.widthPx || 0, h: x.heightPx || 0 })),
            photo: p ? GetPhotoRefUrl(p.name, width, height) : null,
            pos: place?.location ? [place.location.longitude, place.location.latitude] : null,
          };
        } catch {
          return { photos: [], photo: null, pos: null };
        }
      })
    );
  }
  return cache.get(key);
}

/* Only a sharp, wide photo is allowed as a hero. Google never returns more pixels than the
   original has, so we ask for photos that are at least MIN_W wide and clearly landscape.
   Returns a URL or null (the page then falls back to its own artwork). */
export const HERO_MIN_W = 2000;
export async function getHeroPhoto(label) {
  const lists = await Promise.all(
    [label, `${label} landmark`, `${label} skyline`].map((q) => getPlaceInfo(q, { photoIndex: 0, width: 400, height: 300 }))
  );
  const seen = new Set();
  const good = lists
    .flatMap((r) => r.photos || [])
    .filter((p) => p.name && !seen.has(p.name) && seen.add(p.name))
    .filter((p) => p.w >= HERO_MIN_W && p.w / Math.max(p.h, 1) >= 1.35)
    .sort((a, b) => b.w - a.w);
  return good.length ? GetPhotoRefUrl(good[0].name, Math.min(good[0].w, 3200), Math.min(good[0].h, 2400)) : null;
}
