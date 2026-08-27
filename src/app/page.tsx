import { Dashboard } from "@/components/dashboard";
import { getResorts } from "@/lib/catalog.server";

export default async function HomePage() {
  const resorts = await getResorts();
  return <Dashboard resorts={resorts} />;
}
