import type { SystemStatus } from '../types/site';
import { SiteFooter } from '../components/layout/SiteFooter';
import { SiteHeader } from '../components/layout/SiteHeader';
import { ArchiveSection } from '../components/sections/ArchiveSection';
import { DomainsSection } from '../components/sections/DomainsSection';
// import { FeaturedProjectSection } from '../components/sections/FeaturedProjectSection';
import { HeroSection } from '../components/sections/HeroSection';
import { MetricsSection } from '../components/sections/MetricsSection';
import { PhilosophySection } from '../components/sections/PhilosophySection';
import { SectionDivider } from '../components/ui/SectionDivider';

type HomePageProps = {
  status: SystemStatus;
};

export function HomePage({ status }: HomePageProps) {
  return (
    <div className="min-h-screen bg-bg-base text-text-main">
      <SiteHeader status={status} />

      <main>
        <HeroSection />
        <DomainsSection />
        <SectionDivider />
        {/* <FeaturedProjectSection /> */}
        <ArchiveSection />
        <MetricsSection />
        <PhilosophySection />
      </main>

      <SiteFooter />
    </div>
  );
}
