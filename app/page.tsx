import { siteContent } from "@/data/site-content";
import { FloatingAssistant } from "@/components/assistant/floating-assistant";
import { BentoHomeSection } from "@/sections/bento-home-section";

export default function Home() {
  return (
    <>
      <BentoHomeSection content={siteContent} />
      <FloatingAssistant content={siteContent} />
    </>
  );
}
