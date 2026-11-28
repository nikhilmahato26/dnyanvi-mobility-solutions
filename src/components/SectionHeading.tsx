interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  theme = 'light',
  className = '',
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div
      className={`${
        isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl text-left'
      } ${className}`}
    >
      <div
        className={`mb-3 inline-flex items-center gap-3 ${
          isCenter ? 'justify-center' : 'justify-start'
        }`}
      >
        <span className="h-px w-8 bg-[#AF702C]" aria-hidden="true" />
        <span
          className={`text-[11px] font-bold uppercase tracking-[0.24em] ${
            isDark ? 'text-[#DC9D55]' : 'text-[#AF702C]'
          }`}
        >
          {eyebrow}
        </span>
        {isCenter && <span className="h-px w-8 bg-[#AF702C]" aria-hidden="true" />}
      </div>

      <h2
        className={`font-serif text-3xl font-semibold leading-[1.18] tracking-tight sm:text-4xl lg:text-[2.65rem] ${
          isDark ? 'text-white' : 'text-[#061727]'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-[1.0625rem] ${
            isDark ? 'text-slate-300' : 'text-[#4C5A69]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
