import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import type { FreeContentCardConfig } from '../config/profile';
import { resolveLinkTarget } from '../utils/links';

interface FreeContentCardProps {
  item: FreeContentCardConfig;
  index?: number;
  onUnconfiguredLink: (label: string) => void;
}

export function FreeContentCard({
  item,
  index = 0,
  onUnconfiguredLink,
}: FreeContentCardProps) {
  const [imageError, setImageError] = useState(false);

  const target = resolveLinkTarget({ url: item.url });
  const accessibleName = `${item.title} — ${item.buttonLabel}`;

  const beamDelay = index % 2 === 0 ? 'beam-delay-1' : 'beam-delay-2';
  const sheenDelay = index % 2 === 0 ? 'btn-sheen-delay-1' : 'btn-sheen-delay-2';

  const wrapperClasses =
    'group relative overflow-hidden rounded-[22px] bg-white/12 p-[1.5px] shadow-[0_16px_42px_-20px_rgba(0,0,0,0.92),0_0_38px_-18px_rgba(233,184,63,0.28)] transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_20px_48px_-18px_rgba(0,0,0,0.96),0_0_46px_-14px_rgba(233,184,63,0.42)]';

  const innerClasses =
    'relative block min-h-[146px] w-full overflow-hidden rounded-[20.5px] bg-[#09090b] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9B83F] sm:min-h-[164px]';

  const content = (
    <>
      {/* Foto real enviada pelo usuário posicionada à direita */}
      {!imageError && item.imageUrl && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-[68%] overflow-hidden sm:w-[66%]"
        >
          <img
            src={item.imageUrl}
            alt={item.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            style={{ objectPosition: item.imagePosition ?? 'center' }}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        </div>
      )}

      {/* Scrim escuro suave à esquerda para máxima legibilidade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070709] from-26% via-[#070709]/76 via-44% to-transparent sm:from-28% sm:via-42%"
      />

      {/* Vinheta sutil para integrar a imagem à estética dark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/45 via-transparent to-[#070709]/25"
      />

      {/* Blur amarelo sutil dentro do card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -left-10 h-32 w-36 rounded-full bg-[#E9B83F]/14 blur-3xl"
      />

      {/* Apenas o título ("Meu Instagram" / "Meu TikTok") e o botão "ACESSAR AGORA" */}
      <div className="relative z-10 flex min-h-[146px] max-w-[66%] flex-col items-start justify-center px-5 py-6 sm:min-h-[164px] sm:max-w-[58%] sm:px-7">
        <h3 className="font-display text-[21px] leading-[1.2] font-bold tracking-[0.005em] text-white sm:text-[24px]">
          {item.title}
        </h3>

        <span
          className={`btn-sheen btn-sheen-subtle ${sheenDelay} mt-5 inline-flex min-h-[44px] items-center gap-3 rounded-full border border-[#E9B83F]/55 bg-[#120f08]/92 py-1.5 pr-1.5 pl-4.5 transition duration-200 group-hover:border-[#E9B83F]/90 group-hover:bg-[#1b150a] sm:gap-3.5 sm:pl-5`}
        >
          <span className="relative z-10 whitespace-nowrap font-display text-[11.5px] font-bold tracking-[0.07em] text-[#f0cb66] uppercase sm:text-[12px]">
            {item.buttonLabel}
          </span>
          <span
            aria-hidden="true"
            className="bg-gold-cta-group relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#090703] transition-transform duration-200 group-hover:scale-105"
          >
            <ArrowRight className="h-[16px] w-[16px] transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </span>
      </div>
    </>
  );

  return (
    <div className={wrapperClasses}>
      {/* Luzinhas douradas percorrendo a borda do card */}
      <div
        aria-hidden="true"
        className={`card-border-beam card-border-beam-soft ${beamDelay}`}
      />

      {target.configured && target.href ? (
        <a
          href={target.href}
          target={target.isExternalWeb ? '_blank' : undefined}
          rel={target.isExternalWeb ? 'noopener noreferrer' : undefined}
          aria-label={accessibleName}
          className={innerClasses}
        >
          {content}
        </a>
      ) : (
        <button
          type="button"
          onClick={() => onUnconfiguredLink(item.title)}
          aria-label={accessibleName}
          className={innerClasses}
        >
          {content}
        </button>
      )}
    </div>
  );
}
