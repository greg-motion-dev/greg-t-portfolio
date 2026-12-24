"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";

export type SectionLinkProps = ComponentProps<typeof Link>;

export default function SectionLink({ onClick, ...props }: SectionLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>): void => {
    onClick?.(event);
    const { href, hash } = event.currentTarget;
    const opensElsewhere = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (opensElsewhere || href !== window.location.href) {
      return;
    }
    event.preventDefault();
    const section = document.getElementById(hash.slice(1));
    if (section === null) {
      window.scrollTo({ top: 0 });
      return;
    }
    section.scrollIntoView();
  };

  return <Link {...props} onClick={handleClick} />;
}
