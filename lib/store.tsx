"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Car } from "./types";
import { SEED_CARS } from "./seed";

const STORAGE_KEY = "jaman-car:user-cars:v1";

interface CarsContextValue {
  cars: Car[];
  loading: boolean;
  getCar: (id: string) => Car | undefined;
  addCar: (car: Omit<Car, "id" | "createdAt">) => Car;
  removeCar: (id: string) => void;
  isUserCar: (id: string) => boolean;
}

const CarsContext = createContext<CarsContextValue | null>(null);

function loadUserCars(): Car[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Car[]) : [];
  } catch {
    return [];
  }
}

export function CarsProvider({ children }: { children: React.ReactNode }) {
  const [userCars, setUserCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUserCars(loadUserCars());
    setLoading(false);
  }, []);

  const persist = (next: Car[]) => {
    setUserCars(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // storage full or unavailable — ignore for demo
    }
  };

  const addCar: CarsContextValue["addCar"] = (data) => {
    const car: Car = {
      ...data,
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: Date.now(),
    };
    persist([car, ...userCars]);
    return car;
  };

  const removeCar = (id: string) => {
    persist(userCars.filter((c) => c.id !== id));
  };

  const cars = useMemo(() => {
    // user-added cars first, then seed inventory, newest first within each
    const merged = [...userCars, ...SEED_CARS];
    return merged.sort((a, b) => b.createdAt - a.createdAt);
  }, [userCars]);

  const value: CarsContextValue = {
    cars,
    loading,
    getCar: (id) => cars.find((c) => c.id === id),
    addCar,
    removeCar,
    isUserCar: (id) => userCars.some((c) => c.id === id),
  };

  return <CarsContext.Provider value={value}>{children}</CarsContext.Provider>;
}

export function useCars() {
  const ctx = useContext(CarsContext);
  if (!ctx) throw new Error("useCars must be used within CarsProvider");
  return ctx;
}
