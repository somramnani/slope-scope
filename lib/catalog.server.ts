import { createClient } from "@supabase/supabase-js";
import { seedResorts } from "@/lib/catalog";
import type { Resort } from "@/lib/types";

/**
 * Supabase is optional during local development. The bundled catalog is the safe fallback
 * until the schema is applied and approved sources are entered in the dashboard.
 */
export async function getResorts(): Promise<Resort[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return seedResorts;

  try {
    const supabase = createClient(url, key, {
      auth: { persistSession: false },
    });
    const { data, error } = await supabase
      .from("resorts")
      .select("*, cameras(*), operations_sources(*), operations_snapshots(*)")
      .eq("is_published", true)
      .order("name");
    if (error || !data?.length) return seedResorts;

    return data.map((row) => {
      const catalogResort = seedResorts.find(
        (resort) => resort.slug === row.slug,
      );
      const source = row.operations_sources?.[0];
      const snapshot = row.operations_snapshots?.sort(
        (a: { observed_at: string }, b: { observed_at: string }) =>
          b.observed_at.localeCompare(a.observed_at),
      )?.[0];
      return {
        id: row.id,
        slug: row.slug,
        name: row.name,
        state: row.state,
        region: row.region,
        latitude: Number(row.latitude),
        longitude: Number(row.longitude),
        weatherLocation: catalogResort?.weatherLocation,
        weatherUrl: catalogResort?.weatherUrl,
        officialUrl: row.official_url,
        tagline: row.tagline,
        cameras: (row.cameras ?? []).map((camera: Record<string, unknown>) => ({
          id: camera.id,
          label: camera.label,
          sourceUrl: camera.source_url,
          sourceName: camera.source_name,
          displayMode: camera.display_mode,
          embedUrl: camera.embed_url ?? undefined,
          sourceCheckedAt: camera.source_checked_at,
          status: camera.status,
        })),
        operations: {
          sourceName: source?.source_name ?? row.name,
          sourceUrl: source?.source_url ?? row.official_url,
          status: snapshot
            ? "Official report available"
            : "Check official report",
          updatedAt: snapshot?.observed_at,
          liftsOpen: snapshot?.lifts_open,
          liftsTotal: snapshot?.lifts_total,
          trailsOpen: snapshot?.trails_open,
          trailsTotal: snapshot?.trails_total,
          snowfall24hIn: snapshot?.snowfall_24h_in,
        },
      } as Resort;
    });
  } catch {
    return seedResorts;
  }
}

export async function getResortBySlug(
  slug: string,
): Promise<Resort | undefined> {
  return (await getResorts()).find((resort) => resort.slug === slug);
}
