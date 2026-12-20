import Link from "next/link";
import { notFound } from "next/navigation";
import { ResortDetails } from "@/components/resort-details";
import { getResortBySlug } from "@/lib/catalog.server";

export default async function ResortPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resort = await getResortBySlug(slug);

  if (!resort) notFound();

  return (
    <main className="min-h-screen bg-slate-950 text-slate-950">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-5 sm:px-6 lg:px-8">
        <Link
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white"
          href="/"
        >
          <span aria-hidden="true">←</span> Back to mountain finder
        </Link>

        <section className="mt-7 overflow-hidden rounded-[2rem] bg-white shadow-soft">
          <ResortDetails resort={resort} />
        </section>
      </div>
    </main>
  );
}
