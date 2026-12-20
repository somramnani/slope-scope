import type { Resort } from "@/lib/types";

export interface LocationPoint {
  latitude: number;
  longitude: number;
}

export function distanceMiles(from: LocationPoint, to: LocationPoint) {
  const radians = (degrees: number) => (degrees * Math.PI) / 180;
  const earthRadiusMiles = 3958.8;
  const latDistance = radians(to.latitude - from.latitude);
  const lonDistance = radians(to.longitude - from.longitude);
  const a =
    Math.sin(latDistance / 2) ** 2 +
    Math.cos(radians(from.latitude)) *
      Math.cos(radians(to.latitude)) *
      Math.sin(lonDistance / 2) ** 2;
  return earthRadiusMiles * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function filterResorts(
  resorts: Resort[],
  query: string,
  states: string[],
  favorites: string[],
  favoritesOnly: boolean,
) {
  const normalized = query.trim().toLowerCase();
  return resorts.filter((resort) => {
    const matchesSearch =
      !normalized ||
      [resort.name, resort.region, resort.state]
        .join(" ")
        .toLowerCase()
        .includes(normalized);
    const matchesState = states.length === 0 || states.includes(resort.state);
    const matchesFavorite = !favoritesOnly || favorites.includes(resort.id);
    return matchesSearch && matchesState && matchesFavorite;
  });
}

export function formatDistance(distance: number) {
  return `${Math.round(distance)} mi away`;
}

export function formatSourceDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

export function isStale(
  value: string | undefined,
  now = Date.now(),
  hours = 6,
) {
  if (!value) return true;
  return now - new Date(value).getTime() > hours * 60 * 60 * 1000;
}
