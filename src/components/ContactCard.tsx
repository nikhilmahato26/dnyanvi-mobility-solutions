import type { ReactNode } from 'react';

interface ContactCardProps {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  actionLabel?: string;
}

export function ContactCard({
  icon,
  label,
  value,
  href,
  external = false,
  actionLabel,
}: ContactCardProps) {
  return (
    <div className="group flex h-full flex-col justify-between rounded-[4px] border border-[#061727]/10 bg-white p-6 shadow-[0_2px_16px_rgba(6,23,39,0.04)] transition-all duration-300 hover:border-[#AF702C]/45 hover:shadow-[0_10px_28px_rgba(6,23,39,0.08)]">
      <div>
        <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-[4px] bg-[#061727] text-[#DC9D55] transition-colors group-hover:bg-[#AF702C] group-hover:text-white">
          {icon}
        </div>
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#AF702C]">
          {label}
        </p>
        <p className="mt-2 break-words text-base font-semibold leading-snug text-[#061727]">
          {value}
        </p>
      </div>

      {href && actionLabel && (
        <a
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#AF702C] transition-colors hover:text-[#8D5313]"
        >
          <span>{actionLabel}</span>
          <span aria-hidden="true">→</span>
        </a>
      )}
    </div>
  );
}
