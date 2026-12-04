export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-16" aria-label="Memuat halaman">
      <div className="h-8 w-48 animate-pulse bg-slate-200" />
      <div className="mt-5 h-20 w-full max-w-2xl animate-pulse bg-slate-100" />
    </div>
  );
}
