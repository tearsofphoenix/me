import { networkItems } from '../../data/siteContent';
import { BrandMark } from '../ui/BrandMark';

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="border-t border-gold/20 bg-bg-surface px-[5%] pb-8 pt-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-16 grid gap-12 lg:grid-cols-[1fr_2fr_1fr]">
          <div>
            <BrandMark compact />
            <p className="mt-6 max-w-xs font-sans text-[0.65rem] uppercase tracking-[0.25em] text-text-muted">
              Independent software architecture and applied physics research facility.
            </p>
          </div>

          <div className="flex items-center justify-center">
            <div className="text-center">
              <span className="block font-sans text-[0.65rem] uppercase tracking-[0.25em] text-text-muted">
                Primary Node
              </span>
              <a
                href="mailto:i@pandacat.ai"
                className="mt-2 inline-block font-serif text-2xl italic text-text-main transition hover:text-gold"
              >
                i@pandacat.ai
              </a>
            </div>
          </div>

          <div className="lg:text-right">
            <h2 className="mb-6 font-serif text-2xl text-text-main">Network</h2>
            <ul className="space-y-3">
              {networkItems.map((item, index) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="font-sans text-sm text-text-muted transition hover:text-gold"
                  >
                    <span className="mr-2 font-mono text-xs text-text-muted">
                      {String(index + 1).padStart(2, '0')}.
                    </span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/5 pt-8 text-center lg:flex-row lg:items-center lg:justify-between">
          <span className="font-sans text-[0.65rem] uppercase tracking-[0.25em] text-text-muted">
            © 2026 Panda Intelligence. All rights reserved.
          </span>
          <span className="font-mono text-xs text-text-muted">SYS.STAT: ONLINE // V.0.0.01</span>
        </div>
      </div>
    </footer>
  );
}
