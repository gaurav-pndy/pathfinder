import { useEffect, useState } from "react";
import { getPlaceInfo } from "@/service/placeInfo";

export function usePlaceInfo(query, opts) {
  const [info, setInfo] = useState(null);
  const key = opts ? JSON.stringify(opts) : "";
  useEffect(() => {
    setInfo(null);
    if (!query) return;
    let live = true;
    getPlaceInfo(query, opts).then((r) => live && setInfo(r));
    return () => {
      live = false;
    };
  }, [query, key]); // eslint-disable-line react-hooks/exhaustive-deps
  return info;
}
