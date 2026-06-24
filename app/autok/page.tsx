"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useCars } from "@/lib/store";
import { CarCard } from "@/components/CarCard";
import { FUEL_TYPES } from "@/lib/types";
import { formatPrice } from "@/lib/format";

type SortKey = "newest" | "price-asc" | "price-desc" | "year-desc" | "km-asc";

export default function InventoryPage() {
  const { cars, loading, isUserCar } = useCars();
  const [brand, setBrand] = useState("");
  const [fuel, setFuel] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState<SortKey>("newest");

  const brands = useMemo(
    () => Array.from(new Set(cars.map((c) => c.brand))).sort(),
    [cars]
  );

  const filtered = useMemo(() => {
    let list = cars.filter((c) => {
      if (brand && c.brand !== brand) return false;
      if (fuel && c.fuel !== fuel) return false;
      if (maxPrice && c.price > Number(maxPrice)) return false;
      return true;
    });

    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "year-desc":
        list = [...list].sort((a, b) => b.year - a.year);
        break;
      case "km-asc":
        list = [...list].sort((a, b) => a.mileage - b.mileage);
        break;
      default:
        list = [...list].sort((a, b) => b.createdAt - a.createdAt);
    }
    return list;
  }, [cars, brand, fuel, maxPrice, sort]);

  const reset = () => {
    setBrand("");
    setFuel("");
    setMaxPrice("");
    setSort("newest");
  };

  return (
    <div className="container-page py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white sm:text-4xl">
            Teljes kínálatunk
          </h1>
          <p className="mt-2 text-slate-400">
            {loading
              ? "Autók betöltése…"
              : `${filtered.length} autó az aktuális kínálatban`}
          </p>
        </div>
        <Link href="/feltoltes" className="btn-gold">
          + Autó feltöltése
        </Link>
      </div>

      {/* Filters */}
      <div className="mt-8 grid gap-4 rounded-2xl border border-white/10 bg-ink-800 p-5 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label className="label">Márka</label>
          <select className="input" value={brand} onChange={(e) => setBrand(e.target.value)}>
            <option value="">Összes márka</option>
            {brands.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Üzemanyag</label>
          <select className="input" value={fuel} onChange={(e) => setFuel(e.target.value)}>
            <option value="">Mindegy</option>
            {FUEL_TYPES.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Max. ár</label>
          <select className="input" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}>
            <option value="">Nincs limit</option>
            {[3000000, 5000000, 7000000, 9000000, 12000000].map((p) => (
              <option key={p} value={p}>{formatPrice(p)}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Rendezés</label>
          <select className="input" value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
            <option value="newest">Legújabb elöl</option>
            <option value="price-asc">Ár szerint növekvő</option>
            <option value="price-desc">Ár szerint csökkenő</option>
            <option value="year-desc">Évjárat (legújabb)</option>
            <option value="km-asc">Km szerint (legkevesebb)</option>
          </select>
        </div>
        <div className="flex items-end">
          <button onClick={reset} className="btn-ghost w-full">
            Szűrők törlése
          </button>
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="aspect-[4/3] animate-pulse rounded-2xl bg-ink-800" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-16 rounded-2xl border border-dashed border-white/15 py-20 text-center">
          <p className="text-lg font-semibold text-white">Nincs a szűrőnek megfelelő autó</p>
          <p className="mt-2 text-slate-400">Próbáld meg módosítani a feltételeket.</p>
          <button onClick={reset} className="btn-ghost mt-6">Szűrők törlése</button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((car) => (
            <CarCard key={car.id} car={car} isNew={isUserCar(car.id)} />
          ))}
        </div>
      )}
    </div>
  );
}
