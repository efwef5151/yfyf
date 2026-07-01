import { useEffect, useState, useCallback } from "react";

function isBrowser() { return typeof window !== "undefined"; }

export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    if (!isBrowser()) return;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw != null) setValue(JSON.parse(raw) as T);
    } catch {}
  }, [key]);
  const update = useCallback((v: T | ((prev: T) => T)) => {
    setValue((prev) => {
      const next = typeof v === "function" ? (v as (p: T) => T)(prev) : v;
      if (isBrowser()) {
        try { window.localStorage.setItem(key, JSON.stringify(next)); } catch {}
      }
      return next;
    });
  }, [key]);
  return [value, update] as const;
}

export function useSavedJobs() {
  const [saved, setSaved] = useLocalStorage<string[]>("luxora:saved", []);
  const toggle = (id: string) =>
    setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  return { saved, toggle, isSaved: (id: string) => saved.includes(id) };
}

export function useApplications() {
  const [apps, setApps] = useLocalStorage<{ id: string; date: string; status: string }[]>("luxora:apps", []);
  const apply = (id: string) =>
    setApps((a) => a.some((x) => x.id === id) ? a : [...a, { id, date: new Date().toISOString(), status: "Applied" }]);
  return { apps, apply, hasApplied: (id: string) => apps.some((a) => a.id === id) };
}

export function useUser() {
  const [user, setUser] = useLocalStorage<{ name: string; email: string; role: "candidate" | "recruiter" } | null>("luxora:user", null);
  return { user, setUser, signOut: () => setUser(null) };
}
