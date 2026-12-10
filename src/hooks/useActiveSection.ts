import { useEffect, useState } from "react";

const activationLine = 0.4;
const bottomTolerance = 2;

const findActiveSection = (ids: readonly string[]): string | null => {
  const sections = ids
    .map((id) => document.getElementById(id))
    .filter((element): element is HTMLElement => element !== null);
  const lastSection = sections.at(-1);
  if (lastSection === undefined) {
    return null;
  }
  const scrolledToBottom =
    window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - bottomTolerance;
  if (scrolledToBottom) {
    return lastSection.id;
  }
  const line = window.innerHeight * activationLine;
  const reached = sections.filter((section) => section.getBoundingClientRect().top <= line);
  return reached.at(-1)?.id ?? null;
};

export function useActiveSection(ids: readonly string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);
  const idsKey = ids.join(" ");

  useEffect(() => {
    const trackedIds = idsKey.split(" ");
    let frame = 0;
    const update = (): void => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setActiveId(findActiveSection(trackedIds)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [idsKey]);

  return activeId;
}
