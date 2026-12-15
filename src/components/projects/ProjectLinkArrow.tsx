import ArrowDownIcon from "@/components/icons/ArrowDownIcon";

export interface ProjectLinkArrowProps {
  readonly trigger: "card" | "self";
  readonly destination?: "internal" | "external";
}

const sharedClasses =
  "size-4 transition-[translate,opacity] duration-500 ease-out motion-reduce:transition-none pointer-coarse:translate-0 pointer-coarse:opacity-100";

const destinationClasses = {
  internal: "-rotate-90 [--arrow-x:1rem] [--arrow-y:0rem]",
  external: "-rotate-135 [--arrow-x:1rem] [--arrow-y:-1rem]",
} as const satisfies Record<NonNullable<ProjectLinkArrowProps["destination"]>, string>;

const triggerClasses = {
  card: "opacity-60 group-hover/link:opacity-100 group-hover/link:motion-safe:animate-arrow-through group-focus-visible/link:opacity-100 group-focus-visible/link:motion-safe:animate-arrow-through",
  self: "-translate-x-3 translate-y-3 opacity-0 group-hover/link:translate-0 group-hover/link:opacity-100 group-focus-visible/link:translate-0 group-focus-visible/link:opacity-100",
} as const satisfies Record<ProjectLinkArrowProps["trigger"], string>;

export default function ProjectLinkArrow({
  trigger,
  destination = "external",
}: ProjectLinkArrowProps) {
  return (
    <span aria-hidden="true" className="inline-flex size-4 overflow-hidden">
      <ArrowDownIcon
        className={`${sharedClasses} ${destinationClasses[destination]} ${triggerClasses[trigger]}`}
      />
    </span>
  );
}
