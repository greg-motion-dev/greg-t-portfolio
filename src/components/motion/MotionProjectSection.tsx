import type { MotionPortfolioContent, MotionProject, MotionSoundLabel } from "@/constants";
import MotionMediaGrid from "@/components/motion/MotionMediaGrid";
import MotionMediaTile from "@/components/motion/MotionMediaTile";
import MotionProcessNote from "@/components/motion/MotionProcessNote";
import MotionVideoSequence from "@/components/motion/MotionVideoSequence";
import PdfLinks from "@/components/portfolio/PdfLinks";
import { accentTextClasses } from "@/components/ui/accentClasses";
import ShapeMarker from "@/components/ui/ShapeMarker";

export interface MotionProjectSectionProps {
  readonly project: MotionProject;
  readonly index: number;
  readonly content: MotionPortfolioContent;
}

const labelClasses = "font-mono text-xs tracking-widest text-ink-muted uppercase";

interface MediaLayoutProps {
  readonly project: MotionProject;
  readonly soundLabel: MotionSoundLabel;
}

function MediaLayout({ project, soundLabel }: MediaLayoutProps) {
  const [lead, ...rest] = project.media;
  if (project.layout === "grid" || lead === undefined) {
    return (
      <div className="mt-12">
        <MotionMediaGrid media={project.media} columns={project.columns} soundLabel={soundLabel} />
      </div>
    );
  }
  if (project.layout === "lead") {
    return (
      <div className="mt-12 flex flex-col gap-6">
        <MotionMediaTile media={lead} soundLabel={soundLabel} />
        <MotionMediaGrid media={rest} columns={project.columns} soundLabel={soundLabel} />
      </div>
    );
  }
  return (
    <div className="mt-12 grid items-start gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <MotionMediaTile media={lead} soundLabel={soundLabel} />
      <MotionMediaGrid media={rest} columns={project.columns} soundLabel={soundLabel} />
    </div>
  );
}

export default function MotionProjectSection({ project, index, content }: MotionProjectSectionProps) {
  const titleId = `${project.id}-title`;
  const { story } = project;
  const category = content.categories.find((item) => item.id === project.category);
  const accent = category ? accentTextClasses[category.accent] : "text-ink";
  const storyEntries = story
    ? [
        { label: content.storyLabels.problem, paragraphs: [story.problem] },
        { label: content.storyLabels.role, paragraphs: [story.role] },
        { label: content.storyLabels.decisions, paragraphs: story.decisions },
        ...(story.result ? [{ label: content.storyLabels.result, paragraphs: [story.result] }] : []),
        ...(story.production ? [{ label: content.storyLabels.production, paragraphs: [story.production] }] : []),
      ]
    : [];
  const mediaLayout = <MediaLayout project={project} soundLabel={content.soundLabel} />;
  return (
    <section aria-labelledby={titleId} className="border-t border-white/10 py-16 md:py-24">
      <div className="mx-auto max-w-frame px-5 md:px-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <p className="flex items-baseline gap-4 font-mono text-sm tracking-widest uppercase">
              <span className={accent}>{String(index).padStart(2, "0")}</span>
              <span className="text-ink-muted">
                {project.client} · <span className="whitespace-nowrap">{project.year}</span>
              </span>
            </p>
            <h2
              id={titleId}
              className="mt-6 scroll-mt-[calc(var(--spacing-nav)+2rem)] text-hero font-black tracking-tight [word-spacing:0.15em] text-balance text-ink uppercase md:text-hero-lg"
            >
              {project.title}
            </h2>
            <p className="mt-6 flex items-center gap-3 font-mono text-xs tracking-widest text-ink uppercase">
              {category ? (
                <ShapeMarker shape={category.shape} className={`size-2.5 ${accent}`} />
              ) : null}
              {project.role}
            </p>
            <p className={`mt-3 ${labelClasses}`}>{project.channels}</p>
          </div>

          <div className="flex flex-col gap-8">
            <p className="text-lg leading-relaxed text-pretty text-ink">{project.summary}</p>
            {project.result ? (
              <div>
                <p className={labelClasses}>{content.storyLabels.result}</p>
                <p className="mt-3 leading-relaxed text-pretty text-ink-muted">{project.result}</p>
              </div>
            ) : null}
            {storyEntries.length > 0 ? (
              <dl className="grid gap-8 sm:grid-cols-2">
                {storyEntries.map(({ label, paragraphs }, entryIndex) => (
                  <div key={label}>
                    <dt className={labelClasses}>
                      <span className={accent}>{String(entryIndex + 1).padStart(2, "0")}</span> {label}
                    </dt>
                    {paragraphs.map((paragraph) => (
                      <dd key={paragraph} className="mt-3 leading-relaxed text-pretty text-ink-muted">
                        {paragraph}
                      </dd>
                    ))}
                  </div>
                ))}
              </dl>
            ) : null}
            <p className={labelClasses}>
              {content.toolsLabel}: <span className="text-ink">{project.tools.join(" · ")}</span>
            </p>
            {project.links.length > 0 ? (
              <PdfLinks links={project.links.map((link) => ({ ...link, destination: "external" }))} />
            ) : null}
          </div>
        </div>

        {project.clickToPlay ? mediaLayout : <MotionVideoSequence>{mediaLayout}</MotionVideoSequence>}
        {project.processNote ? <MotionProcessNote note={project.processNote} /> : null}
        {project.gallery ? (
          <div className="mt-12">
            <h3 className={`mb-6 ${labelClasses}`}>{project.gallery.label}</h3>
            <MotionMediaGrid
              media={project.gallery.media}
              columns={project.gallery.columns}
              soundLabel={content.soundLabel}
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
