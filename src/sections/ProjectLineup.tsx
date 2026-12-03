import {
  disciplineLabels,
  profile,
  topProjectIds,
  workFilterOrder,
  type Project,
  type WorkFilter,
} from "@/constants";
import { getProjects } from "@/i18n/content";
import { getUi } from "@/i18n/getUi";
import GitHubCtaCard from "@/components/projects/GitHubCtaCard";
import ProjectCard from "@/components/projects/ProjectCard";
import WorkLineup, { type WorkFilterView } from "@/components/projects/WorkLineup";
import HairlineGrid from "@/components/ui/HairlineGrid";

const ctaSpanClasses =
  "md:[grid-column:span_var(--work-cta-md)] xl:[grid-column:span_var(--work-cta-xl)]";

function filterTokensOf(project: Project): readonly WorkFilter[] {
  const disciplines = [project.discipline, ...(project.alsoIn ?? [])];
  return topProjectIds.includes(project.id) ? ["featured", ...disciplines] : disciplines;
}

function matchesFilter(project: Project, filter: WorkFilter): boolean {
  return filter === "all" || filterTokensOf(project).includes(filter);
}

export default async function ProjectLineup() {
  const ui = await getUi();
  const projects = await getProjects();
  const featured: readonly Project[] = projects.filter((project) => project.featured);
  const githubLink = profile.links.find((link) => link.kind === "github");
  const githubExtras = projects.flatMap((project) => {
    const repo = project.links.find((link) => link.kind === "repo");
    return !project.featured && repo ? [{ title: project.title, href: repo.href }] : [];
  });

  const filterLabels: Readonly<Record<WorkFilter, string>> = {
    featured: ui.lineup.featuredFilterLabel,
    all: ui.lineup.allFilterLabel,
    ...disciplineLabels,
  };
  const views: readonly WorkFilterView[] = workFilterOrder.map((filter) => ({
    filter,
    label: filterLabels[filter],
    count: featured.filter((project) => matchesFilter(project, filter)).length,
  }));

  return (
    <section id="work" aria-labelledby="work-title" className="py-24 md:py-32">
      <WorkLineup
        headingId="work-title"
        title={ui.lineup.title}
        filterAriaLabel={ui.lineup.filterAriaLabel}
        resultsLabel={ui.lineup.filterResultsLabel}
        views={views}
      >
        <HairlineGrid
          className="mt-7.5 md:mt-16"
          gridClassName="[counter-reset:work] md:grid-cols-2 xl:grid-cols-3"
        >
          {featured.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              filterTokens={filterTokensOf(project).join(" ")}
            />
          ))}
          {githubLink ? (
            <GitHubCtaCard
              href={githubLink.href}
              spanClassName={ctaSpanClasses}
              extras={githubExtras}
            />
          ) : null}
        </HairlineGrid>
      </WorkLineup>
    </section>
  );
}
