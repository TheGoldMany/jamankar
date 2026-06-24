"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCars } from "@/lib/store";
import { FUEL_TYPES, TRANSMISSIONS, type FuelType, type Transmission } from "@/lib/types";

interface FormState {
  brand: string;
  model: string;
  variant: string;
  year: string;
  price: string;
  mileage: string;
  fuel: FuelType;
  transmission: Transmission;
  power: string;
  engineSize: string;
  color: string;
  bodyType: string;
  description: string;
  features: string;
}

const EMPTY: FormState = {
  brand: "",
  model: "",
  variant: "",
  year: "",
  price: "",
  mileage: "",
  fuel: "Benzin",
  transmission: "Manuális",
  power: "",
  engineSize: "",
  color: "",
  bodyType: "",
  description: "",
  features: "",
};

// Read a File into a compressed data URL so it fits in localStorage.
function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 1200;
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve(reader.result as string);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.7));
      };
      img.onerror = reject;
      img.src = reader.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function UploadPage() {
  const router = useRouter();
  const { addCar } = useCars();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [images, setImages] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (k: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []).slice(0, 8);
    if (files.length === 0) return;
    setBusy(true);
    try {
      const urls = await Promise.all(files.map(fileToDataUrl));
      setImages((prev) => [...prev, ...urls].slice(0, 8));
    } finally {
      setBusy(false);
    }
  };

  const removeImage = (i: number) =>
    setImages((prev) => prev.filter((_, idx) => idx !== i));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.brand.trim() || !form.model.trim()) {
      setError("A márka és a modell megadása kötelező.");
      return;
    }
    const year = Number(form.year);
    const price = Number(form.price);
    const mileage = Number(form.mileage);
    if (!year || year < 1950 || year > new Date().getFullYear() + 1) {
      setError("Adj meg egy érvényes évjáratot.");
      return;
    }
    if (!price || price <= 0) {
      setError("Adj meg egy érvényes vételárat (Ft).");
      return;
    }
    if (mileage < 0 || form.mileage === "") {
      setError("Adj meg egy érvényes futásteljesítményt (km).");
      return;
    }

    const car = addCar({
      brand: form.brand.trim(),
      model: form.model.trim(),
      variant: form.variant.trim() || undefined,
      year,
      price,
      mileage,
      fuel: form.fuel,
      transmission: form.transmission,
      power: Number(form.power) || 0,
      engineSize: form.engineSize ? Number(form.engineSize) : undefined,
      color: form.color.trim() || undefined,
      bodyType: form.bodyType.trim() || undefined,
      description:
        form.description.trim() ||
        `${form.brand} ${form.model} eladó. További információért hívjon minket bizalommal!`,
      features: form.features
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      images,
    });

    router.push(`/autok/${car.id}`);
  };

  return (
    <div className="container-page py-12">
      <div className="mx-auto max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold">
          Adminisztrációs felület
        </span>
        <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
          Új autó feltöltése
        </h1>
        <p className="mt-2 text-slate-400">
          Kereskedői felület — töltsd fel az eladásra kínált autó adatait és
          fotóit. A jármű azonnal megjelenik a kínálatban.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-8">
          {/* Photos */}
          <fieldset className="rounded-2xl border border-white/10 bg-ink-800 p-5">
            <legend className="px-2 text-sm font-semibold text-gold">Fotók</legend>
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-white/15 py-10 text-center transition-colors hover:border-gold/50">
              <svg viewBox="0 0 24 24" className="h-8 w-8 text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="mt-2 text-sm font-medium text-slate-200">
                {busy ? "Feldolgozás…" : "Kattints a képek kiválasztásához"}
              </span>
              <span className="mt-1 text-xs text-slate-500">JPG / PNG — max. 8 kép</span>
              <input type="file" accept="image/*" multiple className="hidden" onChange={onFiles} />
            </label>

            {images.length > 0 && (
              <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
                {images.map((src, i) => (
                  <div key={i} className="group relative overflow-hidden rounded-lg">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt="" className="aspect-square w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-ink-950/80 text-white opacity-0 transition-opacity group-hover:opacity-100"
                      aria-label="Kép törlése"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </fieldset>

          {/* Basics */}
          <fieldset className="rounded-2xl border border-white/10 bg-ink-800 p-5">
            <legend className="px-2 text-sm font-semibold text-gold">Alapadatok</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label">Márka *</label>
                <input className="input" value={form.brand} onChange={set("brand")} placeholder="pl. Volkswagen" />
              </div>
              <div>
                <label className="label">Modell *</label>
                <input className="input" value={form.model} onChange={set("model")} placeholder="pl. Passat" />
              </div>
              <div className="sm:col-span-2">
                <label className="label">Kivitel / felszereltség</label>
                <input className="input" value={form.variant} onChange={set("variant")} placeholder="pl. 2.0 TDI Highline DSG" />
              </div>
              <div>
                <label className="label">Évjárat *</label>
                <input className="input" type="number" value={form.year} onChange={set("year")} placeholder="2019" />
              </div>
              <div>
                <label className="label">Vételár (Ft) *</label>
                <input className="input" type="number" value={form.price} onChange={set("price")} placeholder="7990000" />
              </div>
            </div>
          </fieldset>

          {/* Technical */}
          <fieldset className="rounded-2xl border border-white/10 bg-ink-800 p-5">
            <legend className="px-2 text-sm font-semibold text-gold">Műszaki adatok</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label">Futásteljesítmény (km) *</label>
                <input className="input" type="number" value={form.mileage} onChange={set("mileage")} placeholder="128000" />
              </div>
              <div>
                <label className="label">Teljesítmény (LE)</label>
                <input className="input" type="number" value={form.power} onChange={set("power")} placeholder="190" />
              </div>
              <div>
                <label className="label">Üzemanyag</label>
                <select className="input" value={form.fuel} onChange={set("fuel")}>
                  {FUEL_TYPES.map((f) => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Váltó</label>
                <select className="input" value={form.transmission} onChange={set("transmission")}>
                  {TRANSMISSIONS.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Hengerűrtartalom (cm³)</label>
                <input className="input" type="number" value={form.engineSize} onChange={set("engineSize")} placeholder="1968" />
              </div>
              <div>
                <label className="label">Karosszéria</label>
                <input className="input" value={form.bodyType} onChange={set("bodyType")} placeholder="pl. Kombi" />
              </div>
              <div>
                <label className="label">Szín</label>
                <input className="input" value={form.color} onChange={set("color")} placeholder="pl. Ezüst metál" />
              </div>
            </div>
          </fieldset>

          {/* Description */}
          <fieldset className="rounded-2xl border border-white/10 bg-ink-800 p-5">
            <legend className="px-2 text-sm font-semibold text-gold">Leírás és felszereltség</legend>
            <div className="space-y-4">
              <div>
                <label className="label">Leírás</label>
                <textarea
                  className="input min-h-[120px] resize-y"
                  value={form.description}
                  onChange={set("description")}
                  placeholder="Az autó állapota, szervizmúltja, extrák…"
                />
              </div>
              <div>
                <label className="label">Felszereltség (vesszővel elválasztva)</label>
                <input
                  className="input"
                  value={form.features}
                  onChange={set("features")}
                  placeholder="Navigáció, Tolatókamera, LED fényszóró"
                />
              </div>
            </div>
          </fieldset>

          {error && (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </p>
          )}

          <div className="flex flex-wrap gap-4">
            <button type="submit" disabled={busy} className="btn-gold disabled:opacity-60">
              Hirdetés közzététele
            </button>
            <button type="button" onClick={() => { setForm(EMPTY); setImages([]); setError(""); }} className="btn-ghost">
              Mezők törlése
            </button>
          </div>
          <p className="text-xs text-slate-500">
            Megjegyzés: ez egy demó oldal — a feltöltött hirdetések csak ebben a
            böngészőben tárolódnak (localStorage), szerverre nem kerülnek.
          </p>
        </form>
      </div>
    </div>
  );
}
