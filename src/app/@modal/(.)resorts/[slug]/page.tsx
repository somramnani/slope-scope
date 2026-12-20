import { notFound } from "next/navigation";
import { ResortDetails } from "@/components/resort-details";
import { ResortModal } from "@/components/resort-modal";
import { getResortBySlug } from "@/lib/catalog.server";

export default async function ResortModalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resort = await getResortBySlug(slug);

  if (!resort) notFound();

  return (
    <ResortModal title={resort.name}>
      <ResortDetails resort={resort} />
    </ResortModal>
  );
}
