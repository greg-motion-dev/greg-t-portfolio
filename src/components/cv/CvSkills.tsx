import {
  cvBackEndSkills,
  cvToolingSkills,
  disciplineAccent,
  disciplineShape,
  type ProjectDiscipline,
} from "@/constants";
import { getSkillGroups } from "@/i18n/content";
import { getUi } from "@/i18n/getUi";
import CvInlineList from "@/components/cv/CvInlineList";
import ShapeMarker from "@/components/ui/ShapeMarker";
import { accentTextClasses } from "@/components/ui/accentClasses";

interface CvSkillRow {
  readonly id: string;
  readonly title: string;
  readonly discipline: ProjectDiscipline | null;
  readonly skills: readonly string[];
}

export default async function CvSkills() {
  const ui = await getUi();
  const disciplineRows: readonly CvSkillRow[] = (await getSkillGroups()).filter(
    (group) => group.discipline !== null,
  );
  const rows: readonly CvSkillRow[] = [
    ...disciplineRows,
    { id: "back-end", title: ui.cvPage.backEndTitle, discipline: null, skills: cvBackEndSkills },
    { id: "cms-tooling", title: ui.cvPage.toolingTitle, discipline: null, skills: cvToolingSkills },
  ];

  return (
    <div className="space-y-2">
      {rows.map((row) => (
        <div key={row.id} className="break-inside-avoid">
          <h3 className="flex items-center gap-1.5 text-cv-sm font-bold text-paper-ink">
            {row.discipline === null ? (
              <ShapeMarker shape="square" className="size-2 text-paper-ink" />
            ) : (
              <ShapeMarker
                shape={disciplineShape[row.discipline]}
                className={`size-2 ${accentTextClasses[disciplineAccent[row.discipline]]}`}
              />
            )}
            {row.title}
          </h3>
          <p className="mt-0.5 text-cv-sm text-paper-muted">
            <CvInlineList items={row.skills} />
          </p>
        </div>
      ))}
    </div>
  );
}
