import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-950 px-6 text-center text-white">
      <div>
        <p className="text-sm font-bold uppercase tracking-[.2em] text-sky-300">
          Lost in the trees
        </p>
        <h1 className="mt-3 text-4xl font-black">
          That mountain isn’t on the map.
        </h1>
        <Link
          className="mt-7 inline-flex rounded-full bg-white px-5 py-3 font-bold text-slate-950"
          href="/"
        >
          Back to SlopeScope
        </Link>
      </div>
    </main>
  );
}
