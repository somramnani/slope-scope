import { NextRequest, NextResponse } from "next/server";

const NWS_HEADERS = {
  "User-Agent": "SlopeScope conditions dashboard",
  Accept: "application/geo+json",
};

function coordinate(value: string | null, name: string) {
  const parsed = Number(value);
  if (
    !Number.isFinite(parsed) ||
    Math.abs(parsed) > (name === "lat" ? 90 : 180)
  )
    throw new Error(`Invalid ${name}`);
  return parsed;
}

export async function GET(request: NextRequest) {
  try {
    const lat = coordinate(request.nextUrl.searchParams.get("lat"), "lat");
    const lon = coordinate(request.nextUrl.searchParams.get("lon"), "lon");
    const pointResponse = await fetch(
      `https://api.weather.gov/points/${lat.toFixed(4)},${lon.toFixed(4)}`,
      {
        headers: NWS_HEADERS,
        next: { revalidate: 900 },
      },
    );

    if (!pointResponse.ok) throw new Error("Forecast location unavailable");
    const point = await pointResponse.json();
    const forecastUrl = point.properties?.forecastHourly as string | undefined;
    const forecastOffice = point.properties?.forecastOffice as
      string | undefined;
    if (!forecastUrl) throw new Error("Forecast endpoint unavailable");

    const [forecastResponse, alertsResponse] = await Promise.all([
      fetch(forecastUrl, { headers: NWS_HEADERS, next: { revalidate: 900 } }),
      fetch(
        `https://api.weather.gov/alerts/active?point=${lat.toFixed(4)},${lon.toFixed(4)}`,
        { headers: NWS_HEADERS, next: { revalidate: 900 } },
      ),
    ]);
    if (!forecastResponse.ok) throw new Error("Forecast unavailable");

    const forecast = await forecastResponse.json();
    const period = forecast.properties?.periods?.[0];
    const alerts = alertsResponse.ok
      ? await alertsResponse.json()
      : { features: [] };

    return NextResponse.json(
      {
        temperature: period?.temperature ?? null,
        temperatureUnit: period?.temperatureUnit ?? "F",
        summary: period?.shortForecast ?? "Forecast unavailable",
        wind: period?.windSpeed ?? null,
        updatedAt: period?.startTime ?? null,
        alertCount: Array.isArray(alerts.features) ? alerts.features.length : 0,
        sourceUrl: forecastOffice ?? "https://www.weather.gov/",
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=900, stale-while-revalidate=900",
        },
      },
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Forecast unavailable";
    return NextResponse.json(
      { error: message },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
