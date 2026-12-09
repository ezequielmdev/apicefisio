import { Reveal } from './Reveal';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
}: SectionHeaderProps) {
  const isCentered = align === 'center';
  const isDark = theme === 'dark';

  return (
    <Reveal
      className={`${isCentered ? 'mx-auto text-center max-w-2xl' : 'max-w-2xl'}`}
    >
      <div
        className={`inline-flex items-center gap-2.5 mb-4 ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span
          className={`h-px w-7 ${isDark ? 'bg-apice-200/70' : 'bg-apice-800'}`}
          aria-hidden="true"
        />
        <span
          className={`text-xs font-semibold uppercase tracking-[0.18em] ${
            isDark ? 'text-apice-200' : 'text-apice-800'
          }`}
        >
          {eyebrow}
        </span>
      </div>

      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.15] tracking-tight ${
          isDark ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            isDark ? 'text-white/75' : 'text-muted'
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
