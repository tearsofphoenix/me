import type { PropsWithChildren } from 'react';

type ActionButtonProps = PropsWithChildren<{
  href?: string;
  onClick?: () => void;
  variant?: 'solid' | 'outline';
  className?: string;
}>;

const baseClassName =
  'inline-flex items-center justify-center border px-10 py-4 font-sans text-[0.65rem] uppercase tracking-[0.2em] transition duration-300';

export function ActionButton({
  href,
  onClick,
  variant = 'outline',
  className = '',
  children,
}: ActionButtonProps) {
  const variantClassName =
    variant === 'solid'
      ? 'border-transparent bg-text-main text-bg-base hover:bg-gold'
      : 'border-gold/20 bg-transparent text-text-main hover:border-gold hover:text-gold';

  const contentClassName = `${baseClassName} ${variantClassName} ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={contentClassName}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={contentClassName}>
      {children}
    </button>
  );
}
