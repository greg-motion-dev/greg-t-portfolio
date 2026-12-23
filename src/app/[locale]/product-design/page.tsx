import type { Metadata } from "next";
import RoleProfileHome from "@/components/layout/RoleProfileHome";
import { requireEnglish, roleProfileMetadata } from "@/lib/roleProfilePage";

export async function generateMetadata(): Promise<Metadata> {
  await requireEnglish();
  return roleProfileMetadata("product-design");
}

export default async function Page() {
  await requireEnglish();
  return <RoleProfileHome id="product-design" />;
}
