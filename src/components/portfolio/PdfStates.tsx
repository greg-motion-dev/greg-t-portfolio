import Image from "next/image";
import { portfolioVisuals, type DeckComponentState } from "@/constants";
import PdfText from "@/components/portfolio/PdfText";

export interface PdfStatesProps {
  readonly states: readonly DeckComponentState[];
  readonly expanded: DeckComponentState;
}

function StateImage({ state }: { readonly state: DeckComponentState }) {
  const visual = portfolioVisuals[state.visual];
  return (
    <Image
      src={visual.src}
      alt={visual.alt}
      width={visual.width}
      height={visual.height}
      sizes={`${state.width}px`}
      loading="eager"
      style={{ width: state.width }}
      className="block h-auto shrink-0"
    />
  );
}

function StateRule({ state }: { readonly state: DeckComponentState }) {
  return (
    <div>
      <h3 className="text-[16px] font-bold text-canvas">{state.label}</h3>
      <PdfText text={state.rule} className="mt-1 text-[14px] leading-[1.45] text-canvas/75" />
    </div>
  );
}

export default function PdfStates({ states, expanded }: PdfStatesProps) {
  return (
    <div data-frame className="grid grid-cols-[1fr_310px] gap-14 rounded-lg bg-white p-9">
      <ul className="flex flex-col divide-y divide-black/10">
        {states.map((state) => (
          <li key={state.visual} className="flex flex-1 items-center gap-10">
            <div className="w-[270px] shrink-0">
              <StateImage state={state} />
            </div>
            <StateRule state={state} />
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-5">
        <StateImage state={expanded} />
        <StateRule state={expanded} />
      </div>
    </div>
  );
}
