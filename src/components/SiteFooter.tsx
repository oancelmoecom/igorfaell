import type { SiteConfig } from '../config/profile';

interface SiteFooterProps {
  footer: SiteConfig['footer'];
}

export function SiteFooter({ footer }: SiteFooterProps) {
  return (
    <footer className="animate-reveal delay-6 mt-14 pb-12 text-center sm:mt-16">
      <p className="text-gold-gradient font-display text-[17px] font-extrabold tracking-[0.26em] uppercase">
        {footer.brandName}
      </p>

      <div
        aria-hidden="true"
        className="mx-auto my-5 h-px w-full bg-gradient-to-r from-transparent via-[#E9B83F]/30 to-transparent"
      />

      <p className="text-[12px] tracking-[0.02em] text-white/45">
        © {footer.year} {footer.brandName}. {footer.rightsText}
      </p>
    </footer>
  );
}
