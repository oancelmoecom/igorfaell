/**
 * ============================================================================
 * CONFIGURAÇÃO CENTRAL DA PÁGINA — EDITE AQUI TODOS OS DADOS E LINKS
 * ============================================================================
 *
 * Basta alterar os textos, imagens e URLs abaixo para personalizar toda a página.
 * Deixe `url: ''` (ou `whatsappNumber: ''`) para os links que ainda não foram definidos.
 * Quando um link estiver vazio, um aviso discreto será exibido ao visitante
 * em vez de direcionar para uma página quebrada.
 */

export type SocialPlatform = 'instagram' | 'tiktok';

export type OfferButtonIcon = 'whatsapp' | 'arrow';

export type SocialCardPlatform = 'instagram' | 'tiktok';

export interface SocialLinkConfig {
  id: string;
  platform: SocialPlatform;
  label: string;
  /** Ex: 'https://instagram.com/igorfaell_' */
  url: string;
}

export interface OfferCardConfig {
  id: string;
  kicker: string;
  /** Primeira parte do título (em branco) */
  titlePrefix: string;
  /** Trecho em destaque dourado no título */
  titleHighlight: string;
  /** Trecho final opcional do título (em branco, ex: '?') */
  titleSuffix?: string;
  /** Primeira parte da descrição (texto suave) */
  descriptionPrefix: string;
  /** Trecho final em destaque branco/negrito na descrição */
  descriptionHighlight: string;
  buttonLabel: string;
  buttonIcon: OfferButtonIcon;
  /** Foto exibida na lateral direita do card */
  imageUrl: string;
  imageAlt: string;
  /** Posição do recorte da foto (CSS object-position) */
  imagePosition?: string;
  /** URL direta de destino */
  url: string;
  /** Opcional: número com DDI e DDD (ex: '5511999999999') usado se `url` estiver vazio */
  whatsappNumber?: string;
  /** Opcional: mensagem inicial preenchida automaticamente no WhatsApp */
  whatsappMessage?: string;
}

export interface FreeContentCardConfig {
  id: string;
  platform: SocialCardPlatform;
  title: string;
  buttonLabel: string;
  /** Foto exibida na lateral direita do card */
  imageUrl: string;
  imageAlt: string;
  /** Posição do recorte da foto (CSS object-position) */
  imagePosition?: string;
  /** URL de destino do perfil */
  url: string;
}

export interface SiteConfig {
  profile: {
    name: string;
    handle: string;
    avatarUrl: string;
    avatarAlt: string;
    avatarPosition?: string;
    socialLinks: SocialLinkConfig[];
  };
  sections: {
    offersTitle: string;
    freeContentTitle: string;
  };
  /** Card principal */
  offerCards: OfferCardConfig[];
  /** Cards de redes (Instagram e TikTok) */
  freeContentCards: FreeContentCardConfig[];
  footer: {
    brandName: string;
    year: number;
    rightsText: string;
  };
}

export const SITE_CONFIG: SiteConfig = {
  profile: {
    name: 'IGOR RAFAEL',
    handle: '@igorfaell_',
    avatarUrl: '/assets/aistudio/IMG_9875.JPG_c74805e8.jpeg',
    avatarAlt: 'Foto de perfil de Igor Rafael',
    avatarPosition: '36% 42%',
    socialLinks: [
      {
        id: 'instagram',
        platform: 'instagram',
        label: 'Instagram de Igor Rafael',
        url: 'https://www.instagram.com/igorfaell_?utm_source=ig_web_button_share_sheet&cnvx=ZDNlZDc0MzIxNw==',
      },
      {
        id: 'tiktok',
        platform: 'tiktok',
        label: 'TikTok de Igor Rafael',
        url: 'https://www.tiktok.com/@igor_boss00?is_from_webapp=1&sender_device=pc',
      },
    ],
  },

  sections: {
    offersTitle: 'Escolhe por onde tu vai começar:',
    freeContentTitle: 'Conteúdos gratuitos',
  },

  offerCards: [
    {
      id: 'comece-do-zero',
      kicker: 'COMECE DO ZERO',
      titlePrefix: 'Quer aprender a ',
      titleHighlight: 'faturar na internet',
      titleSuffix: '?',
      descriptionPrefix: 'Me chame no WhatsApp e descubra ',
      descriptionHighlight: 'o melhor caminho para você começar.',
      buttonLabel: 'COMEÇAR AGORA',
      buttonIcon: 'whatsapp',
      imageUrl: '/assets/aistudio/IMG_6716_0fa89a59.jpg',
      imageAlt: 'Igor na praia',
      imagePosition: '18% 72%',
      url: 'https://wa.me/553492449003?text=Eae%20Igor%2C%20tudo%20bem%3F%20Quero%20aprender%20mais%20sobre%2C%20me%20chamo...',
    },
  ],

  freeContentCards: [
    {
      id: 'instagram-content',
      platform: 'instagram',
      title: 'Meu Instagram',
      buttonLabel: 'ACESSAR AGORA',
      imageUrl: '/assets/aistudio/IMG_1119_183ca90b.PNG',
      imageAlt: 'Igor no setup com monitor',
      imagePosition: '58% 52%',
      url: 'https://www.instagram.com/igorfaell_?utm_source=ig_web_button_share_sheet&cnvx=ZDNlZDc0MzIxNw==',
    },
    {
      id: 'tiktok-content',
      platform: 'tiktok',
      title: 'Meu TikTok',
      buttonLabel: 'ACESSAR AGORA',
      imageUrl: '/assets/aistudio/IMG_1121_76dc270c.PNG',
      imageAlt: 'Igor trabalhando no computador',
      imagePosition: '58% 53%',
      url: 'https://www.tiktok.com/@igor_boss00?is_from_webapp=1&sender_device=pc',
    },
  ],

  footer: {
    brandName: 'IGOR',
    year: 2026,
    rightsText: 'Todos os direitos reservados.',
  },
};
