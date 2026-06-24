import Link from "next/link";
import { FeaturedCars } from "@/components/FeaturedCars";

const STATS = [
  { value: "15+", label: "év tapasztalat" },
  { value: "4,5★", label: "Google értékelés" },
  { value: "100%", label: "ellenőrzött autó" },
  { value: "1-3 nap", label: "ügyintézés" },
];

const BENEFITS = [
  {
    title: "Ellenőrzött állapot",
    text: "Minden autónk műszaki és eredetiségvizsgálaton esik át, a kilométeróra-állást leellenőrizzük.",
    icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "Átlátható árazás",
    text: "Korrekt, piaci árak rejtett költségek nélkül. Amit látsz, azt fizeted — alku nélkül is fair.",
    icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8V6m0 12v-2",
  },
  {
    title: "Garancia és hitel",
    text: "Garanciális konstrukciók, helyben intézhető hitel és biztosítás, beszámítás meglévő autóra.",
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  },
  {
    title: "Beszámítás azonnal",
    text: "Hozd el a régi autód — helyben felmérjük, és azonnali ajánlatot adunk a beszámításra.",
    icon: "M16 15v-1a4 4 0 00-4-4H8m0 0l3 3m-3-3l3-3m9 14V5a2 2 0 00-2-2H6a2 2 0 00-2 2v16l4-2 4 2 4-2 4 2z",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/90 to-ink-950/40" />
        <div className="container-page relative flex min-h-[78vh] flex-col justify-center py-20">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold">
              Kecskemét · Használtautó kereskedés
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Megbízható autó,<br />
              <span className="text-gold">tiszta lelkiismerettel.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-300">
              A Jaman-car Kft. ellenőrzött, szervizkönyves használt autókat
              kínál korrekt áron. Nálunk az autóvásárlás nem kockázat, hanem
              jó döntés.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/autok" className="btn-gold">
                Kínálat megtekintése
              </Link>
              <Link href="/kapcsolat" className="btn-ghost">
                Kapcsolat
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-white/10 bg-ink-900">
        <div className="container-page grid grid-cols-2 gap-6 py-10 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-extrabold text-gold">{s.value}</div>
              <div className="mt-1 text-sm text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured cars */}
      <FeaturedCars />

      {/* Benefits */}
      <section className="border-t border-white/10 bg-ink-900">
        <div className="container-page py-16 sm:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-gold">
              Miért minket válassz?
            </p>
            <h2 className="mt-1 text-3xl font-bold text-white">
              Bizalom, amire építhetsz
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((b) => (
              <div
                key={b.title}
                className="rounded-2xl border border-white/10 bg-ink-800 p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 text-gold">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d={b.icon} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3 className="mt-4 text-lg font-bold text-white">{b.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-page py-16 sm:py-20">
        <div className="overflow-hidden rounded-3xl border border-gold/20 bg-gradient-to-br from-ink-800 to-ink-900 p-8 sm:p-12">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Eladnád vagy beszámítanád az autódat?
              </h2>
              <p className="mt-3 text-slate-300">
                Hívj minket bizalommal — helyben felmérjük az autód, és korrekt
                ajánlatot adunk készpénzes felvásárlásra vagy beszámításra.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a href="tel:+36209272275" className="btn-gold">
                📞 06 20 927 2275
              </a>
              <Link href="/kapcsolat" className="btn-ghost">
                Kapcsolat
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
