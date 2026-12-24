import { fillTemplate, type ElectricityContent } from "@/constants";
import ElectricityRing from "@/components/hero/ElectricityRing";
import type { ElectricityMix } from "@/lib/electricityMix";

export interface ElectricityPortraitProps {
  readonly mix: ElectricityMix;
  readonly content: ElectricityContent;
}

const monthFormat = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", month: "short", year: "numeric" });
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Berlin",
  day: "numeric",
  month: "long",
  year: "numeric",
});

export default function ElectricityPortrait({ mix, content }: ElectricityPortraitProps) {
  return (
    <ElectricityRing
      regions={mix.regions.map(({ geo, label, month, groups }) => ({
        geo,
        label,
        groups,
        summary: fillTemplate(content.summaryTemplate, {
          region: label,
          month: monthFormat.format(new Date(`${month}-01T00:00:00Z`)),
          share: String(Math.round(groups[0]?.percent ?? 0)),
        }),
      }))}
      accessed={fillTemplate(content.accessedTemplate, { date: dateFormat.format(mix.fetchedAt) })}
      content={content}
    />
  );
}
