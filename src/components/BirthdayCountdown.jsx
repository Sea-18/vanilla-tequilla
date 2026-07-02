import useBirthdayCountdown from "../hooks/useBirthdayCountdown";

const pad = (value) => String(value).padStart(2, "0");

export default function BirthdayCountdown({ compact = false }) {
  const { days, hours, minutes, seconds, isUnlocked } = useBirthdayCountdown();

  if (isUnlocked) return <p className="birthday-countdown-ready">The surprise is ready ✨</p>;

  const units = [[days, "days"], [hours, "hours"], [minutes, "minutes"], [seconds, "seconds"]];
  const label = [days + " days", hours + " hours", minutes + " minutes", seconds + " seconds until the birthday surprise"].join(", ");

  return (
    <div className={"birthday-countdown " + (compact ? "is-compact" : "")} aria-label={label}>
      {units.map(([value, unit]) => (
        <div className="birthday-countdown-unit" key={unit}>
          <strong>{unit === "days" ? value : pad(value)}</strong>
          <span>{unit}</span>
        </div>
      ))}
    </div>
  );
}
