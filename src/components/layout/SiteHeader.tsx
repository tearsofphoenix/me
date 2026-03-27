import { navigationItems } from '../../data/siteContent';
import type { SystemStatus } from '../../types/site';
import { BrandMark } from '../ui/BrandMark';

type SiteHeaderProps = {
  status: SystemStatus;
};

export function SiteHeader({ status }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-gold/20 bg-bg-base/85 py-4 backdrop-blur">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-[5%] lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-1">
          <span className="font-sans text-[0.65rem] uppercase tracking-[0.25em] text-text-muted">
            Company Coordinates
          </span>
          <span className="font-mono text-xs text-text-muted">50°45'32.04&quot;N, 2°4'28.92&quot;W</span>
        </div>

        <BrandMark />

        <div className="flex flex-col items-start gap-4 lg:items-end">
          <nav className="flex flex-wrap items-center gap-6">
            {navigationItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-sans text-[0.7rem] uppercase tracking-[0.15em] text-text-main transition hover:text-gold"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="inline-flex items-center gap-3 rounded-full border border-gold/20 px-4 py-2 text-[0.65rem] uppercase tracking-[0.2em] text-text-muted">
            <span className="h-2 w-2 rounded-full bg-gold shadow-[0_0_18px_rgba(196,164,124,0.8)]" />
            <span>{status.runtime}</span>
            <span className="text-gold">{status.status}</span>
            <span>{status.location}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
