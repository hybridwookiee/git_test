"use client";

import { useCallback, useEffect, useState } from "react";
import { defaultLifeData } from "./demo-data";
import type { LifeData } from "@/types";

const STORAGE_KEY = "lifeflow-data";

export function loadLifeData(): LifeData {
  if (typeof window === "undefined") return defaultLifeData;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultLifeData;
    return { ...defaultLifeData, ...JSON.parse(raw) };
  } catch {
    return defaultLifeData;
  }
}

export function saveLifeData(data: LifeData): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function useLifeData() {
  const [data, setData] = useState<LifeData>(defaultLifeData);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setData(loadLifeData());
    setLoaded(true);
  }, []);

  const update = useCallback((updater: (prev: LifeData) => LifeData) => {
    setData((prev) => {
      const next = updater(prev);
      saveLifeData(next);
      return next;
    });
  }, []);

  return { data, update, loaded };
}
