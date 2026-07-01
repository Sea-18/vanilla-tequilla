import { useState } from "react";

export default function Tulip({ message }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`tulip ${open ? "bloom" : ""}`}
      onClick={() => setOpen(!open)}
    >
      <div className="flower">🌷</div>

      {open && (
        <div className="tulip-note">
          {message}
        </div>
      )}
    </div>
  );
}