export default function Skeleton() {
  return (
    <div className="calculator skeleton">
      <div className="display shimmer"></div>
      <div className="buttons">
        {Array.from({ length: 18 }).map((_, i) => (
          <div key={i} className="btn shimmer"></div>
        ))}
      </div>
    </div>
  );
}
