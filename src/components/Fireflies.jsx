export default function Fireflies() {
  return (
    <div className="fireflies">

      {[...Array(10)].map((_, i) => (
        <span
          key={`big-${i}`}
          className="firefly big"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${10 + Math.random() * 8}s`,
          }}
        />
      ))}

      {[...Array(20)].map((_, i) => (
        <span
          key={`small-${i}`}
          className="firefly small"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${8 + Math.random() * 6}s`,
          }}
        />
      ))}

      {[...Array(35)].map((_, i) => (
        <span
          key={`spark-${i}`}
          className="sparkle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 6}s`,
          }}
        />
      ))}

    </div>
  );
}