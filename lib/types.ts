export type FuelType = "Benzin" | "Dízel" | "Hibrid" | "Elektromos" | "LPG";
export type Transmission = "Manuális" | "Automata";

export interface Car {
  id: string;
  brand: string;
  model: string;
  variant?: string;
  year: number;
  price: number; // HUF
  mileage: number; // km
  fuel: FuelType;
  transmission: Transmission;
  power: number; // LE (horsepower)
  engineSize?: number; // cm3
  color?: string;
  bodyType?: string;
  description: string;
  features: string[];
  images: string[]; // URLs or data URLs
  createdAt: number;
}

export const FUEL_TYPES: FuelType[] = [
  "Benzin",
  "Dízel",
  "Hibrid",
  "Elektromos",
  "LPG",
];

export const TRANSMISSIONS: Transmission[] = ["Manuális", "Automata"];
