import { roleProfiles, type RoleProfile, type RoleProfileId } from "@/constants";
import Footer from "@/components/layout/Footer";
import NavBar from "@/components/layout/NavBar";
import ClientStrip from "@/sections/ClientStrip";
import Contact from "@/sections/Contact";
import Experience from "@/sections/Experience";
import Hero from "@/sections/Hero";
import ProjectLineup from "@/sections/ProjectLineup";
import TechStack from "@/sections/TechStack";
import { roleProfileNavItems } from "@/lib/roleProfilePage";

export interface RoleProfileHomeProps {
  readonly id: RoleProfileId;
}

export default function RoleProfileHome({ id }: RoleProfileHomeProps) {
  const roleProfile: RoleProfile = roleProfiles[id];
  return (
    <>
      <NavBar items={roleProfileNavItems(id)} homeHref={`${roleProfile.path}#about`} languageSwitch={false} />
      <main id="main">
        <Hero roleProfile={roleProfile} />
        <ClientStrip />
        <ProjectLineup roleProfile={roleProfile} />
        <Experience roleProfile={roleProfile} />
        <TechStack />
        <Contact />
      </main>
      <Footer currentDiscipline={roleProfile.footerDiscipline} counterpartHref={roleProfile.footerCounterpartHref} />
    </>
  );
}
