// Five stars, filled up to `rating` (e.g. 4.5).
export default function Stars({ rating = 0, size = "text-sm" }) {
  const full = Math.round(Number(rating) || 0);
  return (
    <span className={`${size} leading-none tracking-tight`} title={`${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= full ? "text-yellow-500" : "text-stone-300"}>
          ★
        </span>
      ))}
    </span>
  );
}
