export default function Rain() {

  const drops = Array.from({ length: 120 });

  return (
    <div className="rain">
      {drops.map((_, i) => (
        <span
          key={i}
          className="drop"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${0.7 + Math.random() * 0.4}s`
          }}
        />
      ))}
    </div>
  );
}