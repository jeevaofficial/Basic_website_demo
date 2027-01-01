interface BrandMarkProps {
  variant?: 'header' | 'footer';
}

export function BrandMark({ variant = 'header' }: BrandMarkProps) {
  const isFooter = variant === 'footer';
  return (
    <div
      className={
        isFooter
          ? 'w-9 h-9 rounded-sm bg-light-surface-container-lowest text-light-primary flex items-center justify-center shrink-0'
          : 'w-10 h-10 rounded-sm bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0 transition-transform duration-150 ease-out group-hover:scale-105'
      }
    >
      <svg
        width={isFooter ? 20 : 22}
        height={isFooter ? 20 : 22}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3v3" />
        <path d="M5.6 5.6l2.1 2.1" />
        <path d="M18.4 5.6l-2.1 2.1" />
        <path d="M8 14a4 4 0 1 1 8 0c0 1.8-1.2 3-2 4H10c-.8-1-2-2.2-2-4z" />
        <path d="M10 21h4" />
      </svg>
    </div>
  );
}
