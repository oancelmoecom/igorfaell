import { useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from './config/profile';
import { FreeContentCard } from './components/FreeContentCard';
import { NoticeToast } from './components/NoticeToast';
import { OfferCard } from './components/OfferCard';
import { ProfileHeader } from './components/ProfileHeader';
import { SiteFooter } from './components/SiteFooter';

export default function App() {
  const [noticeMessage, setNoticeMessage] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleUnconfiguredLink = (label: string) => {
    setNoticeMessage(
      `O link de "${label}" ainda não está disponível. Em breve você poderá acessar por aqui.`
    );
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setNoticeMessage(null);
      timerRef.current = null;
    }, 4500);
  };

  const handleDismissNotice = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setNoticeMessage(null);
  };

  return (
    <div className="relative min-h-svh w-full overflow-x-clip bg-[#050505] text-white">
      {/* Blurs amarelos/dourados espalhados suavemente por todo o site */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        {/* Topo atrás do perfil */}
        <div className="absolute -top-36 left-1/2 h-[440px] w-[660px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(233,184,63,0.2)_0%,rgba(233,184,63,0.06)_45%,transparent_72%)] blur-3xl" />
        {/* Lateral superior esquerda */}
        <div className="absolute top-[22%] -left-28 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(233,184,63,0.14)_0%,rgba(233,184,63,0.03)_50%,transparent_75%)] blur-3xl sm:left-[12%]" />
        {/* Lateral direita central */}
        <div className="absolute top-[44%] -right-28 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(244,207,106,0.13)_0%,rgba(233,184,63,0.03)_52%,transparent_76%)] blur-3xl sm:right-[10%]" />
        {/* Centro difuso atrás dos cards */}
        <div className="absolute top-[52%] left-1/2 h-[540px] w-[540px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(233,184,63,0.09)_0%,transparent_65%)] blur-3xl" />
        {/* Inferior esquerda perto dos conteúdos gratuitos */}
        <div className="absolute bottom-[8%] -left-24 h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(233,184,63,0.12)_0%,rgba(233,184,63,0.02)_52%,transparent_76%)] blur-3xl sm:left-[18%]" />
        {/* Base atrás do rodapé */}
        <div className="absolute -bottom-24 left-1/2 h-[260px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(233,184,63,0.13)_0%,transparent_70%)] blur-3xl" />
      </div>

      {/* Coluna centralizada responsiva */}
      <main className="relative z-10 mx-auto w-full max-w-[390px] px-5 min-[380px]:px-[27px] sm:max-w-[500px] sm:px-6">
        <ProfileHeader
          profile={SITE_CONFIG.profile}
          onUnconfiguredLink={handleUnconfiguredLink}
        />

        {/* Seção principal — Comece do zero */}
        <section aria-labelledby="offers-heading">
          <h2
            id="offers-heading"
            className="animate-reveal delay-1 mb-5 text-center font-display text-[17px] font-semibold tracking-[0.005em] text-[#E9B83F] sm:text-[18px]"
          >
            {SITE_CONFIG.sections.offersTitle}
          </h2>

          <div className="flex flex-col gap-4 sm:gap-5">
            {SITE_CONFIG.offerCards.map((card, index) => (
              <OfferCard
                key={card.id}
                card={card}
                index={index}
                onUnconfiguredLink={handleUnconfiguredLink}
              />
            ))}
          </div>
        </section>

        {/* Divisória sutil entre seções */}
        <div
          aria-hidden="true"
          className="mx-auto my-10 h-px w-24 bg-gradient-to-r from-transparent via-[#E9B83F]/35 to-transparent sm:my-11"
        />

        {/* Seção — Instagram e TikTok */}
        <section
          aria-labelledby="free-content-heading"
          className="animate-reveal delay-4"
        >
          <h2
            id="free-content-heading"
            className="mb-5 text-center font-display text-[17px] font-semibold tracking-[0.005em] text-white/95 sm:text-[18px]"
          >
            {SITE_CONFIG.sections.freeContentTitle}
          </h2>

          <div className="flex flex-col gap-4">
            {SITE_CONFIG.freeContentCards.map((item, index) => (
              <FreeContentCard
                key={item.id}
                item={item}
                index={index}
                onUnconfiguredLink={handleUnconfiguredLink}
              />
            ))}
          </div>
        </section>

        <SiteFooter footer={SITE_CONFIG.footer} />
      </main>

      <NoticeToast message={noticeMessage} onDismiss={handleDismissNotice} />
    </div>
  );
}
