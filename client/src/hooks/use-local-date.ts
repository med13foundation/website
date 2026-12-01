import { useEffect, useState } from "react";
import { localDateKey } from "@/config/campaignDates";

/** Refresh at local midnight, including tabs left open across an event's end date. */
export function useLocalDate() {
  const [today, setToday] = useState(localDateKey);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const refresh = () => {
      setToday(localDateKey());
      const now = new Date();
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      timer = setTimeout(refresh, midnight.getTime() - now.getTime() + 100);
    };
    refresh();
    const onVisibility = () => {
      if (document.visibilityState === "visible") setToday(localDateKey());
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);
  return today;
}
