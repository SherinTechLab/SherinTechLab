import type { ReactNode } from 'react';

interface PremiumButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'underline-fill' | 'solid-glow';
  size?: 'nav' | 'hero';
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
}

/**
 * Editorial Curtain-Fill Premium Button inspired by the Ocellus Labs video:
 * - "underline-fill": Crisp transparent architectural surface with a bottom hairline rule at rest,
 *   wiping upward into a rich solid obsidian/gold fill on hover.
 * - "solid-glow": High-intent glowing primary pill/CTA with subtle amber illumination and hover lift.
 */
export function PremiumButton({
  children,
  onClick,
  href,
  variant = 'underline-fill',
  size = 'nav',
  type = 'button',
  disabled = false,
  className = '',
}: PremiumButtonProps) {
  const sizeClasses =
    size === 'nav'
      ? 'h-10 sm:h-11 px-4 sm:px-5 text-[0.8rem] sm:text-[0.84rem]'
      : 'h-[54px] px-7 text-[0.94rem]';

  if (variant === 'underline-fill') {
    const sharedClasses = `group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-[#141311]/15 dark:border-[#E9B25E]/35 bg-[#FAF7F2]/60 dark:bg-[#14151B]/70 font-semibold tracking-[0.02em] text-[#141311] dark:text-[#F8DCA6] whitespace-nowrap shrink-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#141311] dark:hover:border-[#E9B25E] hover:shadow-[0_12px_28px_-10px_rgba(20,19,17,0.35)] dark:hover:shadow-[0_12px_30px_-10px_rgba(233,178,94,0.55)] active:translate-y-0 cursor-pointer ${sizeClasses} ${className}`;

    const inner = (
      <>
        {/* Bottom hairline bar at rest that sweeps upward to fill the entire button on hover */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[2px] bg-[#141311] dark:bg-gradient-to-r dark:from-[#E9B25E] dark:via-[#F8DCA6] dark:to-[#E9B25E] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:h-full"
        />
        {/* Subtle warm gold sheen sweep on hover */}
        <span
          aria-hidden="true"
          className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#E9B25E]/20 dark:via-white/25 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full"
        />
        <span className="relative z-10 flex items-center gap-2 transition-colors duration-300 group-hover:text-[#FAF7F2] dark:group-hover:text-[#1B1305]">
          {children}
        </span>
      </>
    );

    if (href) {
      return (
        <a href={href} className={sharedClasses}>
          {inner}
        </a>
      );
    }

    return (
      <button type={type} onClick={onClick} disabled={disabled} className={sharedClasses}>
        {inner}
      </button>
    );
  }

  const solidClasses = `group relative inline-flex items-center justify-center overflow-hidden rounded-full font-semibold tracking-[-0.01em] whitespace-nowrap shrink-0 text-[#FAF7F2] dark:text-[#1B1305] bg-[#141311] dark:bg-gradient-to-b dark:from-[#F6D49B] dark:via-[#E9B25E] dark:to-[#D69B47] border border-[#141311] dark:border-[#E9B25E]/60 shadow-[0_12px_30px_-10px_rgba(20,19,17,0.45),0_0_0_1px_rgba(181,128,46,0.25)] dark:shadow-[0_1px_0_rgba(255,255,255,0.38)_inset,0_12px_32px_-10px_rgba(233,178,94,0.8)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-10px_rgba(154,104,28,0.45)] dark:hover:shadow-[0_1px_0_rgba(255,255,255,0.48)_inset,0_18px_38px_-10px_rgba(233,178,94,0.95)] active:translate-y-0 cursor-pointer ${sizeClasses} ${className}`;

  const solidInner = (
    <>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0 bg-gradient-to-t from-[#9A681C]/35 to-[#C68B30]/20 dark:from-white/20 dark:to-transparent transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:h-full"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#F8DCA6]/25 dark:via-white/30 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full"
      />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  );

  if (href) {
    return (
      <a href={href} className={solidClasses}>
        {solidInner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={solidClasses}>
      {solidInner}
    </button>
  );
}
