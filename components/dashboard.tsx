"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, useSyncExternalStore } from "react";
import { ResortMap } from "@/components/resort-map";
import { WeatherBadge } from "@/components/weather-badge";
import {
  getBrowserFavoritesSnapshot,
  getServerFavoritesSnapshot,
  notifyFavoritesChanged,
  subscribeToFavorites,
  writeFavorites,
} from "@/lib/favorites";
import {
  distanceMiles,
  filterResorts,
  formatDistance,
  type LocationPoint,
} from "@/lib/resort-utils";
import type { Resort } from "@/lib/types";

type GeoState = "idle" | "loading" | "ready" | "denied" | "unavailable";

export function Dashboard({ resorts }: { resorts: Resort[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [states, setStates] = useState<string[]>([]);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const favorites = useSyncExternalStore(
    subscribeToFavorites,
    getBrowserFavoritesSnapshot,
    getServerFavoritesSnapshot,
  );
  const [location, setLocation] = useState<LocationPoint | null>(null);
  const [geoState, setGeoState] = useState<GeoState>("idle");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const visibleResorts = useMemo(() => {
    const filtered = filterResorts(
      resorts,
      query,
      states,
      favorites,
      favoritesOnly,
    );
    return filtered.sort((a, b) =>
      location
        ? distanceMiles(location, a) - distanceMiles(location, b)
        : a.name.localeCompare(b.name),
    );
  }, [favorites, favoritesOnly, location, query, resorts, states]);

  const selected =
    visibleResorts.find((resort) => resort.id === selectedId) ??
    visibleResorts[0] ??
    null;

  function toggleState(state: string) {
    setStates((current) =>
      current.includes(state)
        ? current.filter((item) => item !== state)
        : [...current, state],
    );
  }

  function toggleFavorite(id: string) {
    const next = favorites.includes(id)
      ? favorites.filter((item) => item !== id)
      : [...favorites, id];
    writeFavorites(window.localStorage, next);
    notifyFavoritesChanged();
  }

  function openResort(id: string) {
    const resort = resorts.find((entry) => entry.id === id);
    if (!resort) return;
    setSelectedId(id);
    router.push(`/resorts/${resort.slug}`, { scroll: false });
  }

  function useLocation() {
    if (!navigator.geolocation) {
      setGeoState("unavailable");
      return;
    }
    setGeoState("loading");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocation({ latitude: coords.latitude, longitude: coords.longitude });
        setGeoState("ready");
      },
      () => setGeoState("denied"),
      { enableHighAccuracy: false, maximumAge: 15 * 60 * 1000, timeout: 8_000 },
    );
  }

  const locationCopy: Record<GeoState, string> = {
    idle: "Use my location",
    loading: "Finding you…",
    ready: "Sorted by distance",
    denied: "Location unavailable",
    unavailable: "Location unsupported",
  };

  return (
    <main className="min-h-screen bg-[#f4f8f8] text-slate-950">
      <header className="border-b border-slate-200/80 bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-3"
            aria-label="SlopeScope home"
          >
            <span
              className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-950 text-lg text-white shadow-lg shadow-slate-300"
              aria-hidden="true"
            >
              ⌁
            </span>
            <span>
              <strong className="block text-lg font-black tracking-tight">
                SlopeScope
              </strong>
              <span className="block text-[10px] font-bold uppercase tracking-[.16em] text-sky-700">
                Mountain intelligence
              </span>
            </span>
          </Link>
          <span className="hidden rounded-full bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-800 sm:inline-flex">
            NY + NJ · curated sources
          </span>
        </div>
      </header>

      <section className="relative overflow-hidden bg-slate-950 px-4 pb-8 pt-10 text-white sm:px-6 sm:pb-10 sm:pt-14 lg:px-8">
        <div className="hero-glow" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1440px]">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-sky-300">
            Find your next mountain day
          </p>
          <div className="mt-3 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <h1 className="max-w-3xl text-4xl font-black leading-[.98] tracking-tight sm:text-6xl">
                See the slopes.
                <br />
                <span className="text-sky-300">Make the call.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
                A practical look at nearby mountain cameras, official
                conditions, and forecast context—without the tab-hopping.
              </p>
            </div>
            <button
              className="focus-ring inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-slate-950/30 transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70"
              onClick={useLocation}
              disabled={geoState === "loading"}
            >
              <span aria-hidden="true">⌖</span> {locationCopy[geoState]}
            </button>
          </div>
          {(geoState === "denied" || geoState === "unavailable") && (
            <p className="mt-4 text-sm text-sky-200">
              No problem—browse the regional map or search a mountain below.
              Your location is never saved.
            </p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="grid gap-5 lg:grid-cols-[minmax(19rem,.72fr)_minmax(29rem,1.28fr)]">
          <aside className="order-2 min-w-0 lg:order-1">
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="eyebrow">Browse mountains</p>
                  <h2 className="section-title">
                    {visibleResorts.length} on your radar
                  </h2>
                </div>
                <button
                  className={`focus-ring grid h-10 w-10 place-items-center rounded-full border text-lg transition ${favoritesOnly ? "border-rose-200 bg-rose-50 text-rose-600" : "border-slate-200 text-slate-500 hover:bg-slate-50"}`}
                  onClick={() => setFavoritesOnly((current) => !current)}
                  aria-pressed={favoritesOnly}
                  aria-label="Show favorite resorts only"
                >
                  ♥
                </button>
              </div>
              <label className="relative mt-5 block">
                <span className="sr-only">Search mountains</span>
                <span
                  className="pointer-events-none absolute left-4 top-3.5 text-slate-400"
                  aria-hidden="true"
                >
                  ⌕
                </span>
                <input
                  className="focus-ring w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm font-medium text-slate-950 placeholder:text-slate-400"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search a mountain or region"
                />
              </label>
              <div
                className="mt-3 flex flex-wrap gap-2"
                aria-label="Filter by state"
              >
                {["NY", "NJ"].map((state) => (
                  <button
                    key={state}
                    className={`focus-ring rounded-full px-3 py-1.5 text-xs font-bold transition ${states.includes(state) ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
                    onClick={() => toggleState(state)}
                    aria-pressed={states.includes(state)}
                  >
                    {state === "NY" ? "New York" : "New Jersey"}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {visibleResorts.map((resort) => {
                const isFavorite = favorites.includes(resort.id);
                const distance = location
                  ? distanceMiles(location, resort)
                  : null;
                return (
                  <article
                    key={resort.id}
                    className={`group relative overflow-hidden rounded-2xl border bg-white p-4 shadow-sm transition ${selected?.id === resort.id ? "border-sky-300 ring-2 ring-sky-100" : "border-slate-200 hover:border-slate-300 hover:shadow-md"}`}
                    onMouseEnter={() => setSelectedId(resort.id)}
                  >
                    <div className="absolute inset-y-0 left-0 w-1 bg-sky-500 opacity-0 transition group-hover:opacity-100" />
                    <div className="flex items-start gap-3">
                      <button
                        className={`focus-ring mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full text-base transition ${isFavorite ? "bg-rose-50 text-rose-600" : "bg-slate-100 text-slate-400 hover:text-rose-500"}`}
                        onClick={() => toggleFavorite(resort.id)}
                        aria-label={`${isFavorite ? "Remove" : "Add"} ${resort.name} ${isFavorite ? "from" : "to"} favorites`}
                      >
                        ♥
                      </button>
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/resorts/${resort.slug}`}
                          scroll={false}
                          onNavigate={() => setSelectedId(resort.id)}
                          className="focus-ring block rounded-md pr-1"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="font-black tracking-tight text-slate-950">
                              {resort.name}
                            </h3>
                            <span className="shrink-0 text-xs font-bold text-slate-500">
                              {distance
                                ? formatDistance(distance)
                                : resort.region}
                            </span>
                          </div>
                          <p className="mt-1 line-clamp-1 text-sm text-slate-500">
                            {resort.tagline}
                          </p>
                          <div className="mt-3 flex flex-wrap items-center gap-2">
                            <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800">
                              {resort.cameras.length} official cam
                              {resort.cameras.length === 1 ? "" : "s"}
                            </span>
                            <WeatherBadge resort={resort} compact />
                          </div>
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
              {visibleResorts.length === 0 && (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
                  <p className="font-bold text-slate-800">
                    No mountains match that filter.
                  </p>
                  <button
                    className="mt-3 text-sm font-bold text-sky-700"
                    onClick={() => {
                      setQuery("");
                      setStates([]);
                      setFavoritesOnly(false);
                    }}
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          </aside>

          <section className="order-1 min-h-[420px] overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm lg:order-2 lg:min-h-[calc(100vh-14rem)]">
            <ResortMap
              resorts={visibleResorts}
              selectedId={selected?.id ?? null}
              onSelect={openResort}
            />
            {selected && (
              <div className="border-t border-slate-200 bg-white p-4 sm:flex sm:items-center sm:justify-between sm:gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[.14em] text-sky-700">
                    Selected mountain
                  </p>
                  <h2 className="mt-1 text-xl font-black tracking-tight">
                    {selected.name}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {selected.region}, {selected.state} · Official sources are
                    linked below
                  </p>
                </div>
                <Link
                  className="focus-ring mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-slate-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-slate-800 sm:mt-0"
                  href={`/resorts/${selected.slug}`}
                  scroll={false}
                >
                  View cameras{" "}
                  <span className="ml-2" aria-hidden="true">
                    →
                  </span>
                </Link>
              </div>
            )}
          </section>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-4 py-7 text-sm text-slate-500 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-2 sm:flex-row">
          <p>
            © {new Date().getFullYear()} SlopeScope. Built for better mountain
            decisions.
          </p>
          <p>
            Camera and operations information belong to their respective
            resorts.
          </p>
        </div>
      </footer>
    </main>
  );
}
