import { useState } from 'react';
import type { SiteConfig, SocialPlatform } from '../config/profile';
import { resolveLinkTarget } from '../utils/links';
import { InstagramIcon, TikTokIcon } from './BrandIcons';

interface ProfileHeaderProps {
  profile: SiteConfig['profile'];
  onUnconfiguredLink: (label: string) => void;
}

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? '')
    .join('')
    .toUpperCase();
}

function renderSocialIcon(platform: SocialPlatform) {
  if (platform === 'instagram') {
    return <InstagramIcon className="h-[19px] w-[19px]" />;
  }
  return <TikTokIcon className="h-[18px] w-[18px]" />;
}

export function ProfileHeader({ profile, onUnconfiguredLink }: ProfileHeaderProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <header className="animate-reveal flex flex-col items-center pt-12 pb-10 text-center sm:pt-16 sm:pb-12">
      {/* Avatar circular com borda dourada iluminada */}
      <div className="relative mb-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(233,184,63,0.34)_0%,rgba(233,184,63,0.08)_50%,transparent_75%)] blur-xl"
        />
        <div className="relative rounded-full bg-gradient-to-b from-[#f6d57a] via-[#e9b83f] to-[#6f5112] p-[2.5px] shadow-[0_0_32px_rgba(233,184,63,0.28)]">
          <div className="h-[116px] w-[116px] overflow-hidden rounded-full bg-[#0a0a0a] ring-2 ring-[#050505] sm:h-[124px] sm:w-[124px]">
            {!imageError && profile.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt={profile.avatarAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                style={{ objectPosition: profile.avatarPosition ?? '36% 42%' }}
                className="h-full w-full scale-[1.28] object-cover"
              />
            ) : (
              <div
                aria-label={profile.avatarAlt}
                className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_top,#1e180b_0%,#090807_100%)] font-display text-3xl font-bold tracking-wider text-[#E9B83F]"
              >
                {getInitials(profile.name)}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Nome principal */}
      <h1 className="font-display text-[26px] font-bold tracking-[0.12em] text-white sm:text-[29px]">
        {profile.name}
      </h1>

      {/* @ de usuário */}
      <p className="mt-1.5 text-[14px] font-medium tracking-[0.04em] text-[#E9B83F]/90">
        {profile.handle}
      </p>

      {/* Ícones sociais configuráveis */}
      {profile.socialLinks.length > 0 && (
        <div className="mt-6 flex items-center justify-center gap-3.5">
          {profile.socialLinks.map((social) => {
            const target = resolveLinkTarget({ url: social.url });
            const sharedClasses =
              'flex h-11 w-11 items-center justify-center rounded-full border border-[#E9B83F]/25 bg-[#0e0d0a] text-white/85 transition duration-200 hover:-translate-y-0.5 hover:border-[#E9B83F]/75 hover:bg-[#1a1509] hover:text-[#E9B83F] hover:shadow-[0_0_20px_rgba(233,184,63,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9B83F]';

            if (target.configured && target.href) {
              return (
                <a
                  key={social.id}
                  href={target.href}
                  target={target.isExternalWeb ? '_blank' : undefined}
                  rel={target.isExternalWeb ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  className={sharedClasses}
                >
                  {renderSocialIcon(social.platform)}
                </a>
              );
            }

            return (
              <button
                key={social.id}
                type="button"
                aria-label={social.label}
                onClick={() => onUnconfiguredLink(social.label)}
                className={sharedClasses}
              >
                {renderSocialIcon(social.platform)}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
