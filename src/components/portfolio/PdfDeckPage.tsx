import type { DeckPage } from "@/constants";
import PdfAnnotatedScreen from "@/components/portfolio/PdfAnnotatedScreen";
import PdfComparison from "@/components/portfolio/PdfComparison";
import PdfFacts from "@/components/portfolio/PdfFacts";
import PdfPageHeader, { type PdfPageHeaderProps } from "@/components/portfolio/PdfPageHeader";
import PdfScreens from "@/components/portfolio/PdfScreens";
import PdfStates from "@/components/portfolio/PdfStates";
import PdfSteps from "@/components/portfolio/PdfSteps";
import PdfText from "@/components/portfolio/PdfText";

export interface PdfDeckPageProps {
  readonly page: DeckPage;
  readonly header: PdfPageHeaderProps;
  readonly accentClassName: string;
}

function PageTitle({ title }: { readonly title: string }) {
  return <h2 className="text-[30px] leading-[1.05] font-black tracking-tight text-balance text-ink uppercase">{title}</h2>;
}

function PageBody({ page, accentClassName }: Pick<PdfDeckPageProps, "page" | "accentClassName">) {
  switch (page.kind) {
    case "image":
      return (
        <div className="flex flex-col gap-5">
          <div className="flex justify-between">
            <PdfScreens stage={page.stage} />
            {page.aside ? (
              <div className="flex w-[195px] flex-col gap-5">
                <h3 className="text-[18px] leading-tight font-bold text-ink">{page.aside.title}</h3>
                <PdfFacts facts={page.aside.facts} accentClassName={accentClassName} direction="column" />
              </div>
            ) : null}
          </div>
          {page.facts ? <PdfFacts facts={page.facts} accentClassName={accentClassName} direction="row" /> : null}
        </div>
      );
    case "steps":
      return <PdfSteps steps={page.steps} imageWidth={page.imageWidth} accentClassName={accentClassName} />;
    case "comparison":
      return <PdfComparison table={page.table} stage={page.stage} accentClassName={accentClassName} />;
    case "annotated":
      return (
        <PdfAnnotatedScreen
          stage={page.stage}
          callouts={page.callouts}
          calloutSide={page.calloutSide}
          accentClassName={accentClassName}
        />
      );
    case "states":
      return <PdfStates states={page.states} expanded={page.expanded} />;
    case "column":
      return null;
  }
}

export default function PdfDeckPage({ page, header, accentClassName }: PdfDeckPageProps) {
  if (page.kind === "column") {
    return (
      <>
        <PdfPageHeader {...header} />
        <div className="relative mt-6 min-h-0 flex-1">
          <div className="absolute top-0 left-0 flex flex-col gap-6" style={{ width: page.textWidth }}>
            <PageTitle title={page.title} />
            <PdfFacts facts={page.facts} accentClassName={accentClassName} direction="column" />
          </div>
          <div className="absolute top-0 right-0">
            <PdfScreens stage={page.stage} />
          </div>
        </div>
      </>
    );
  }
  return (
    <>
      <PdfPageHeader {...header} />
      <div className="mt-5 mb-5">
        <PageTitle title={page.title} />
        {page.text ? <PdfText text={page.text} className="mt-2.5 text-[15px] leading-[1.45] text-ink-muted" /> : null}
      </div>
      <PageBody page={page} accentClassName={accentClassName} />
    </>
  );
}
