import type { ReactNode } from "react";

import { siteContent } from "@/data/site-content";
import { SiteHeader } from "@/components/navigation/site-header";
import { FloatingAssistant } from "@/components/assistant/floating-assistant";
import { AmbientBackground } from "@/components/visual/ambient-background";
import { SiteFooter } from "@/sections/site-footer";

type SiteShellProps = {
  children: ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  return (
    <div className="layout-shell">
      <AmbientBackground />
      <SiteHeader
        items={siteContent.navigation}
        name={siteContent.profile.name}
        resumeHref={siteContent.profile.resumeHref}
        title={siteContent.profile.title}
      />
      <main>{children}</main>
      <FloatingAssistant content={siteContent} />
      <SiteFooter navigation={siteContent.navigation} profile={siteContent.profile} />
    </div>
  );
}
