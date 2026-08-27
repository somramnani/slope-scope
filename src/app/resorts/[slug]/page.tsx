import Link from "next/link";
import { notFound } from "next/navigation";
import { CameraPanel } from "@/components/camera-panel";
import { WeatherPanel } from "@/components/weather-panel";
import { getResorts } from "@/lib/catalog.server";
import { formatSourceDate } from "@/lib/resort-utils";

export default async function ResortPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const resort = (await getResorts()).find((entry) => entry.slug === slug);

  if (!resort) notFound();

  return (
    <main className="min-h-screen bg-slate-950 text-slate-950">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-5 sm:px-6 lg:px-8">
        <Link className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white" href="/">
          <span aria-hidden="true">←</span> Back to mountain finder
        </Link>

        <section className="mt-7 overflow-hidden rounded-[2rem] bg-white shadow-soft">
          <div className="relative overflow-hidden bg-[radial-gradient(circle_at_86%_15%,rgba(125,211,252,.42),transparent_24rem),linear-gradient(120deg,#e0f2fe,#f8fafc_53%,#dcfce7)] px-6 py-10 sm:px-10">
            <span className="inline-flex rounded-full bg-white/80 px-3 py-1 text-xs font-bold uppercase tracking-[.14em] text-sky-700 ring-1 ring-sky-100">
              {resort.region} · {resort.state}
            </span>
            <h1 className="mt-4 max-w-2xl text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">{resort.name}</h1>
            <p className="mt-3 max-w-xl text-base leading-7 text-slate-600">{resort.tagline}</p>
            <a className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800" href={resort.officialUrl} target="_blank" rel="noreferrer">
              Visit official resort site <span className="ml-2" aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="grid gap-7 p-6 sm:p-10 lg:grid-cols-[1.25fr_.75fr]">
            <div>
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="eyebrow">Mountain cameras</p>
                  <h2 className="section-title">See what it looks like now</h2>
                </div>
                <span className="text-xs font-semibold text-slate-500">Official sources only</span>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {resort.cameras.map((camera) => <CameraPanel key={camera.id} camera={camera} resortName={resort.name} />)}
              </div>
            </div>

            <aside className="space-y-4">
              <WeatherPanel resort={resort} />
              <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <p className="eyebrow">Official operations</p>
                <h2 className="mt-1 text-xl font-black tracking-tight text-slate-950">{resort.operations.status}</h2>
                {resort.operations.updatedAt ? (
                  <p className="mt-2 text-sm leading-6 text-slate-600">Reported {formatSourceDate(resort.operations.updatedAt)}. Confirm details before traveling.</p>
                ) : (
                  <p className="mt-2 text-sm leading-6 text-slate-600">SlopeScope is not currently ingesting this resort’s report. Check the official report for lift and trail status.</p>
                )}
                <a className="mt-4 inline-flex text-sm font-bold text-sky-700 hover:text-sky-900" href={resort.operations.sourceUrl} target="_blank" rel="noreferrer">
                  Open official conditions <span className="ml-1" aria-hidden="true">↗</span>
                </a>
              </section>
              <section className="rounded-2xl bg-slate-950 p-5 text-white">
                <p className="text-xs font-bold uppercase tracking-[.14em] text-sky-200">Before you go</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">Camera availability and mountain operations can change fast. SlopeScope always links back to the resort as the source of truth.</p>
              </section>
            </aside>
          </div>
        </section>
      </div>
    </main>
  );
}
