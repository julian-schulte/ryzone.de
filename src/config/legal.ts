declare const __LEGAL_ADDRESS_DE__: string | undefined;
declare const __LEGAL_ADDRESS_EN__: string | undefined;
declare const __LEGAL_EMAIL__: string | undefined;
declare const __LEGAL_AUTHORITY_DE__: string | undefined;
declare const __LEGAL_AUTHORITY_EN__: string | undefined;

function encodeFallback(value: string): string {
  const bytes = new TextEncoder().encode(value);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).split('').reverse().join('');
}

export function decodeProtectedText(encoded: string): string {
  if (!encoded) return '';
  try {
    const b64 = encoded.split('').reverse().join('');
    const bin = atob(b64);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  } catch {
    return '';
  }
}

export const LEGAL_CONFIG = {
  hostDomain: 'ryzone.de',
  hostUrl: 'https://ryzone.de',
  hostProvider: 'IONOS SE',
  hostAddressDe: 'Elgendorfer Str. 57, 56410 Montabaur, Deutschland',
  hostAddressEn: 'Elgendorfer Str. 57, 56410 Montabaur, Germany',
  hostPrivacyUrl: 'https://www.ionos.de/terms-gtc/terms-privacy',
  encodedAddressDe:
    typeof __LEGAL_ADDRESS_DE__ !== 'undefined'
      ? __LEGAL_ADDRESS_DE__
      : encodeFallback(
          JSON.stringify([
            '[Vor- und Nachname]',
            '[Straße und Hausnummer]',
            '[PLZ und Ort]',
            'Deutschland',
          ]),
        ),
  encodedAddressEn:
    typeof __LEGAL_ADDRESS_EN__ !== 'undefined'
      ? __LEGAL_ADDRESS_EN__
      : encodeFallback(
          JSON.stringify([
            '[Full Name]',
            '[Street & House Number]',
            '[Postal Code & City]',
            'Germany',
          ]),
        ),
  encodedEmail:
    typeof __LEGAL_EMAIL__ !== 'undefined' ? __LEGAL_EMAIL__ : encodeFallback('hi@ryzone.de'),
  encodedAuthorityDe:
    typeof __LEGAL_AUTHORITY_DE__ !== 'undefined' ? __LEGAL_AUTHORITY_DE__ : '',
  encodedAuthorityEn:
    typeof __LEGAL_AUTHORITY_EN__ !== 'undefined' ? __LEGAL_AUTHORITY_EN__ : '',
} as const;
