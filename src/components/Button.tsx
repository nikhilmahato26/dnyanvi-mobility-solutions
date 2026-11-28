import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'navy' | 'outline' | 'outlineLight' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsAnchor = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#AF702C] text-white hover:bg-[#8D5313] border border-[#AF702C] hover:border-[#8D5313] shadow-sm hover:shadow-md',
  navy:
    'bg-[#061727] text-white hover:bg-[#0E243A] border border-[#061727] hover:border-[#0E243A] shadow-sm hover:shadow-md',
  outline:
    'bg-transparent text-[#061727] border border-[#061727]/25 hover:border-[#AF702C] hover:text-[#AF702C] hover:bg-[#AF702C]/5',
  outlineLight:
    'bg-white/5 text-white border border-white/35 hover:border-[#DC9D55] hover:bg-[#AF702C]/20 backdrop-blur-xs',
  ghost:
    'bg-transparent text-[#061727] hover:text-[#AF702C] hover:bg-[#061727]/5 border border-transparent',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-xs tracking-[0.12em]',
  md: 'min-h-[44px] px-5 py-2.5 text-xs tracking-[0.14em]',
  lg: 'min-h-[48px] px-7 py-3.5 text-xs sm:text-sm tracking-[0.15em]',
};

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    children,
    className = '',
    leftIcon,
    rightIcon,
    ...rest
  } = props;

  const baseClass = [
    'inline-flex items-center justify-center gap-2 rounded-[4px] font-semibold uppercase',
    'transition-all duration-200 cursor-pointer select-none whitespace-nowrap',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#AF702C]',
    'disabled:opacity-60 disabled:cursor-not-allowed',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ].join(' ');

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest as ButtonAsAnchor;
    return (
      <a href={href} className={baseClass} {...anchorProps}>
        {leftIcon}
        <span>{children}</span>
        {rightIcon}
      </a>
    );
  }

  const buttonProps = rest as ButtonAsButton;
  return (
    <button type={buttonProps.type ?? 'button'} className={baseClass} {...buttonProps}>
      {leftIcon}
      <span>{children}</span>
      {rightIcon}
    </button>
  );
}
