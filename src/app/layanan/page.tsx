const services = [
  ["Web Development", "Website bisnis dan platform web yang cepat, responsif, dan mudah dikelola."],
  ["Digital Strategy", "Perencanaan digital berbasis tujuan bisnis, audiens, dan pertumbuhan jangka panjang."],
  ["SEO & Content", "Fondasi pencarian organik dan konten yang relevan untuk meningkatkan visibilitas."],
];

export default function ServicesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-16">
      <p className="text-sm font-semibold uppercase text-sky-700">Layanan</p>
      <h1 className="mt-2 max-w-2xl text-4xl font-bold text-slate-950">Membangun pengalaman digital yang siap tumbuh</h1>
      <div className="mt-10 grid gap-px overflow-hidden border border-slate-200 bg-slate-200 md:grid-cols-3">
        {services.map(([title, description]) => (
          <section key={title} className="bg-white p-7">
            <h2 className="text-xl font-bold text-slate-950">{title}</h2>
            <p className="mt-3 leading-7 text-slate-600">{description}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
