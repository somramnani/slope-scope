export type CameraDisplayMode = "embed" | "official-link";
export type CameraStatus = "verified" | "link-only" | "offline";

export interface Camera {
  id: string;
  label: string;
  sourceUrl: string;
  sourceName: string;
  displayMode: CameraDisplayMode;
  embedUrl?: string;
  sourceCheckedAt: string;
  status: CameraStatus;
}

export interface Operations {
  sourceName: string;
  sourceUrl: string;
  status: string;
  updatedAt?: string;
  liftsOpen?: number;
  liftsTotal?: number;
  trailsOpen?: number;
  trailsTotal?: number;
  snowfall24hIn?: number;
}

export interface Resort {
  id: string;
  slug: string;
  name: string;
  state: "NY" | "NJ";
  region: string;
  latitude: number;
  longitude: number;
  weatherLocation?: string;
  weatherUrl?: string;
  officialUrl: string;
  tagline: string;
  cameras: Camera[];
  operations: Operations;
}

export interface WeatherSummary {
  temperature: number | null;
  temperatureUnit: string;
  summary: string;
  wind: string | null;
  updatedAt: string | null;
  alertCount: number;
  sourceUrl: string;
}
