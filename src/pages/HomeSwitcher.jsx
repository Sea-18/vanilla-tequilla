import { useLocation } from "react-router-dom";

import Home from "./Home";
import BirthdayHome from "./BirthdayHome";

import useBirthdayCountdown from "../hooks/useBirthdayCountdown";
import { BIRTHDAY_PREVIEW_VALUE } from "../birthdayConfig";

export default function HomeSwitcher() {
  const location = useLocation();
  const { isUnlocked } = useBirthdayCountdown();

  const isPreview =
    new URLSearchParams(location.search).get("preview") ===
    BIRTHDAY_PREVIEW_VALUE;

  if (isUnlocked || isPreview) {
    return <BirthdayHome isPreview={isPreview} isUnlocked={isUnlocked} />;
  }

  return <Home />;
}