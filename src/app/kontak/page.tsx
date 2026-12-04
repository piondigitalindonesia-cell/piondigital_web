export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-16">
      <p className="text-sm font-semibold uppercase text-sky-700">Kontak</p>
      <h1 className="mt-2 text-4xl font-bold text-slate-950">Mari membahas proyek Anda</h1>
      <form className="mt-8 grid gap-5" action="#">
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Nama
          <input className="h-11 border border-slate-300 px-3 font-normal" name="name" required />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Email
          <input className="h-11 border border-slate-300 px-3 font-normal" name="email" type="email" required />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-700">
          Pesan
          <textarea className="min-h-32 border border-slate-300 px-3 py-3 font-normal" name="message" required />
        </label>
        <button type="submit" className="h-11 bg-sky-600 px-5 text-sm font-semibold text-white hover:bg-sky-700">
          Kirim pesan
        </button>
      </form>
    </div>
  );
}
