import { SiteShell } from "@/components/layout/site-shell";
import { siteContent } from "@/data/site-content";
import { ContactSection } from "@/sections/contact-section";
import { HeroSection } from "@/sections/hero-section";
import { HomeExperienceSection } from "@/sections/home-experience-section";

export default function Home() {
  return (
    <SiteShell>
      <HeroSection hero={siteContent.hero} profile={siteContent.profile} />
      <HomeExperienceSection content={siteContent} />
      <ContactSection contact={siteContent.contact} profile={siteContent.profile} />
    </SiteShell>
  );
}
