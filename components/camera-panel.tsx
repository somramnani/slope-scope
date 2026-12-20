import type { Camera } from "@/lib/types";
import { formatSourceDate } from "@/lib/resort-utils";

export function CameraPanel({
  camera,
  resortName,
}: {
  camera: Camera;
  resortName: string;
}) {
  const canEmbed =
    camera.displayMode === "embed" &&
    camera.embedUrl &&
    camera.status === "verified";
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950">
      {canEmbed ? (
        <iframe
          className="aspect-video w-full bg-slate-900"
          title={`${resortName} ${camera.label} camera`}
          src={camera.embedUrl}
          allow="autoplay; fullscreen"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <div className="relative flex aspect-video flex-col justify-end overflow-hidden bg-[radial-gradient(circle_at_85%_12%,rgba(125,211,252,.32),transparent_27%),linear-gradient(145deg,#1e3a4b,#0f172a_52%,#111827)] p-5 text-white">
          <div
            className="absolute inset-x-0 top-0 h-28 bg-[linear-gradient(160deg,transparent_45%,rgba(226,232,240,.3)_46%,transparent_48%),linear-gradient(20deg,transparent_49%,rgba(226,232,240,.22)_50%,transparent_53%)]"
            aria-hidden="true"
          />
          <span className="relative inline-flex w-fit rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.13em] text-sky-100 ring-1 ring-white/20">
            Official camera
          </span>
          <p className="relative mt-3 text-xl font-black tracking-tight">
            {camera.label}
          </p>
          <p className="relative mt-1 text-xs text-slate-300">
            Open the resort’s live view directly.
          </p>
        </div>
      )}
      <div className="bg-white p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-bold text-slate-950">{camera.label}</h3>
            <p className="mt-1 text-xs text-slate-500">
              Source checked {formatSourceDate(camera.sourceCheckedAt)}
            </p>
          </div>
          <a
            className="focus-ring inline-flex shrink-0 rounded-full bg-sky-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-sky-700"
            href={camera.sourceUrl}
            target="_blank"
            rel="noreferrer"
          >
            Open feed <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Source: {camera.sourceName}
        </p>
      </div>
    </article>
  );
}
