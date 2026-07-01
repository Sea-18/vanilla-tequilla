export default function Butterflies() {
  return (
    <div className="butterflies">
      {Array.from({ length: 7 }).map((_, i) => (
        <span
          key={i}
          className="butterfly"
          style={{
            animationDelay: `${i * 2}s`
          }}
        >
          🦋
        </span>
      ))}
    </div>
  );
}