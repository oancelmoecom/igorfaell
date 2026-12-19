import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import type { OfferCardConfig } from '../config/profile';
import { resolveLinkTarget } from '../utils/links';
import { WhatsAppIcon } from './BrandIcons';

interface OfferCardProps {
  card: OfferCardConfig;
  index: number;
  onUnconfiguredLink: (label: string) => void;
}

const DELAY_CLASSES = ['delay-2', 'delay-3', 'delay-4'];

export function OfferCard({ card, index, onUnconfiguredLink }: OfferCardProps) {
  const [imageError, setImageError] = useState(false);

  const target = resolveLinkTarget({
    url: card.url,
    whatsappNumber: card.whatsappNumber,
    whatsappMessage: card.whatsappMessage,
  });

  const delayClass = DELAY_CLASSES[index] ?? 'delay-2';
  const fullAccessibleName = `${card.kicker} ${card.titlePrefix}${card.titleHighlight}${card.titleSuffix ?? ''} ${card.buttonLabel}`;

  const wrapperClasses = [
    'animate-reveal group relative rounded-[22px] bg-[#E9B83F]/22 p-[1.5px] overflow-hidden shadow-[0_18px_48px_-18px_rgba(0,0,0,0.95),0_0_52px_-16px_rgba(233,184,63,0.42)] transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_22px_56px_-16px_rgba(0,0,0,0.98),0_0_64px_-12px_rgba(233,184,63,0.55)]',
    delayClass,
  ].join(' ');

  const innerClasses =
    'relative block w-full overflow-hidden rounded-[20.5px] bg-[#080807] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9B83F]';

  const cardContent = (
    <>
      {/* Foto real enviada pelo usuário posicionada à direita */}
      {!imageError && card.imageUrl && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-[56%] overflow-hidden sm:w-[52%]"
        >
          <img
            src={card.imageUrl}
            alt={card.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            style={{ objectPosition: card.imagePosition ?? 'center' }}
            className="h-full w-full scale-[1.18] object-cover transition duration-300 group-hover:scale-[1.22]"
          />
        </div>
      )}

      {/* Degradê suave escuro garantindo leitura nítida do texto à esquerda e transição limpa para a foto */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070706] from-45% via-[#070706]/78 via-60% to-transparent sm:from-49% sm:via-64%"
      />

      {/* Vinheta sutil superior/inferior para fundir a foto ao estilo dark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070706]/55 via-transparent to-[#070706]/35"
      />

      {/* Blur amarelo sutil dentro do card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-14 -left-10 h-44 w-44 rounded-full bg-[#E9B83F]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-[18%] h-40 w-56 rounded-full bg-[#E9B83F]/14 blur-3xl"
      />

      {/* Conteúdo textual e botão à esquerda (fiel à referência) */}
      <div className="relative z-10 flex max-w-[70%] flex-col items-start py-7 pr-2 pl-5 sm:max-w-[63%] sm:px-7 sm:py-8">
        <span className="font-display text-[11px] font-semibold tracking-[0.16em] text-[#E9B83F] uppercase">
          {card.kicker}
        </span>

        <h3 className="mt-2.5 font-display text-[20px] leading-[1.24] font-bold tracking-[0.005em] text-white [text-wrap:balance] sm:text-[23px]">
          {card.titlePrefix}
          <span className="text-gold-gradient">{card.titleHighlight}</span>
          {card.titleSuffix}
        </h3>

        <p className="mt-3 text-[13.5px] leading-[1.52] text-white/80 sm:text-[14.5px]">
          {card.descriptionPrefix}
          <strong className="font-semibold text-white">{card.descriptionHighlight}</strong>
        </p>

        {/* Botão pílula dourado compacto com reflexo animado passando */}
        <span className="bg-gold-cta-group btn-sheen mt-6 inline-flex min-h-[46px] items-center gap-3.5 rounded-full py-1.5 pr-1.5 pl-5 shadow-[0_6px_26px_-6px_rgba(233,184,63,0.68)] transition duration-200 group-hover:shadow-[0_8px_32px_-4px_rgba(233,184,63,0.85)] sm:pl-6">
          <span className="relative z-10 whitespace-nowrap font-display text-[12px] font-extrabold tracking-[0.07em] text-[#090703] uppercase sm:text-[12.5px]">
            {card.buttonLabel}
          </span>
          <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#090703] text-[#E9B83F] transition-transform duration-200 group-hover:scale-105 sm:h-9 sm:w-9">
            {card.buttonIcon === 'whatsapp' ? (
              <WhatsAppIcon className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]" />
            ) : (
              <ArrowRight className="h-[16px] w-[16px] sm:h-[17px] sm:w-[17px]" />
            )}
          </span>
        </span>
      </div>
    </>
  );

  return (
    <div className={wrapperClasses}>
      {/* Luzinhas douradas percorrendo a borda do card */}
      <div aria-hidden="true" className="card-border-beam" />

      {target.configured && target.href ? (
        <a
          href={target.href}
          target={target.isExternalWeb ? '_blank' : undefined}
          rel={target.isExternalWeb ? 'noopener noreferrer' : undefined}
          aria-label={fullAccessibleName}
          className={innerClasses}
        >
          {cardContent}
        </a>
      ) : (
        <button
          type="button"
          onClick={() => onUnconfiguredLink(card.kicker)}
          aria-label={fullAccessibleName}
          className={innerClasses}
        >
          {cardContent}
        </button>
      )}
    </div>
  );
}
