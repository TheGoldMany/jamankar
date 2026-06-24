import Link from "next/link";
import type { Car } from "@/lib/types";
import { formatMileage, formatPrice } from "@/lib/format";
import { CarImage } from "./CarImage";

export function CarCard({ car, isNew }: { car: Car; isNew?: boolean }) {
  return (
    <Link
      href={`/autok/${car.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-800 shadow-card transition-all hover:-translate-y-1 hover:border-gold/40"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <CarImage
          src={car.images[0]}
          alt={`${car.brand} ${car.model}`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {isNew && (
          <span className="absolute left-3 top-3 rounded-full bg-gold px-2.5 py-1 text-xs font-bold text-ink-950">
            Új hirdetés
          </span>
        )}
        <span className="absolute bottom-3 right-3 rounded-lg bg-ink-950/85 px-3 py-1.5 text-sm font-bold text-gold backdrop-blur">
          {formatPrice(car.price)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-lg font-bold text-white">
          {car.brand} {car.model}
        </h3>
        {car.variant && (
          <p className="text-sm text-slate-400">{car.variant}</p>
        )}

        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          <span className="chip">{car.year}</span>
          <span className="chip">{formatMileage(car.mileage)}</span>
          <span className="chip">{car.fuel}</span>
          <span className="chip">{car.transmission}</span>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-sm font-semibold text-gold">
          Részletek
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
