import Home from "./Home";
import BirthdayUpdate from "./BirthdayUpdate";
import { getBirthdayAccess } from "../birthdayConfig";

export default function HomeSwitcher() {
  const { canSeeBirthdayUpdate } = getBirthdayAccess();

  if (canSeeBirthdayUpdate) {
    return <BirthdayUpdate />;
  }

  return <Home />;
}