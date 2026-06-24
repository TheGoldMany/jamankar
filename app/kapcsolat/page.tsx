import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kapcsolat — Jaman-car Kft. | Kecskemét",
  description:
    "Vedd fel velünk a kapcsolatot: 06 20 927 2275, 6000 Kecskemét. Nyitvatartás és elérhetőségek.",
};

const INFO = [
  {
    title: "Telefon",
    value: "06 20 927 2275",
    href: "tel:+36209272275",
    icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11 11 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
  },
  {
    title: "Cím",
    value: "6000 Kecskemét",
    icon: "M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z",
  },
  {
    title: "Nyitvatartás",
    value: "H–P: 8:00–17:00 · Szo: 8:00–12:00",
    icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  },
];

export default function ContactPage() {
  return (
    <div className="container-page py-12">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-3xl font-bold text-white sm:text-4xl">Kapcsolat</h1>
        <p className="mt-3 text-slate-400">
          Kérdésed van egy autóval kapcsolatban, vagy szeretnél személyesen
          megnézni egy járművet? Keress minket bizalommal!
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-3">
        {INFO.map((i) => (
          <div key={i.title} className="rounded-2xl border border-white/10 bg-ink-800 p-6 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gold/15 text-gold">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d={i.icon} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h2 className="mt-4 text-sm font-semibold uppercase tracking-wider text-slate-400">
              {i.title}
            </h2>
            {i.href ? (
              <a href={i.href} className="mt-1 block font-semibold text-white hover:text-gold">
                {i.value}
              </a>
            ) : (
              <p className="mt-1 font-semibold text-white">{i.value}</p>
            )}
          </div>
        ))}
      </div>

      <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl border border-white/10">
        <iframe
          title="Jaman-car Kft. térkép"
          src="https://www.google.com/maps?q=Jaman-car+Kft+Kecskem%C3%A9t&output=embed"
          className="h-80 w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <div className="mx-auto mt-10 max-w-4xl rounded-3xl border border-gold/20 bg-gradient-to-br from-ink-800 to-ink-900 p-8 text-center">
        <h2 className="text-2xl font-bold text-white">Eladnád az autód nálunk?</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-300">
          Töltsd fel az autód adatait, vagy hívj minket és segítünk az
          értékesítésben, beszámításban.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Link href="/feltoltes" className="btn-gold">Autó feltöltése</Link>
          <a href="tel:+36209272275" className="btn-ghost">06 20 927 2275</a>
        </div>
      </div>
    </div>
  );
}
