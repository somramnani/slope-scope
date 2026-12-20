"use client";

import { useEffect, useState } from "react";
import type { Resort, WeatherSummary } from "@/lib/types";

export function WeatherBadge({
  resort,
  compact = false,
}: {
  resort: Resort;
  compact?: boolean;
}) {
  const [weather, setWeather] = useState<WeatherSummary | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/weather?lat=${resort.latitude}&lon=${resort.longitude}`, {
      signal: controller.signal,
    })
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data: WeatherSummary) => setWeather(data))
      .catch((error: unknown) => {
        if (!(error instanceof DOMException && error.name === "AbortError"))
          setFailed(true);
      });
    return () => controller.abort();
  }, [resort.latitude, resort.longitude]);

  if (failed)
    return (
      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-500">
        Forecast unavailable
      </span>
    );
  if (!weather)
    return (
      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-400">
        Loading forecast…
      </span>
    );
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${weather.alertCount ? "bg-amber-50 text-amber-800" : "bg-sky-50 text-sky-800"}`}
      title={weather.summary}
    >
      {weather.alertCount ? "⚠" : "☼"}{" "}
      {weather.temperature !== null
        ? `${weather.temperature}°${weather.temperatureUnit}`
        : weather.summary}
      {!compact && ` · ${weather.summary}`}
    </span>
  );
}
