// Skeleton loading state.
// Three reasons I opted to use a skeleton over a spinner:
//  1. It tells the user *what* is coming (cards of questions), not just "wait".
//  2. The shape change to real content feels less jarring than a spinner -> list pop.
//  3. Perceived performance: research consistently shows skeletons feel faster.
export default function Loading() {
  return (
    <div className="space-y-4" aria-busy="true" aria-live="polite">
      <p className="text-sm text-muted">Generating questions…</p>
      {[0, 1, 2].map((i) => (
        <div key={i} className="card animate-pulse">
          <div className="h-3 w-20 bg-line rounded mb-3" />
          <div className="h-4 w-3/4 bg-line rounded mb-2" />
          <div className="h-3 w-full bg-line/70 rounded mb-1.5" />
          <div className="h-3 w-2/3 bg-line/70 rounded" />
        </div>
      ))}
    </div>
  );
}
