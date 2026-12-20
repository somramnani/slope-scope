"use client";

import maplibregl from "maplibre-gl";
import { useEffect, useEffectEvent, useRef } from "react";
import type { Resort } from "@/lib/types";

interface ResortMapProps {
  resorts: Resort[];
  selectedId: string | null;
  onSelect(id: string): void;
}

export function ResortMap({ resorts, selectedId, onSelect }: ResortMapProps) {
  const mapElement = useRef<HTMLDivElement>(null);
  const markers = useRef(new Map<string, HTMLButtonElement>());
  const key = process.env.NEXT_PUBLIC_MAPTILER_KEY;

  const selectResort = useEffectEvent(onSelect);
  const updateSelectedMarker = useEffectEvent(() => {
    for (const [id, marker] of markers.current) {
      marker.classList.toggle("is-selected", id === selectedId);
    }
  });

  useEffect(() => {
    if (!key || !mapElement.current || resorts.length === 0) return;
    const mapMarkers = markers.current;
    const map = new maplibregl.Map({
      container: mapElement.current,
      style: `https://api.maptiler.com/maps/outdoor-v2/style.json?key=${key}`,
      center: [-74.2, 42.3],
      zoom: 6.2,
      attributionControl: false,
    });
    map.addControl(
      new maplibregl.NavigationControl({ showCompass: false }),
      "top-right",
    );
    map.on("load", () => {
      const bounds = new maplibregl.LngLatBounds();
      resorts.forEach((resort) => {
        const marker = document.createElement("button");
        marker.className = "resort-map-marker";
        marker.type = "button";
        marker.title = resort.name;
        marker.setAttribute("aria-label", `Open ${resort.name} details`);
        marker.innerHTML = "<span>⌁</span>";
        marker.addEventListener("click", () => selectResort(resort.id));
        new maplibregl.Marker({ element: marker, anchor: "bottom" })
          .setLngLat([resort.longitude, resort.latitude])
          .addTo(map);
        mapMarkers.set(resort.id, marker);
        bounds.extend([resort.longitude, resort.latitude]);
      });
      updateSelectedMarker();
      if (resorts.length > 1)
        map.fitBounds(bounds, { padding: 72, maxZoom: 8 });
    });
    return () => {
      map.remove();
      mapMarkers.clear();
    };
  }, [key, resorts]);

  useEffect(() => {
    updateSelectedMarker();
  }, [selectedId]);

  if (!key)
    return (
      <FallbackMap
        resorts={resorts}
        selectedId={selectedId}
        onSelect={onSelect}
      />
    );
  return (
    <div
      ref={mapElement}
      className="h-[420px] w-full lg:h-[calc(100vh-22rem)]"
      aria-label="Interactive map of resorts"
    />
  );
}

function FallbackMap({ resorts, selectedId, onSelect }: ResortMapProps) {
  const latitudes = resorts.map((resort) => resort.latitude);
  const longitudes = resorts.map((resort) => resort.longitude);
  const minLat = Math.min(...latitudes),
    maxLat = Math.max(...latitudes);
  const minLon = Math.min(...longitudes),
    maxLon = Math.max(...longitudes);
  const position = (value: number, min: number, max: number) =>
    max === min ? 50 : 12 + ((value - min) / (max - min)) * 76;
  return (
    <div
      className="relative h-[420px] overflow-hidden bg-[linear-gradient(135deg,#e0f2fe,#f0fdf4_52%,#e2e8f0)] lg:h-[calc(100vh-22rem)]"
      aria-label="Regional resort map"
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: "radial-gradient(#94a3b8 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="absolute left-5 top-5 max-w-[14rem] rounded-xl border border-white/70 bg-white/90 p-3 shadow-sm">
        <p className="text-xs font-bold text-slate-900">Regional map preview</p>
        <p className="mt-1 text-xs leading-5 text-slate-500">
          Add a MapTiler key to enable the interactive terrain map.
        </p>
      </div>
      <p className="absolute bottom-4 right-4 text-[10px] font-semibold uppercase tracking-[.12em] text-slate-500">
        NY + NJ mountains
      </p>
      {resorts.map((resort) => (
        <button
          key={resort.id}
          className={`resort-map-marker absolute -translate-x-1/2 -translate-y-full ${resort.id === selectedId ? "is-selected" : ""}`}
          style={{
            left: `${position(resort.longitude, minLon, maxLon)}%`,
            top: `${100 - position(resort.latitude, minLat, maxLat)}%`,
          }}
          onClick={() => onSelect(resort.id)}
          aria-label={`Open ${resort.name} details`}
        >
          <span>⌁</span>
        </button>
      ))}
    </div>
  );
}
