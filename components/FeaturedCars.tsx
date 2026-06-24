"use client";

import Link from "next/link";
import { useCars } from "@/lib/store";
import { CarCard } from "./CarCard";

export function FeaturedCars() {
  const { cars, loading } = useCars();
  const featured = cars.slice(0, 3);

  return (
    <section className="container-page py-16 sm:py-20">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-gold">
            Friss kínálat
          </p>
          <h2 className="mt-1 text-3xl font-bold text-white">
            Kiemelt autóink
          </h2>
        </div>
        <Link href="/autok" className="btn-ghost">
          Teljes kínálat
        </Link>
      </div>

      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="aspect-[4/3] animate-pulse rounded-2xl bg-ink-800"
            />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((car, i) => (
            <CarCard key={car.id} car={car} isNew={i === 0} />
          ))}
        </div>
      )}
    </section>
  );
}
