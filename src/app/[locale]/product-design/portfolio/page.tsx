import type { Metadata } from "next";
import { roleProfiles } from "@/constants";
import PortfolioDeck from "@/components/portfolio/PortfolioDeck";
import { requireEnglish, roleProfileMetadata } from "@/lib/roleProfilePage";

export async function generateMetadata(): Promise<Metadata> {
  await requireEnglish();
  return roleProfileMetadata("product-design", `${roleProfiles["product-design"].title} Portfolio | Greg Telakis`);
}

export default async function Page() {
  await requireEnglish();
  return <PortfolioDeck roleProfileId="product-design" />;
}
