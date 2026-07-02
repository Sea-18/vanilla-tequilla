import { useEffect, useState } from "react";
import { BIRTHDAY_UNLOCK_AT } from "../birthdayConfig";

const unlockTime = new Date(BIRTHDAY_UNLOCK_AT).getTime();
const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

export default function useBirthdayCountdown() {
  const [remaining, setRemaining] = useState(() => Math.max(0, unlockTime - Date.now()));

  useEffect(() => {
    const update = () => setRemaining(Math.max(0, unlockTime - Date.now()));
    const timer = window.setInterval(update, SECOND);
    update();
    return () => window.clearInterval(timer);
  }, []);

  return {
    days: Math.floor(remaining / DAY),
    hours: Math.floor((remaining % DAY) / HOUR),
    minutes: Math.floor((remaining % HOUR) / MINUTE),
    seconds: Math.floor((remaining % MINUTE) / SECOND),
    isUnlocked: remaining === 0,
  };
}
