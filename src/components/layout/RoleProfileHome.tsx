import { navContact, navLinks, roleProfiles, type NavLink, type RoleProfileId } from "@/constants";
import Footer from "@/components/layout/Footer";
import NavBar from "@/components/layout/NavBar";
import ClientStrip from "@/sections/ClientStrip";
import Contact from "@/sections/Contact";
import Experience from "@/sections/Experience";
import Hero from "@/sections/Hero";
import ProjectLineup from "@/sections/ProjectLineup";
import TechStack from "@/sections/TechStack";

export interface RoleProfileHomeProps {
  readonly id: RoleProfileId;
}

function onPath(path: string, link: NavLink): NavLink {
  return { name: link.name, link: link.link.replace("/#", `${path}#`) };
}

export default function RoleProfileHome({ id }: RoleProfileHomeProps) {
  const roleProfile = roleProfiles[id];
  const navItems = [...navLinks, navContact].map((link) => onPath(roleProfile.path, link));
  return (
    <>
      <NavBar items={navItems} homeHref={`${roleProfile.path}#about`} languageSwitch={false} />
      <main id="main">
        <Hero roleProfile={roleProfile} />
        <ClientStrip />
        <ProjectLineup roleProfile={roleProfile} />
        <Experience />
        <TechStack roleProfile={roleProfile} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
