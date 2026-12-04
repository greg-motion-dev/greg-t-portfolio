import Link from "next/link";
import type { ProjectLink } from "@/constants";
import ProjectLinkArrow from "@/components/projects/ProjectLinkArrow";

export interface CaseStudyEndProps {
  readonly links: readonly ProjectLink[];
  readonly backHref: string;
  readonly backLabel: string;
}

const linkClasses =
  "group/link focus-ring inline-flex items-center gap-3 font-mono text-sm tracking-widest text-ink uppercase";

export default function CaseStudyEnd({ links, backHref, backLabel }: CaseStudyEndProps) {
  return (
    <div className="border-t border-white/10">
      <ul className="mx-auto flex max-w-6xl flex-wrap gap-x-10 gap-y-4 px-5 py-16 md:px-10">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClasses}>
              {link.label}
              <ProjectLinkArrow trigger="self" />
            </a>
          </li>
        ))}
        <li>
          <Link href={backHref} className={linkClasses}>
            {backLabel}
            <ProjectLinkArrow trigger="self" />
          </Link>
        </li>
      </ul>
    </div>
  );
}
