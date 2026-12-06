import type { Project } from "@/constants";
import { cvAtsFor, getProjects } from "@/i18n/content";
import { getLocale } from "@/i18n/getLocale";
import { getUi } from "@/i18n/getUi";

function findProject(projects: readonly Project[], id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}

export default async function AtsProjects() {
  const ui = await getUi();
  const locale = await getLocale();
  const content = cvAtsFor(locale);
  const projects = await getProjects();
  const wordPressBuilds = content.wordPressBuilds.flatMap((build) => {
    const project = findProject(projects, build.projectId);
    if (project === undefined) {
      return [];
    }
    const role = build.roleOverride ?? ui.roleLabels[project.role].toLowerCase();
    return [`${build.name ?? project.title} (${role})`];
  });
  return (
    <div>
      <ul className="list-disc space-y-[0.4mm] pl-[4.5mm]">
        {content.projects.map((entry) => {
          const project = findProject(projects, entry.projectId);
          if (project === undefined) {
            return null;
          }
          return (
            <li key={project.id}>
              <strong>{project.title}</strong> — {entry.summary}
              {entry.showStack ? `; ${project.stack.join(", ")}` : null}.{" "}
              {project.links.map((link, index) => (
                <span key={link.href}>
                  {index > 0 ? " · " : null}
                  <a href={link.href}>{link.label}</a>
                </span>
              ))}
            </li>
          );
        })}
        <li>
          <strong>{content.wordPressLabel}</strong> — {wordPressBuilds.join(", ")}
        </li>
      </ul>
    </div>
  );
}
