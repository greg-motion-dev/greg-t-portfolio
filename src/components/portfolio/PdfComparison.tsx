import type { DeckTable, PortfolioStage } from "@/constants";
import PdfScreens from "@/components/portfolio/PdfScreens";

export interface PdfComparisonProps {
  readonly table: DeckTable;
  readonly stage: PortfolioStage;
  readonly accentClassName: string;
}

export default function PdfComparison({ table, stage, accentClassName }: PdfComparisonProps) {
  return (
    <div className="flex items-start justify-between gap-12">
      <table className="flex-1 border-collapse text-left">
        <thead>
          <tr className="border-b border-white/20">
            {table.columns.map((column) => (
              <th key={column} scope="col" className="pr-4 pb-3 font-mono text-[12px] font-normal tracking-wider text-ink-muted uppercase">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.label} className="border-b border-white/10 align-top">
              <th scope="row" className={`py-8 pr-4 text-[17px] font-bold ${accentClassName}`}>
                {row.label}
              </th>
              {row.cells.map((cell, index) => (
                <td key={table.columns[index + 1]} className="py-8 pr-4">
                  <span lang="de" className="block text-[17px] font-bold text-ink">{cell.text}</span>
                  <span className="mt-1 block text-[13px] text-ink-muted">{cell.translation}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <PdfScreens stage={stage} />
    </div>
  );
}
