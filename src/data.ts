import drzwiWejsciowe from '../assets/zdjecia/drzwi-wejsciowe.webp';
import drzwiWewnetrzne from '../assets/zdjecia/drzwi-wewnetrzne.webp';
import kuchnie from '../assets/zdjecia/kuchnie.webp';
import okna from '../assets/zdjecia/okna.webp';
import schody from '../assets/zdjecia/schody.webp';
import szafy from '../assets/zdjecia/szafy.webp';

// Wszystkie dane firmy i teksty do zmiany są w tym pliku.
const street = 'Legionów 50';
const city = '05-200 Wołomin';

export const company = {
  // Np. '500 600 700'. Pusty numer chowa przyciski "Zadzwoń" i wysyłanie SMS-em.
  phone: '530 595 107',
  // Pusty adres chowa wysyłanie mailem.
  email: 'chcinskikuba2137@gmail.com',
  street,
  city,
  name: 'Raf-Bud Rafał Chaciński',
  nip: '1250465226',
  mapEmbed: `https://www.google.com/maps?q=${encodeURIComponent(`${street}, ${city}`)}&output=embed`,
  mapLink: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${street}, ${city}`)}`,
};

// Zdjęcia są poglądowe (Pexels). Własne: podmień pliki w assets/zdjecia pod tą samą nazwą.
export const services = [
  {
    title: 'Drzwi wewnętrzne',
    text: 'Osadzam ościeżnicę, zakładam skrzydło i opaski, reguluję zawiasy. Przy wymianie starych drzwi często da się uniknąć kucia, jeśli weźmie się ościeżnicę nakładkową.',
    photo: drzwiWewnetrzne,
    alt: 'Przedpokój z drewnianymi drzwiami',
  },
  {
    title: 'Drzwi wejściowe',
    text: 'Do domu i do mieszkania. Najwięcej uwagi wymaga próg, bo to tamtędy potem ciągnie, jak ktoś go źle uszczelni.',
    photo: drzwiWejsciowe,
    alt: 'Ciemne drzwi wejściowe do mieszkania',
  },
  {
    title: 'Okna',
    text: 'Wstawiam nowe i wymieniam stare. Po montażu zostaje obróbka wokół ramy, więc dobrze to zrobić przed malowaniem.',
    photo: okna,
    alt: 'Przykręcanie ramy okna wkrętarką',
  },
  {
    title: 'Schody',
    text: 'Drewniane stopnie na beton albo na konstrukcję, do tego podstopnice, poręcz i tralki. Beton musi najpierw porządnie wyschnąć.',
    photo: schody,
    alt: 'Drewniane schody w domu',
  },
  {
    title: 'Szafy we wnękach',
    text: 'Wnękę mierzę w kilku miejscach, bo ściany prawie nigdy nie są proste. Resztę krzywizn chowa się pod listwą.',
    photo: szafy,
    alt: 'Otwarta szafa z półkami i szufladami',
  },
  {
    title: 'Kuchnie',
    text: 'Składam i wieszam szafki, docinam blat pod zlew i płytę, reguluję fronty. Gaz musi potem podłączyć ktoś z uprawnieniami.',
    photo: kuchnie,
    alt: 'Kuchnia w trakcie montażu',
  },
];

/** Opcje w formularzu i ich forma w zdaniu "chodzi o...". */
export const jobs = [
  { label: 'Drzwi wewnętrzne', inText: 'drzwi wewnętrzne' },
  { label: 'Drzwi wejściowe', inText: 'drzwi wejściowe' },
  { label: 'Okna', inText: 'okna' },
  { label: 'Schody', inText: 'schody' },
  { label: 'Szafa we wnęce', inText: 'szafę we wnęce' },
  { label: 'Kuchnia', inText: 'kuchnię' },
];

export const faq = [
  {
    q: 'Kiedy zamawiać drzwi wewnętrzne?',
    a: 'Jak masz już podłogę albo dokładnie znasz jej grubość. Od tego zależy, czy skrzydło nie będzie tarło.',
  },
  {
    q: 'Najpierw malowanie czy drzwi?',
    a: 'Najpierw malowanie, a po montażu drobne poprawki przy opaskach. W świeżych, mokrych tynkach ościeżnica może się wypaczyć.',
  },
  {
    q: 'Co powiedzieć na początek?',
    a: 'Co trzeba zamontować, ile sztuk, które piętro i czy towar jest już kupiony. Zdjęcie też bardzo pomaga.',
  },
];
