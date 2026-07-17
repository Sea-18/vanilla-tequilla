import { useEffect, useMemo, useState } from "react";
import {
  BIRTHDAY_JOURNEY_EVENT,
  BIRTHDAY_JOURNEY_STORAGE_KEY,
  birthdayJourneyStops,
  getBirthdayJourneyVisitedKeys,
  isBirthdayJourneyComplete,
} from "../data/birthdayJourney";

export default function useBirthdayJourney() {
  const [visitedKeys, setVisitedKeys] = useState(() =>
    getBirthdayJourneyVisitedKeys()
  );

  useEffect(() => {
    function refreshJourney() {
      setVisitedKeys(getBirthdayJourneyVisitedKeys());
    }

    function handleJourneyUpdate(event) {
      const eventKeys = event?.detail?.visitedKeys;

      if (Array.isArray(eventKeys)) {
        setVisitedKeys(eventKeys);
        return;
      }

      refreshJourney();
    }

    function handleStorage(event) {
      if (
        event.key === BIRTHDAY_JOURNEY_STORAGE_KEY ||
        event.key === null
      ) {
        refreshJourney();
      }
    }

    window.addEventListener(BIRTHDAY_JOURNEY_EVENT, handleJourneyUpdate);
    window.addEventListener("storage", handleStorage);
    window.addEventListener("focus", refreshJourney);

    return () => {
      window.removeEventListener(
        BIRTHDAY_JOURNEY_EVENT,
        handleJourneyUpdate
      );
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("focus", refreshJourney);
    };
  }, []);

  const visitedSet = useMemo(() => new Set(visitedKeys), [visitedKeys]);
  const totalStops = birthdayJourneyStops.length;
  const visitedCount = birthdayJourneyStops.filter((stop) =>
    visitedSet.has(stop.key)
  ).length;
  const isComplete = isBirthdayJourneyComplete(visitedKeys);
  const remainingStops = birthdayJourneyStops.filter(
    (stop) => !visitedSet.has(stop.key)
  );

  return {
    stops: birthdayJourneyStops,
    visitedKeys,
    visitedSet,
    visitedCount,
    totalStops,
    remainingStops,
    isComplete,
    progressPercent:
      totalStops === 0 ? 100 : (visitedCount / totalStops) * 100,
  };
}
