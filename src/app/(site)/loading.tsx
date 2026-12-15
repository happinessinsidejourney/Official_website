export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 rounded-full border-2 border-brand-200 border-t-saffron-500 animate-spin" />
        <p className="text-sm text-brand-600">Loading…</p>
      </div>
    </div>
  );
}
