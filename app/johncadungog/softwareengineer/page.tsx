import { SiteShell } from "@/components/layout/site-shell";
import { siteContent } from "@/data/site-content";
import { SoftwareEngineerPage } from "@/sections/software-engineer-page";

export default function JohnSoftwareEngineerRoute() {
  return (
    <SiteShell>
      <SoftwareEngineerPage content={siteContent} />
    </SiteShell>
  );
}
