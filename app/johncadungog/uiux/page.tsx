import { SiteShell } from "@/components/layout/site-shell";
import { siteContent } from "@/data/site-content";
import { UiUxDesignerPage } from "@/sections/uiux-designer-page";

export default function JohnUiUxRoute() {
  return (
    <SiteShell>
      <UiUxDesignerPage content={siteContent} />
    </SiteShell>
  );
}
