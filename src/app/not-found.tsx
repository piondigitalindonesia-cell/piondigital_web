import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[420px] w-full max-w-3xl place-content-center px-5 text-center">
      <p className="text-sm font-semibold uppercase text-sky-700">404</p>
      <h1 className="mt-2 text-4xl font-bold text-slate-950">Halaman tidak ditemukan</h1>
      <Link href="/" className="mt-6 text-sm font-semibold text-sky-700">Kembali ke beranda</Link>
    </div>
  );
}
