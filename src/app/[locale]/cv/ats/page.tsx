import type { Metadata } from "next";
import { profile } from "@/constants";
import { localizeHref } from "@/i18n/config";
import { cvAtsFor } from "@/i18n/content";
import { getAlternates } from "@/i18n/metadata";
import { getLocale } from "@/i18n/getLocale";
import { getUi } from "@/i18n/getUi";
import AtsEducation from "@/components/cv-ats/AtsEducation";
import AtsExperience from "@/components/cv-ats/AtsExperience";
import AtsProjects from "@/components/cv-ats/AtsProjects";
import AtsSection from "@/components/cv-ats/AtsSection";
import AtsSkills from "@/components/cv-ats/AtsSkills";

export async function generateMetadata(): Promise<Metadata> {
  const content = cvAtsFor(await getLocale());
  return { title: content.documentTitle, alternates: await getAlternates("/cv/ats") };
}

function displayUrl(href: string): string {
  return href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

export default async function CvAtsPage() {
  const locale = await getLocale();
  const ui = await getUi();
  const content = cvAtsFor(locale);
  const websiteHref = new URL(localizeHref(locale, "/"), profile.website.href).href;
  const contacts = [
    { label: ui.contact.email, href: `mailto:${ui.contact.email}` },
    { label: profile.website.label, href: websiteHref },
    ...profile.links.map((link) => ({ label: displayUrl(link.href), href: link.href })),
  ];
  return (
    <main className="flex-1 bg-canvas py-10 print:bg-paper print:py-0">
      <article className="mx-auto flex h-[297mm] w-[210mm] max-w-full flex-col overflow-hidden bg-paper px-[11mm] py-[7.5mm] font-[Arial,Helvetica,sans-serif] text-[9.5pt]/[1.22] text-paper-ink [print-color-adjust:exact] [&_a]:underline">
        <header>
          <h1 className="text-[20pt] leading-tight font-bold">{profile.name}</h1>
          <p className="mt-[0.5mm] text-[11pt] font-bold">{content.headline}</p>
          <p className="mt-[0.8mm]">
            {content.location}
            {contacts.map((contact) => (
              <span key={contact.href}>
                {" · "}
                <a href={contact.href}>{contact.label}</a>
              </span>
            ))}
          </p>
        </header>
        <AtsSection title={content.sectionTitles.profile}>
          <p>{content.profile}</p>
        </AtsSection>
        <AtsSection title={content.sectionTitles.skills}>
          <AtsSkills />
        </AtsSection>
        <AtsSection title={content.sectionTitles.experience}>
          <AtsExperience />
        </AtsSection>
        <AtsSection title={content.sectionTitles.projects}>
          <AtsProjects />
        </AtsSection>
        <AtsSection title={content.sectionTitles.educationLanguages}>
          <AtsEducation />
        </AtsSection>
      </article>
    </main>
  );
}
