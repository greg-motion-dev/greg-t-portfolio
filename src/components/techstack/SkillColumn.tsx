import { disciplineAccent, disciplineShape, type SkillGroup } from "@/constants";
import ShapeMarker from "@/components/ui/ShapeMarker";
import { accentBgClasses, accentTextClasses } from "@/components/ui/accentClasses";

export interface SkillColumnProps {
  readonly group: SkillGroup;
  readonly className?: string;
}

export default function SkillColumn({ group, className = "" }: SkillColumnProps) {
  const { discipline } = group;
  const titleId = `skills-${group.id}`;

  return (
    <li className={`relative bg-canvas px-5 pt-10 pb-12 md:px-6 ${className}`}>
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-0.5 ${discipline ? accentBgClasses[disciplineAccent[discipline]] : "bg-ink"}`}
      />

      <h3
        id={titleId}
        className="flex items-center gap-2 font-mono text-xs tracking-widest text-ink uppercase"
      >
        {discipline ? (
          <ShapeMarker
            shape={disciplineShape[discipline]}
            className={`size-2.5 ${accentTextClasses[disciplineAccent[discipline]]}`}
          />
        ) : null}
        {group.title}
      </h3>

      {discipline ? (
        <>
          <ul aria-labelledby={titleId} className="mt-8 flex flex-col gap-3">
            {group.skills.map((skill) => (
              <li key={skill} className="text-ink">
                {skill}
              </li>
            ))}
          </ul>
          {group.subgroup ? (
            <>
              <h4
                id={`${titleId}-${group.subgroup.title.toLowerCase()}`}
                className="mt-10 font-mono text-xs tracking-widest text-ink-muted uppercase"
              >
                {group.subgroup.title}
              </h4>
              <ul
                aria-labelledby={`${titleId}-${group.subgroup.title.toLowerCase()}`}
                className="mt-6 flex flex-col gap-3"
              >
                {group.subgroup.skills.map((skill) => (
                  <li key={skill} className="text-ink">
                    {skill}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </>
      ) : (
        <ul aria-labelledby={titleId} className="mt-8 flex flex-wrap gap-2">
          {group.skills.map((skill) => (
            <li
              key={skill}
              className="border border-white/10 px-2.5 py-1 font-mono text-xs text-ink-muted"
            >
              {skill}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
