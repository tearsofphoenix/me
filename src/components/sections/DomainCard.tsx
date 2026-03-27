import type { DomainIcon, DomainItem } from '../../types/site';

function DomainIconGraphic({ icon }: { icon: DomainIcon }) {
  if (icon === 'crosshair') {
    return (
      <>
        <path d="M12 3v18m-9-9h18M6.3 6.3l11.4 11.4M6.3 17.7l11.4-11.4" />
        <circle cx="12" cy="12" r="3" />
      </>
    );
  }

  if (icon === 'blueprint') {
    return (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M8 12h8m-4-4v8" />
      </>
    );
  }

  return <path d="M4 12s3-4 8-4 8 4 8 4m-16 4s3-4 8-4 8 4 8 4" />;
}

type DomainCardProps = {
  item: DomainItem;
};

export function DomainCard({ item }: DomainCardProps) {
  return (
    <a
      href={item.href}
      className="group relative block border border-white/5 bg-bg-surface px-8 py-12 text-center transition duration-300 hover:-translate-y-1.5 hover:bg-bg-elevated"
    >
      <div className="pointer-events-none absolute inset-2 border border-gold/20 transition duration-300 group-hover:inset-1.5 group-hover:border-gold/40" />
      <div className="relative z-10">
        <div className="mx-auto mb-6 h-12 w-12 text-gold">
          <svg viewBox="0 0 24 24" className="h-full w-full fill-none stroke-current stroke-[1]">
            <DomainIconGraphic icon={item.icon} />
          </svg>
        </div>

        <h3 className="mb-4 font-serif text-3xl text-text-main">{item.title}</h3>
        <p className="mb-8 font-sans text-sm leading-7 text-text-muted">{item.description}</p>

        <span className="inline-flex items-center gap-2 font-sans text-[0.6rem] uppercase tracking-[0.2em] text-gold">
          {item.linkText}
          <span>→</span>
        </span>
      </div>
    </a>
  );
}
