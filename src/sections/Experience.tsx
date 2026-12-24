import {
  type RoleProfile,
  type TimelineEntry,
  type TimelineItem as TimelineItemData,
  type TimelineMilestone,
} from "@/constants";
import { getTimeline } from "@/i18n/content";
import { getUi } from "@/i18n/getUi";
import AlsoList from "@/components/experience/AlsoList";
import EducationList from "@/components/experience/EducationList";
import LanguageList from "@/components/experience/LanguageList";
import TimelineItem from "@/components/experience/TimelineItem";
import TimelineScroll from "@/components/experience/TimelineScroll";
import HairlineGrid from "@/components/ui/HairlineGrid";
import SectionHeading from "@/components/ui/SectionHeading";

const columnTitleClasses = "font-mono text-xs tracking-widest text-ink uppercase";
const columnClasses = "flex flex-col bg-canvas px-5 py-10 md:px-6";
const columnBodyClasses = "mt-8 flex flex-1 flex-col *:flex-1";

function isWork(item: TimelineItemData): item is TimelineEntry {
  return item.kind === "work";
}

function isTraining(item: TimelineItemData): item is TimelineEntry {
  return item.kind === "training";
}

function isCertification(item: TimelineItemData): item is TimelineMilestone {
  return item.kind === "certification";
}

function withLeadHighlight(item: TimelineEntry, highlight: string | undefined): TimelineEntry {
  return highlight ? { ...item, highlights: [highlight, ...item.highlights.slice(1)] } : item;
}

export interface ExperienceProps {
  readonly roleProfile?: RoleProfile;
}

export default async function Experience({ roleProfile }: ExperienceProps) {
  const ui = await getUi();
  const allItems: readonly TimelineItemData[] = await getTimeline();
  const trainings = allItems.filter(isTraining);
  const certifications = allItems.filter(isCertification);
  const items = allItems
    .filter(isWork)
    .map((item) => withLeadHighlight(item, roleProfile?.leadHighlights?.[item.id]));

  return (
    <section id="experience" aria-labelledby="experience-title" className="py-16 md:py-20">
      <div className="mx-auto max-w-frame px-5 md:px-10">
        <SectionHeading id="experience-title" title={ui.experience.title} count={items.length} />
      </div>

      <div className="mx-auto mt-12 max-w-frame px-5 md:mt-16 md:px-10">
        <TimelineScroll>
          <ol className="flex flex-col gap-16 md:gap-20">
            {items.map((item) => (
              <TimelineItem key={item.id} entry={item} />
            ))}
          </ol>
        </TimelineScroll>
      </div>

      <HairlineGrid className="mt-16 md:mt-24" gridClassName="md:grid-cols-3">
        <li className={columnClasses}>
          <h3 className={columnTitleClasses}>{ui.experience.educationTitle}</h3>
          <div className={columnBodyClasses}>
            <EducationList
              trainings={trainings}
              certifications={certifications}
              presentLabel={ui.experience.presentLabel}
            />
          </div>
        </li>
        <li className={columnClasses}>
          <h3 className={columnTitleClasses}>{ui.experience.languagesTitle}</h3>
          <div className={columnBodyClasses}>
            <LanguageList />
          </div>
        </li>
        <li className={columnClasses}>
          <h3 className={columnTitleClasses}>{ui.experience.alsoTitle}</h3>
          <div className={columnBodyClasses}>
            <AlsoList />
          </div>
        </li>
      </HairlineGrid>
    </section>
  );
}
