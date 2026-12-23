import axios from "axios";

const BASE_URL = "https://places.googleapis.com/v1/places:searchText";
const KEY = import.meta.env.VITE_GOOGLE_PLACES_API_KEY;

const config = {
  headers: {
    "Content-Type": "application/json",
    "X-Goog-Api-Key": KEY,
    "X-Goog-FieldMask": "places.photos,places.displayName,places.id,places.location",
  },
};

export const GetPlaceDetails = (data) => axios.post(BASE_URL, data, config);

export const GetPhotoRefUrl = (name, w = 1600, h = 1200) =>
  `https://places.googleapis.com/v1/${name}/media?maxHeightPx=${h}&maxWidthPx=${w}&key=${KEY}`;
