// Podpowiedzi ulic i numerów z OpenStreetMap (Photon), tylko w okolicy wybranej miejscowości.
// Idą przez serwer, żeby adres IP klienta nie trafiał do obcego serwisu, i są trzymane w pamięci podręcznej.

import { foreign, ip, tooMany } from './_ochrona.js';

type Feature = { properties: Record<string, string | undefined> };

const norm = (s = '') =>
  s.toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

const json = (items: { text: string; street: boolean }[], maxAge: number) =>
  Response.json({ items }, { headers: { 'Cache-Control': `public, max-age=3600, s-maxage=${maxAge}` } });

export async function GET(request: Request) {
  const empty = (status: number) => Response.json({ items: [] }, { status, headers: { 'Cache-Control': 'no-store' } });
  if (foreign(request)) return empty(403);
  if (tooMany(`adres:${ip(request)}`, 60, 60)) return empty(429);

  const params = new URL(request.url).searchParams;
  const q = (params.get('q') ?? '').trim().slice(0, 80);
  const town = (params.get('town') ?? '').trim().slice(0, 80);
  const lat = Number(params.get('lat'));
  const lon = Number(params.get('lon'));
  const located = lat > 48.9 && lat < 55 && lon > 14 && lon < 24.3; // Polska
  if (q.length < 3 || !town) return json([], 60);

  const search = new URLSearchParams({ q: located ? q : `${q}, ${town}`, limit: '20' });
  search.append('layer', 'street');
  search.append('layer', 'house');
  if (located) {
    search.set('bbox', [lon - 0.22, lat - 0.14, lon + 0.22, lat + 0.14].map((n) => n.toFixed(2)).join(','));
    search.set('lat', lat.toFixed(2));
    search.set('lon', lon.toFixed(2));
  }

  try {
    const response = await fetch(`https://photon.komoot.io/api/?${search}`, {
      headers: { 'User-Agent': 'raf-bud.vercel.app formularz' },
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) throw new Error(`Photon ${response.status}`);
    const { features } = (await response.json()) as { features: Feature[] };

    const found = features
      .map(({ properties: p }) => {
        const house = p.type === 'house' && p.housenumber;
        const base = house ? p.street || p.city || p.district || p.locality : p.type === 'street' ? p.name : '';
        const here = [p.city, p.town, p.village, p.district, p.locality].some((x) => norm(x) === norm(town));
        return { text: base ? (house ? `${base} ${p.housenumber}` : base) : '', street: !house, here, cc: p.countrycode };
      })
      .filter((x) => x.text && x.cc === 'PL');
    const local = found.filter((x) => x.here);
    const unique = new Map(local.map((x) => [x.text, { text: x.text, street: x.street }]));
    return json([...unique.values()].slice(0, 7), 60 * 60 * 24 * 30);
  } catch (error) {
    console.error('Podpowiedzi adresu:', error instanceof Error ? error.message : error);
    return empty(200);
  }
}
