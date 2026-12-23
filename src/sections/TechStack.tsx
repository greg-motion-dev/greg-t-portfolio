import { workingKnowledgeSkills, type RoleProfile, type SkillGroup } from "@/constants";
import { getSkillGroups } from "@/i18n/content";
import { getUi } from "@/i18n/getUi";
import SkillColumn from "@/components/techstack/SkillColumn";
import HairlineGrid from "@/components/ui/HairlineGrid";
import SectionHeading from "@/components/ui/SectionHeading";

function coreGroupOf({ id, title, discipline, skills }: SkillGroup, secondary: ReadonlySet<string>): SkillGroup {
  return { id, title, discipline, skills: skills.filter((skill) => !secondary.has(skill)) };
}

export interface TechStackProps {
  readonly roleProfile?: RoleProfile;
}

export default async function TechStack({ roleProfile }: TechStackProps) {
  const ui = await getUi();
  const secondarySkills = [...workingKnowledgeSkills, ...(roleProfile?.workingKnowledgeExtras ?? [])];
  const secondary = new Set<string>(secondarySkills);
  const skillGroups = (await getSkillGroups()).map((group) => coreGroupOf(group, secondary));
  const workingKnowledgeGroup: SkillGroup = {
    id: "working-knowledge",
    title: ui.techStack.workingKnowledgeTitle,
    discipline: null,
    skills: secondarySkills,
  };
  return (
    <section id="techstack" aria-labelledby="techstack-title" className="pt-16 md:pt-20">
      <div className="mx-auto max-w-frame px-5 md:px-10">
        <SectionHeading id="techstack-title" title={ui.techStack.title} />
      </div>

      <HairlineGrid
        className="mt-12 md:mt-16"
        gridClassName="md:grid-cols-2 xl:grid-cols-4"
      >
        {skillGroups.map((group) => (
          <SkillColumn key={group.id} group={group} />
        ))}
        <SkillColumn group={workingKnowledgeGroup} className="md:col-span-2 xl:col-span-4" />
      </HairlineGrid>
    </section>
  );
}
