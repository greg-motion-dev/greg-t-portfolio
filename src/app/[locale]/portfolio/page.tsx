import type { Metadata } from "next";
import { portfolioPdfContent } from "@/constants";
import PortfolioDeck from "@/components/portfolio/PortfolioDeck";

export function generateMetadata(): Metadata {
  return { title: portfolioPdfContent.documentTitle };
}

export default function PortfolioPage() {
  return <PortfolioDeck />;
}
