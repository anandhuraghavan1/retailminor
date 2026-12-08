export default function Loading() {
  return (
    <div className="mx-auto grid max-w-[1520px] grid-cols-2 gap-4 px-4 py-10 lg:grid-cols-4">
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} className="aspect-[3/4] animate-pulse rounded-2xl bg-line" />
      ))}
    </div>
  );
}
