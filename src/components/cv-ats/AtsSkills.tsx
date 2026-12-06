import { cvBackEndSkills, cvToolingSkills } from "@/constants";
import { getSkillGroups } from "@/i18n/content";
import { getUi } from "@/i18n/getUi";

interface AtsSkillRow {
  readonly id: string;
  readonly title: string;
  readonly skills: readonly string[];
}

export default async function AtsSkills() {
  const ui = await getUi();
  const disciplineRows: readonly AtsSkillRow[] = (await getSkillGroups()).filter(
    (group) => group.discipline !== null,
  );
  const rows: readonly AtsSkillRow[] = [
    ...disciplineRows,
    { id: "back-end", title: ui.cvPage.backEndTitle, skills: cvBackEndSkills },
    { id: "cms-tooling", title: ui.cvPage.toolingTitle, skills: cvToolingSkills },
  ];
  return (
    <ul className="list-disc space-y-[0.4mm] pl-[4.5mm]">
      {rows.map((row) => (
        <li key={row.id}>
          <strong>{row.title}:</strong> {row.skills.join(", ")}
        </li>
      ))}
    </ul>
  );
}
