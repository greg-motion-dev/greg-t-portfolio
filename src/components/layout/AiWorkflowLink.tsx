import Link from "next/link";
import { aiWorkflowContent, type AiWorkflowLinkId } from "@/constants";
import ProjectLinkArrow from "@/components/projects/ProjectLinkArrow";
import { getLocale } from "@/i18n/getLocale";

export interface AiWorkflowLinkProps {
  readonly id: AiWorkflowLinkId;
}

export default async function AiWorkflowLink({ id }: AiWorkflowLinkProps) {
  if ((await getLocale()) !== "en") {
    return null;
  }
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 px-5 py-5 md:px-6">
      <span className="font-mono text-xs tracking-wider text-ink-muted uppercase">
        {aiWorkflowContent.linkLabel}
      </span>
      <Link
        href={aiWorkflowContent.path}
        className="group/link focus-ring inline-flex items-center gap-2 text-sm text-ink transition-colors hover:text-brand-yellow motion-reduce:transition-none"
      >
        {aiWorkflowContent.linkTexts[id]}
        <ProjectLinkArrow trigger="card" destination="internal" />
      </Link>
    </div>
  );
}
