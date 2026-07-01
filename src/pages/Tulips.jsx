import { Link } from "react-router-dom";

import Tulip from "../components/Tulip";
import Butterflies from "../components/Butterflies";
import Sparkles from "../components/Sparkles";

import tulips from "../data/tulips";

export default function Tulips() {
  return (
    <main className="tulip-page">

      <Butterflies />
        <Sparkles />
        
      <Link to="/" className="back-link">
        ← Back
      </Link>

      <h1 className="garden-title">
        🌷 Tulip Garden
      </h1>

      <p className="garden-subtitle">
        Pick a flower.
      </p>

      <div className="garden">

        {tulips.map((flower) => (
          <Tulip
            key={flower.id}
            message={flower.message}
          />
        ))}

      </div>

    </main>
  );
}