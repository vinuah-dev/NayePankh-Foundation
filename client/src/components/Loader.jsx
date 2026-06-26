export default function Loader({ label = "Loading…" }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20 text-ink-mute dark:text-paper/60">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-plume-500 border-t-transparent" />
      <p className="text-sm">{label}</p>
    </div>
  );
}
