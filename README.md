# Pathfinder

AI trip planner. Search any destination, pick days, travellers and budget, and get hotels plus a day by day itinerary. Sign in with Google to save trips under My Trips.

## Stack

React 18, Vite 5, React Router 6, Motion, Lenis, Phosphor icons, Tailwind CSS v4 (via `@tailwindcss/vite`, no config files; theme tokens live in `src/index.css`).
Google OAuth, Firestore (`AiTrips` collection), Gemini (REST), Google Places (autocomplete and photos), newsdata.io.
No Python anywhere. The artwork in `src/assets/scenes` ships as plain .webp files.

## Run

```
npm install
cp .env.example .env   # fill in the keys
npm run dev
```

## Routes

`/` home, `/create-trip`, `/view-trip/:tripid`, `/my-trips`

## Gemini model

`src/service/AIModel.jsx` calls the Gemini REST API. The model comes from `VITE_GEMINI_MODEL` and defaults to `gemini-3.8-flash`.
