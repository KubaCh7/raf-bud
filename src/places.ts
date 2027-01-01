/** Miejscowość z public/miejscowosci (GeoNames): nazwa, powiat i województwo, szerokość, długość. */
export type Place = [name: string, region: string, lat: number, lon: number];
export type Address = { text: string; street: boolean };

/** To samo robi scripts/miejscowosci.py przy budowaniu plików. */
export const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const cache = new Map<string, Promise<Place[]>>();

function load(key: string) {
  let list = cache.get(key);
  if (!list) {
    list = fetch(`/miejscowosci/${key}.json`)
      .then((r) => (r.ok && r.headers.get('content-type')?.includes('json') ? (r.json() as Promise<Place[]>) : []))
      .catch(() => {
        cache.delete(key);
        return [];
      });
    cache.set(key, list);
  }
  return list;
}

/** Szuka po początku nazwy. Kolejne słowa mogą być powiatem, np. "Nowa Wieś piaseczyński". */
export async function findPlaces(text: string, limit = 7): Promise<Place[]> {
  const query = norm(text);
  const key = query.slice(0, 2).replace(' ', '');
  if (key.length < 2) return [];
  const words = query.split(' ');
  const exact: Place[] = [];
  const starts: Place[] = [];
  const other: Place[] = [];
  for (const place of await load(key)) {
    const name = norm(place[0]);
    if (name === query) exact.push(place);
    else if (name.startsWith(query)) starts.push(place);
    else if (words.length > 1 && name.startsWith(words[0])) {
      const all = `${name} ${norm(place[1])}`.split(' ');
      if (words.every((w) => all.some((a) => a.startsWith(w)))) other.push(place);
    }
  }
  return [...exact, ...starts, ...other].slice(0, limit);
}

export async function findAddresses(text: string, town: string, place: Place | undefined, signal: AbortSignal): Promise<Address[]> {
  const where = place ?? (await findPlaces(town, 1)).find((p) => norm(p[0]) === norm(town));
  const params = new URLSearchParams({ q: text.trim(), town: where?.[0] ?? town.trim() });
  if (where) {
    params.set('lat', String(where[2]));
    params.set('lon', String(where[3]));
  }
  const response = await fetch(`/api/adres?${params}`, { signal });
  return response.ok ? ((await response.json()) as { items: Address[] }).items : [];
}
