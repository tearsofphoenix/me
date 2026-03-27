type BrandMarkProps = {
  compact?: boolean;
};

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <div
      className={`flex items-center gap-2 text-text-main ${
        compact ? 'justify-start' : 'justify-center'
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-gold">
        <path d="M12 2L2 22h20L12 2zm0 4.5l6.5 13h-13L12 6.5z" />
      </svg>
      <span className="font-serif text-[1.8rem] tracking-[0.1em]">I. Liu</span>
    </div>
  );
}
