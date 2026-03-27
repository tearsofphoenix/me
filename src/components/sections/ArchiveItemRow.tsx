import type { ArchiveItem } from '../../types/site';

type ArchiveItemRowProps = {
  item: ArchiveItem;
};

export function ArchiveItemRow({ item }: ArchiveItemRowProps) {
  return (
    <a
      href={item.href}
      className="group flex flex-col gap-4 text-left no-underline md:flex-row md:items-baseline md:gap-4"
    >
      <span className="font-serif text-2xl text-text-main transition group-hover:text-gold md:text-[1.35rem] md:group-hover:italic">
        {item.title}
      </span>
      <span className="hidden flex-1 border-b border-dotted border-white/15 md:block" />
      <div className="flex items-center gap-4">
        <span className="font-mono text-xs text-text-muted">{item.date}</span>
        <span className="rounded-sm border border-gold/20 px-2 py-1 font-sans text-[0.6rem] uppercase tracking-[0.1em] text-gold">
          {item.type}
        </span>
      </div>
    </a>
  );
}
