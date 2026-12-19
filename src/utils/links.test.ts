import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  getSafeExternalHref,
  isConfiguredUrl,
  resolveLinkTarget,
} from './links';

test('isConfiguredUrl rejects empty values, hashes, and placeholder strings', () => {
  assert.equal(isConfiguredUrl(''), false);
  assert.equal(isConfiguredUrl('   '), false);
  assert.equal(isConfiguredUrl(null), false);
  assert.equal(isConfiguredUrl(undefined), false);
  assert.equal(isConfiguredUrl('#'), false);
  assert.equal(isConfiguredUrl('#contato'), false);
  assert.equal(isConfiguredUrl('URL_AQUI'), false);
  assert.equal(isConfiguredUrl('https://instagram.com/igorfaell_'), true);
});

test('getSafeExternalHref allows safe protocols and blocks dangerous ones', () => {
  assert.equal(
    getSafeExternalHref('https://www.youtube.com/@exemplo'),
    'https://www.youtube.com/@exemplo'
  );
  assert.equal(getSafeExternalHref('mailto:contato@exemplo.com'), 'mailto:contato@exemplo.com');
  assert.equal(getSafeExternalHref('javascript:alert(1)'), null);
  assert.equal(getSafeExternalHref('data:text/html,<script>alert(1)</script>'), null);
  assert.equal(getSafeExternalHref('not-a-valid-url'), null);
});

test('buildWhatsAppUrl sanitizes phone numbers and encodes preset messages', () => {
  assert.equal(buildWhatsAppUrl(''), null);
  assert.equal(buildWhatsAppUrl('12345'), null);
  assert.equal(
    buildWhatsAppUrl('+55 (11) 99999-0000'),
    'https://wa.me/5511999990000'
  );
  assert.equal(
    buildWhatsAppUrl('+55 11 99999-0000', 'Olá! Quero começar agora.'),
    'https://wa.me/5511999990000?text=Ol%C3%A1!%20Quero%20come%C3%A7ar%20agora.'
  );
});

test('resolveLinkTarget prioritizes direct URL, falls back to WhatsApp, else unconfigured', () => {
  const direct = resolveLinkTarget({
    url: 'https://exemplo.com/comunidade',
    whatsappNumber: '5511999990000',
  });
  assert.deepEqual(direct, {
    configured: true,
    href: 'https://exemplo.com/comunidade',
    isExternalWeb: true,
  });

  const viaWhatsApp = resolveLinkTarget({
    url: '',
    whatsappNumber: '5511999990000',
    whatsappMessage: 'Quero saber mais',
  });
  assert.deepEqual(viaWhatsApp, {
    configured: true,
    href: 'https://wa.me/5511999990000?text=Quero%20saber%20mais',
    isExternalWeb: true,
  });

  const empty = resolveLinkTarget({ url: '', whatsappNumber: '' });
  assert.deepEqual(empty, {
    configured: false,
    href: null,
    isExternalWeb: false,
  });
});
