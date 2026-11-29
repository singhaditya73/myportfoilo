import { Analytics } from "@vercel/analytics/next";

import { CursorGlow } from "@/components/cursor-glow";
import { CustomCursor } from "@/components/custom-cursor";
import { KineticBackground } from "@/components/kinetic-background";
import { PreloaderCurtain } from "@/components/preloader-curtain";
import { ScrollTop } from "@/components/scroll-top";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PreloaderCurtain />
      <KineticBackground />
      <CursorGlow />
      <CustomCursor />
      <SiteHeader />
      <main className="relative z-10 max-w-screen overflow-x-hidden px-2">
        {children}
      </main>
      <SiteFooter />
      <ScrollTop />
      <Analytics />
    </>
  );
}
