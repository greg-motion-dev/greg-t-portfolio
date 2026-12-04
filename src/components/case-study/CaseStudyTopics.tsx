import type { CaseStudyTopic } from "@/constants";
import CaseStudyImage from "@/components/case-study/CaseStudyImage";

export interface CaseStudyTopicsProps {
  readonly topics: readonly CaseStudyTopic[];
}

export default function CaseStudyTopics({ topics }: CaseStudyTopicsProps) {
  return (
    <ul className="grid gap-px border border-white/10 bg-white/10 md:grid-cols-2 xl:grid-cols-3">
      {topics.map((topic) => (
        <li key={topic.name} className="flex flex-col bg-canvas">
          <div className="relative aspect-[1440/343]" style={{ backgroundColor: topic.hex }}>
            <CaseStudyImage
              image={topic.banner}
              alt=""
              sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
              className="absolute inset-0 h-full w-full object-cover mix-blend-multiply"
            />
          </div>
          <div className="flex items-center justify-between gap-4 p-5">
            <div>
              <p className="font-bold text-ink">{topic.name}</p>
              <p className="mt-1 font-mono text-xs tracking-wider text-ink-muted uppercase">
                {topic.hex}
              </p>
            </div>
            <div className="shrink-0 bg-ink px-3 py-2">
              <CaseStudyImage image={topic.logo} alt="" sizes="96px" className="h-8 w-auto" />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
