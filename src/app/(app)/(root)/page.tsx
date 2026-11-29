import dayjs from "dayjs";
import type { ProfilePage as PageSchema, WithContext } from "schema-dts";

import { GithubCalendarSection } from "@/components/github-calendar-section";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionDivider } from "@/components/section-divider";
import { VelocityTicker } from "@/components/velocity-marquee";
import { USER } from "@/data/user";
import { About } from "@/features/profile/components/about";
import { Awards } from "@/features/profile/components/awards";
import { Blog } from "@/features/profile/components/blog";
import { Experiences } from "@/features/profile/components/experiences";
import { Overview } from "@/features/profile/components/overview";
import { ProfileCover } from "@/features/profile/components/profile-cover";
import { Projects } from "@/features/profile/components/projects";
import { SocialLinks } from "@/features/profile/components/social-links";
import { TeckStack } from "@/features/profile/components/teck-stack";

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getPageJsonLd()).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto space-y-10 pb-16 md:max-w-4xl">
        <ProfileCover />

        <VelocityTicker />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <ScrollReveal delay={0.05} className="h-full">
            <Overview />
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="h-full">
            <SocialLinks />
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.08}>
          <About />
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <TeckStack />
        </ScrollReveal>

        <SectionDivider index="01" label="Experience" />

        <ScrollReveal delay={0.08}>
          <Experiences />
        </ScrollReveal>

        <SectionDivider index="02" label="Selected Work" />

        <ScrollReveal delay={0.08}>
          <Projects />
        </ScrollReveal>

        <SectionDivider index="03" label="Journal" />

        <ScrollReveal delay={0.08}>
          <Blog />
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <Awards />
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <GithubCalendarSection />
        </ScrollReveal>
      </div>
    </>
  );
}

function getPageJsonLd(): WithContext<PageSchema> {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    dateCreated: dayjs(USER.dateCreated).toISOString(),
    dateModified: dayjs().toISOString(),
    mainEntity: {
      "@type": "Person",
      name: USER.displayName,
      identifier: USER.username,
      image: USER.avatar,
    },
  };
}
