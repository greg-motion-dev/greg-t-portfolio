import type { Metadata } from "next";
import localFont from "next/font/local";
import { cvSectionAccents } from "@/constants";
import { getUi } from "@/i18n/getUi";
import { getAlternates } from "@/i18n/metadata";
import CvAlso from "@/components/cv/CvAlso";
import CvEducation from "@/components/cv/CvEducation";
import CvFooter from "@/components/cv/CvFooter";
import CvHeader from "@/components/cv/CvHeader";
import CvLanguages from "@/components/cv/CvLanguages";
import CvSection from "@/components/cv/CvSection";
import CvSkills from "@/components/cv/CvSkills";
import CvTimeline from "@/components/cv/CvTimeline";

const cvSans = localFont({
  variable: "--font-plus-jakarta-sans",
  src: [
    { path: "./fonts/PlusJakartaSans-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/PlusJakartaSans-Bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/PlusJakartaSans-ExtraBold.woff2", weight: "800", style: "normal" },
  ],
});

const cvMono = localFont({
  variable: "--font-jetbrains-mono",
  src: [
    { path: "./fonts/JetBrainsMono-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/JetBrainsMono-Bold.woff2", weight: "700", style: "normal" },
  ],
});

export async function generateMetadata(): Promise<Metadata> {
  const ui = await getUi();
  return { title: ui.cvPage.documentTitle, alternates: await getAlternates("/cv") };
}

export default async function CvPage() {
  const ui = await getUi();
  return (
    <main className="flex-1 bg-canvas py-10 print:bg-paper print:py-0">
      <article
        className={`${cvSans.variable} ${cvMono.variable} mx-auto font-sans text-pretty flex [--color-brand-pink:var(--color-paper-pink)] [font-variant-ligatures:none] h-[297mm] w-[210mm] max-w-full flex-col overflow-hidden bg-paper text-paper-ink shadow-2xl ring-1 ring-white/10 [print-color-adjust:exact] print:shadow-none print:ring-0`}
      >
        <CvHeader />

        <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_63mm] gap-[10mm] px-[14mm] py-[8mm]">
          <div className="flex flex-col gap-[6mm] *:first:flex-1">
            <CvSection
              index={1}
              title={ui.cvPage.experienceTitle}
              accent={cvSectionAccents.experience}
              fill
            >
              <CvTimeline />
            </CvSection>
            <CvSection
              index={2}
              title={ui.cvPage.languagesTitle}
              accent={cvSectionAccents.languages}
            >
              <CvLanguages />
            </CvSection>
          </div>

          <div className="flex flex-col justify-between">
            <CvSection index={3} title={ui.cvPage.skillsTitle} accent={cvSectionAccents.skills}>
              <CvSkills />
            </CvSection>
            <CvSection
              index={4}
              title={ui.cvPage.educationTitle}
              accent={cvSectionAccents.education}
            >
              <CvEducation />
            </CvSection>
            <CvSection index={5} title={ui.cvPage.alsoTitle} accent={cvSectionAccents.also}>
              <CvAlso />
            </CvSection>
          </div>
        </div>

        <CvFooter />
      </article>
    </main>
  );
}
