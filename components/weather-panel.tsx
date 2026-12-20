"use client";

import { useEffect, useState } from "react";
import type { Resort, WeatherSummary } from "@/lib/types";

export function WeatherPanel({ resort }: { resort: Resort }) {
  const [weather, setWeather] = useState<WeatherSummary | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/weather?lat=${resort.latitude}&lon=${resort.longitude}`, {
      signal: controller.signal,
    })
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data: WeatherSummary) => setWeather(data))
      .catch((exception: unknown) => {
        if (
          !(
            exception instanceof DOMException && exception.name === "AbortError"
          )
        )
          setError(true);
      });
    return () => controller.abort();
  }, [resort.latitude, resort.longitude]);

  return (
    <section className="rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100">
      <p className="eyebrow text-sky-700">Local forecast</p>
      {error ? (
        <>
          <h2 className="mt-2 text-lg font-black text-slate-950">
            Forecast unavailable
          </h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            The weather provider could not be reached. Try again shortly.
          </p>
        </>
      ) : !weather ? (
        <>
          <div className="mt-3 h-9 w-36 animate-pulse rounded-lg bg-sky-100" />
          <div className="mt-3 h-4 w-4/5 animate-pulse rounded bg-sky-100" />
        </>
      ) : (
        <>
          <div className="mt-2 flex items-end gap-3">
            <span className="text-4xl font-black tracking-tight text-slate-950">
              {weather.temperature ?? "—"}
              {weather.temperature !== null && `°${weather.temperatureUnit}`}
            </span>
            <span className="mb-1 text-sm font-semibold text-slate-600">
              {weather.summary}
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-600">
            Wind: {weather.wind ?? "Unavailable"}
            {weather.alertCount > 0 && (
              <span className="ml-2 font-bold text-amber-700">
                ⚠ {weather.alertCount} active alert
                {weather.alertCount === 1 ? "" : "s"}
              </span>
            )}
          </p>
          <a
            className="mt-4 inline-flex text-sm font-bold text-sky-700 hover:text-sky-900"
            href={weather.sourceUrl}
            target="_blank"
            rel="noreferrer"
          >
            Source: National Weather Service{" "}
            <span className="ml-1" aria-hidden="true">
              ↗
            </span>
          </a>
        </>
      )}
      {resort.weatherUrl && (
        <a
          className="mt-4 block text-sm font-bold text-sky-700 hover:text-sky-900"
          href={resort.weatherUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          View full forecast on Weather.com{" "}
          <span className="ml-1" aria-hidden="true">
            ↗
          </span>
          {resort.weatherLocation && (
            <span className="mt-1 block text-xs font-normal text-slate-500">
              {resort.weatherLocation}
            </span>
          )}
        </a>
      )}
    </section>
  );
}
