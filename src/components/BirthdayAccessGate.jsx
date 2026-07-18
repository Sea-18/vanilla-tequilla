import { Navigate, useLocation } from "react-router-dom";
import { getBirthdayAccess } from "../birthdayConfig";

export default function BirthdayAccessGate({ children }) {
  const location = useLocation();
  const { canEnterBirthdayWorld } = getBirthdayAccess();

  if (canEnterBirthdayWorld) {
    return children;
  }

  return (
    <Navigate
      to="/birthday-launch"
      replace
      state={{ attemptedPath: `${location.pathname}${location.search}` }}
    />
  );
}
