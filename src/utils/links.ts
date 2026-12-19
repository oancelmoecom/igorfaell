/**
 * Utilitários puros para validação e resolução segura de links configuráveis.
 */

const SAFE_PROTOCOLS = new Set(['https:', 'http:', 'mailto:', 'tel:']);

const PLACEHOLDER_TOKENS = new Set([
  '',
  '#',
  'TODO',
  'URL_AQUI',
  'SEU_LINK_AQUI',
  'CONFIGURE_AQUI',
]);

/**
 * Verifica se uma URL foi realmente configurada pelo proprietário da página.
 */
export function isConfiguredUrl(rawUrl?: string | null): boolean {
  if (!rawUrl) return false;
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  if (PLACEHOLDER_TOKENS.has(trimmed.toUpperCase())) return false;
  if (trimmed.startsWith('#')) return false;
  return true;
}

/**
 * Retorna uma URL segura apenas se o protocolo for permitido (evita javascript:/data:).
 */
export function getSafeExternalHref(rawUrl?: string | null): string | null {
  if (!isConfiguredUrl(rawUrl)) return null;
  const trimmed = rawUrl!.trim();

  try {
    const parsed = new URL(trimmed);
    if (!SAFE_PROTOCOLS.has(parsed.protocol)) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

/**
 * Gera um link oficial do WhatsApp (wa.me) sanitizando o número e codificando a mensagem.
 * Retorna null caso o número ainda não tenha sido configurado.
 */
export function buildWhatsAppUrl(
  phoneNumber?: string | null,
  message?: string | null
): string | null {
  if (!phoneNumber) return null;
  const digits = phoneNumber.replace(/\D/g, '');
  if (digits.length < 10) return null;

  const base = `https://wa.me/${digits}`;
  const trimmedMessage = message?.trim();
  if (!trimmedMessage) return base;

  return `${base}?text=${encodeURIComponent(trimmedMessage)}`;
}

export interface ResolvedLinkTarget {
  configured: boolean;
  href: string | null;
  isExternalWeb: boolean;
}

/**
 * Resolve o destino final de um card ou ícone social, aceitando URL direta
 * ou número de WhatsApp como alternativa.
 */
export function resolveLinkTarget(options: {
  url?: string | null;
  whatsappNumber?: string | null;
  whatsappMessage?: string | null;
}): ResolvedLinkTarget {
  const directHref = getSafeExternalHref(options.url);
  if (directHref) {
    return {
      configured: true,
      href: directHref,
      isExternalWeb: directHref.startsWith('http://') || directHref.startsWith('https://'),
    };
  }

  const waHref = buildWhatsAppUrl(options.whatsappNumber, options.whatsappMessage);
  if (waHref) {
    return {
      configured: true,
      href: waHref,
      isExternalWeb: true,
    };
  }

  return {
    configured: false,
    href: null,
    isExternalWeb: false,
  };
}
