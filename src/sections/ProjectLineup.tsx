import Link from "next/link";
import {
  disciplineLabels,
  profile,
  topProjectIds,
  workFilterOrder,
  type Project,
  type RoleProfile,
  type WorkFilter,
} from "@/constants";
import { getProjects } from "@/i18n/content";
import { getUi } from "@/i18n/getUi";
import GitHubCtaCard from "@/components/projects/GitHubCtaCard";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectLinkArrow from "@/components/projects/ProjectLinkArrow";
import WorkLineup, { type WorkFilterView } from "@/components/projects/WorkLineup";
import HairlineGrid from "@/components/ui/HairlineGrid";

const ctaSpanClasses =
  "md:[grid-column:span_var(--work-cta-md)] xl:[grid-column:span_var(--work-cta-xl)]";

function filterTokensOf(project: Project, topIds: readonly string[]): readonly WorkFilter[] {
  const disciplines = [project.discipline, ...(project.alsoIn ?? [])];
  return topIds.includes(project.id) ? ["featured", ...disciplines] : disciplines;
}

function rankOf(order: readonly string[], id: string): number {
  const index = order.indexOf(id);
  return index === -1 ? order.length : index;
}

function featuredFor(projects: readonly Project[], roleProfile: RoleProfile | undefined): readonly Project[] {
  const featured = projects.filter((project) => project.featured);
  if (!roleProfile) return featured;
  const order = roleProfile.featuredOrder;
  const overrides: Readonly<Record<string, string>> = roleProfile.summaryOverrides;
  return featured
    .map((project, index) => ({ project, index }))
    .sort((a, b) => rankOf(order, a.project.id) - rankOf(order, b.project.id) || a.index - b.index)
    .map(({ project }) => {
      const summary = overrides[project.id];
      return summary ? { ...project, summary } : project;
    });
}

export interface ProjectLineupProps {
  readonly roleProfile?: RoleProfile;
}

export default async function ProjectLineup({ roleProfile }: ProjectLineupProps) {
  const ui = await getUi();
  const projects = (await getProjects()).filter(
    (project) =>
      (project.roleProfileId === undefined || project.roleProfileId === roleProfile?.id) &&
      !(project.mainPageOnly && roleProfile),
  );
  const featured = featuredFor(projects, roleProfile);
  const topIds = roleProfile?.featuredOrder ?? topProjectIds;
  const matchesFilter = (project: Project, filter: WorkFilter): boolean =>
    filter === "all" || filterTokensOf(project, topIds).includes(filter);
  const githubLink = profile.links.find((link) => link.kind === "github");
  const githubExtras = projects.flatMap((project) => {
    const repo = project.links.find((link) => link.kind === "repo");
    return !project.featured && repo ? [{ title: project.title, href: repo.href }] : [];
  });

  const filterOrder: readonly WorkFilter[] = roleProfile?.disciplineOrder
    ? ["featured", "all", ...roleProfile.disciplineOrder]
    : workFilterOrder;
  const filterLabels: Readonly<Record<WorkFilter, string>> = {
    featured: ui.lineup.featuredFilterLabel,
    all: ui.lineup.allFilterLabel,
    ...disciplineLabels,
  };
  const views: readonly WorkFilterView[] = filterOrder.map((filter) => ({
    filter,
    label: filterLabels[filter],
    count: featured.filter((project) => matchesFilter(project, filter)).length,
  }));

  return (
    <section id="work" aria-labelledby="work-title" className="py-16 md:py-20">
      <WorkLineup
        headingId="work-title"
        title={ui.lineup.title}
        filterAriaLabel={ui.lineup.filterAriaLabel}
        resultsLabel={ui.lineup.filterResultsLabel}
        overlapNote={ui.lineup.filterOverlapNote}
        views={views}
      >
        <HairlineGrid
          className="mt-8 md:mt-16"
          gridClassName="[counter-reset:work] md:grid-cols-2 xl:grid-cols-3"
        >
          {featured.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              filterTokens={filterTokensOf(project, topIds).join(" ")}
              roleProfileId={roleProfile?.id}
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
        <div className="mx-auto mt-8 flex max-w-frame justify-end px-5 md:px-10">
          <Link
            href="/motion"
            className="group/link focus-ring inline-flex items-center gap-3 font-mono text-sm tracking-widest text-ink-muted uppercase transition-colors hover:text-ink motion-reduce:transition-none"
          >
            {ui.lineup.motionLinkLabel}
            <ProjectLinkArrow trigger="card" destination="internal" />
          </Link>
        </div>
      </WorkLineup>
    </section>
  );
}
