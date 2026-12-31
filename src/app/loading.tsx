export default function Loading() {
  return (
    <div
      className="flex min-h-[60vh] items-center justify-center bg-white px-6"
      role="status"
      aria-label="Loading content"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-border border-t-primary" />
        <p className="text-sm font-medium text-body">Loading TEKSYNK...</p>
      </div>
    </div>
  );
}
