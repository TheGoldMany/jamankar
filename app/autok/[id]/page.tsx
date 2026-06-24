"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useCars } from "@/lib/store";
import { CarImage } from "@/components/CarImage";
import { formatMileage, formatNumber, formatPrice } from "@/lib/format";

export default function CarDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = String(params.id);
  const { getCar, loading, isUserCar, removeCar } = useCars();
  const car = getCar(id);
  const [active, setActive] = useState(0);

  if (loading) {
    return (
      <div className="container-page py-20 text-center text-slate-400">
        Autó betöltése…
      </div>
    );
  }

  if (!car) {
    return (
      <div className="container-page py-24 text-center">
        <h1 className="text-2xl font-bold text-white">Az autó nem található</h1>
        <p className="mt-2 text-slate-400">
          Lehet, hogy már elkelt, vagy a hirdetést eltávolították.
        </p>
        <Link href="/autok" className="btn-gold mt-6">Vissza a kínálathoz</Link>
      </div>
    );
  }

  const specs: { label: string; value: string }[] = [
    { label: "Évjárat", value: String(car.year) },
    { label: "Futásteljesítmény", value: formatMileage(car.mileage) },
    { label: "Üzemanyag", value: car.fuel },
    { label: "Váltó", value: car.transmission },
    { label: "Teljesítmény", value: `${car.power} LE` },
    ...(car.engineSize ? [{ label: "Hengerűrtartalom", value: `${formatNumber(car.engineSize)} cm³` }] : []),
    ...(car.bodyType ? [{ label: "Karosszéria", value: car.bodyType }] : []),
    ...(car.color ? [{ label: "Szín", value: car.color }] : []),
  ];

  const handleDelete = () => {
    if (confirm("Biztosan eltávolítod ezt a hirdetést?")) {
      removeCar(car.id);
      router.push("/autok");
    }
  };

  return (
    <div className="container-page py-10">
      <Link href="/autok" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-gold">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 12H5M11 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Vissza a kínálathoz
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-5">
        {/* Gallery */}
        <div className="lg:col-span-3">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-800">
            <CarImage
              src={car.images[active]}
              alt={`${car.brand} ${car.model}`}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
          {car.images.length > 1 && (
            <div className="mt-3 flex gap-3">
              {car.images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`overflow-hidden rounded-lg border-2 ${
                    i === active ? "border-gold" : "border-transparent opacity-70"
                  }`}
                >
                  <CarImage src={src} alt="" className="h-16 w-24 object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Summary */}
        <div className="lg:col-span-2">
          <div className="flex flex-wrap items-center gap-2">
            {isUserCar(car.id) && (
              <span className="rounded-full bg-gold px-2.5 py-1 text-xs font-bold text-ink-950">
                Új hirdetés
              </span>
            )}
            <span className="chip">{car.bodyType ?? "Személygépkocsi"}</span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold text-white">
            {car.brand} {car.model}
          </h1>
          {car.variant && <p className="mt-1 text-slate-400">{car.variant}</p>}

          <div className="mt-5 text-4xl font-extrabold text-gold">
            {formatPrice(car.price)}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {specs.slice(0, 4).map((s) => (
              <div key={s.label} className="rounded-xl border border-white/10 bg-ink-800 p-3">
                <div className="text-xs text-slate-500">{s.label}</div>
                <div className="mt-0.5 font-semibold text-white">{s.value}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-3 rounded-2xl border border-gold/20 bg-ink-800 p-5">
            <p className="text-sm text-slate-300">Érdeklődj most telefonon:</p>
            <a href="tel:+36209272275" className="btn-gold w-full text-base">
              📞 06 20 927 2275
            </a>
            <p className="text-center text-xs text-slate-500">
              6000 Kecskemét · H–P: 8:00–17:00
            </p>
          </div>

          {isUserCar(car.id) && (
            <button onClick={handleDelete} className="mt-4 text-sm text-slate-500 hover:text-red-400">
              Hirdetés eltávolítása
            </button>
          )}
        </div>
      </div>

      {/* Details */}
      <div className="mt-12 grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <h2 className="text-xl font-bold text-white">Leírás</h2>
          <p className="mt-3 whitespace-pre-line leading-relaxed text-slate-300">
            {car.description}
          </p>

          {car.features.length > 0 && (
            <>
              <h2 className="mt-8 text-xl font-bold text-white">Felszereltség</h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {car.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-slate-300">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-gold" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-white/10 bg-ink-800 p-5">
            <h2 className="text-lg font-bold text-white">Műszaki adatok</h2>
            <dl className="mt-4 divide-y divide-white/10">
              {specs.map((s) => (
                <div key={s.label} className="flex justify-between py-2.5 text-sm">
                  <dt className="text-slate-400">{s.label}</dt>
                  <dd className="font-semibold text-white">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
