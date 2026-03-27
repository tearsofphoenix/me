type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  centered?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  centered = true,
}: SectionHeadingProps) {
  return (
    <div className={centered ? 'text-center' : ''}>
      <span className="font-sans text-[0.65rem] uppercase tracking-[0.25em] text-gold">
        {eyebrow}
      </span>
      <h2 className="mt-2 font-serif text-4xl text-text-main md:text-5xl">{title}</h2>
    </div>
  );
}
