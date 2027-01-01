// Wspólna ochrona funkcji. Plik z podkreśleniem nie jest osobnym adresem na stronie.

type Hits = { count: number; until: number };
const hits = new Map<string, Hits>();

/** Prosty limit w pamięci serwera. Główny limit formularza jest w zaporze Vercela, ten jest drugą linią. */
export function tooMany(key: string, limit: number, seconds: number): boolean {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, h] of hits) if (h.until < now) hits.delete(k);
  const hit = hits.get(key);
  if (!hit || hit.until < now) {
    hits.set(key, { count: 1, until: now + seconds * 1000 });
    return false;
  }
  hit.count += 1;
  return hit.count > limit;
}

/** Adres IP podaje Vercel. Klient nie może go podmienić. */
export const ip = (request: Request) => request.headers.get('x-real-ip') ?? 'brak';

/** Odrzuca zapytania wysyłane z cudzych stron. */
export function foreign(request: Request): boolean {
  const site = request.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin') return true;
  const origin = request.headers.get('origin');
  if (!origin) return false;
  try {
    return new URL(origin).host !== (request.headers.get('x-forwarded-host') ?? request.headers.get('host'));
  } catch {
    return true;
  }
}

/** Rozpoznaje plik po zawartości, bo nazwę i typ można wpisać dowolne. */
export function kind(b: Buffer): { type: string; ext: string } | undefined {
  const at = (text: string, offset = 0) => b.toString('latin1', offset, offset + text.length) === text;
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { type: 'image/jpeg', ext: 'jpg' };
  if (at('\x89PNG\r\n\x1a\n')) return { type: 'image/png', ext: 'png' };
  if (at('RIFF') && at('WEBP', 8)) return { type: 'image/webp', ext: 'webp' };
  if (at('ftyp', 4) && /^(hei[cxms]|hev[cx]|mif1|msf1)/.test(b.toString('latin1', 8, 12))) return { type: 'image/heic', ext: 'heic' };
  if (at('%PDF-')) return { type: 'application/pdf', ext: 'pdf' };
  return undefined;
}

/** Nazwa załącznika bez ścieżek i dziwnych znaków, z końcówką zgodną z zawartością. */
export const safeName = (name: string, ext: string) =>
  `${name.replace(/\.[^.]*$/, '').replace(/[^\p{L}\p{N} _-]+/gu, '_').trim().slice(0, 60) || 'plik'}.${ext}`;
