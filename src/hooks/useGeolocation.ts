"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type GeoStatus =
  | "idle"
  | "locating"
  | "granted"
  | "denied"
  | "unsupported"
  | "error";

export interface GeoPosition {
  latitude: number;
  longitude: number;
  accuracy?: number;
}

const STORAGE_KEY = "bw:geo";
const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24h

interface CachedGeo extends GeoPosition {
  timestamp: number;
}

function loadCached(): GeoPosition | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const cached = JSON.parse(raw) as CachedGeo;
    if (Date.now() - cached.timestamp > CACHE_TTL_MS) {
      window.localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return {
      latitude: cached.latitude,
      longitude: cached.longitude,
      accuracy: cached.accuracy,
    };
  } catch {
    return null;
  }
}

function saveCached(position: GeoPosition) {
  try {
    const payload: CachedGeo = { ...position, timestamp: Date.now() };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Storage unavailable (private mode) — location still works for the session.
  }
}

/**
 * Browser geolocation with 24h localStorage caching.
 * Cache is read after mount so SSR and the first client render match.
 */
export function useGeolocation() {
  const [position, setPosition] = useState<GeoPosition | null>(null);
  const [status, setStatus] = useState<GeoStatus>("idle");
  const requestVersion = useRef(0);

  useEffect(() => {
    // Defer past first paint so SSR and the initial client render both see null
    // (avoids hydration mismatch) without calling setState synchronously in the effect.
    const versionAtMount = requestVersion.current;
    const timer = window.setTimeout(() => {
      // A user request made before this timer fires is always newer than disk cache.
      if (requestVersion.current !== versionAtMount) return;
      const cached = loadCached();
      if (cached) {
        setPosition(cached);
        // A cache may hydrate while a fresh user-initiated GPS request is
        // already in flight. Never let that older value mark the request done.
        setStatus((current) => current === "idle" ? "granted" : current);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const requestLocation = useCallback(() => {
    if (typeof window === "undefined") {
      setStatus("unsupported");
      return;
    }
    const requestId = ++requestVersion.current;
    setPosition(null);
    setStatus("locating");
    try {
      // Don't let a saved fix appear current after the user asked for a new one.
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage may be unavailable; the fresh device request still proceeds.
    }
    if (!("geolocation" in navigator)) {
      setStatus("unsupported");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        if (requestVersion.current !== requestId) return;
        const next: GeoPosition = {
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
        };
        setPosition(next);
        setStatus("granted");
        saveCached(next);
      },
      (err) => {
        if (requestVersion.current !== requestId) return;
        setStatus(err.code === err.PERMISSION_DENIED ? "denied" : "error");
      },
      // This is called from an explicit location action (or the home location
      // initializer), so prefer a fresh device reading over an old OS cache.
      { enableHighAccuracy: true, timeout: 15_000, maximumAge: 0 },
    );
  }, []);

  const clearLocation = useCallback(() => {
    requestVersion.current += 1;
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setPosition(null);
    setStatus("idle");
  }, []);

  return { position, status, requestLocation, clearLocation };
}
