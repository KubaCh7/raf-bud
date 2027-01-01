import { CalendarDays, Camera, Ruler } from 'lucide-react';
import { entranceDoor, interiorDoor, kitchen, stairs, wardrobe, windowDrawing } from './components/drawings';
import type { OfferItem } from './components/OfferCard';
import { Footer } from './layout/Footer';
import { Header } from './layout/Header';
import { HeroSection } from './layout/HeroSection';
import { PrepSection, type Tip } from './layout/PrepSection';
import { SectionGrid } from './layout/SectionGrid';
import { VisitSection } from './layout/VisitSection';

// Wszystkie dane firmy są tutaj.
const place = { street: 'Legionów 50', zip: '05-200', city: 'Wołomin' };
const address = encodeURIComponent(`${place.street}, ${place.zip} ${place.city}`);

const company = {
  ...place,
  fullName: 'Raf-Bud Rafał Chaciński',
  nip: '1250465226',
  since: 2007,
  // TODO: numer od Rafała, np. '500 600 700'. Po wpisaniu przyciski "Zadzwoń" pojawią się same.
  phone: '',
  // TODO: godziny od Rafała, np. { days: 'Poniedziałek-piątek', time: '8:00-16:00' }
  hours: [] as { days: string; time: string }[],
  mapUrl: `https://www.google.com/maps?q=${address}&output=embed`,
  routeUrl: `https://www.google.com/maps/dir/?api=1&destination=${address}`,
};
export type Company = typeof company;

const nav = [
  { href: '#drzwi-i-okna', label: 'Drzwi i okna' },
  { href: '#schody-i-zabudowy', label: 'Schody i zabudowy' },
  { href: '#przygotowanie', label: 'Przed rozmową' },
  { href: '#kontakt', label: 'Kontakt' },
];
export type NavLink = (typeof nav)[number];

const highlights = [
  { title: 'Drzwi i okna', text: 'Wewnętrzne, wejściowe, nowe i na wymianę.' },
  { title: 'Schody', text: 'Stopnie, podstopnice i balustrady.' },
  { title: 'Zabudowy', text: 'Szafy we wnękach i meble kuchenne.' },
];

const doorsAndWindows: OfferItem[] = [
  {
    tag: 'Do mieszkania i domu',
    title: 'Drzwi wewnętrzne',
    text: 'Ościeżnica, skrzydło, opaski i klamka. W nowym mieszkaniu albo w miejscu starych drzwi.',
    drawing: interiorDoor,
  },
  {
    tag: 'Od frontu',
    title: 'Drzwi wejściowe',
    text: 'Ustawione w pionie i poziomie, zakotwione i uszczelnione dookoła ramy.',
    drawing: entranceDoor,
  },
  {
    tag: 'Nowe i na wymianę',
    title: 'Okna',
    text: 'Osadzenie ramy, uszczelnienie i regulacja, żeby skrzydło domykało się bez siłowania.',
    drawing: windowDrawing,
  },
];

const stairsAndFurniture: OfferItem[] = [
  {
    tag: 'Między piętrami',
    title: 'Schody',
    text: 'Montaż stopni, podstopnic i balustrady. Ostatni duży element przed wprowadzką.',
    drawing: stairs,
  },
  {
    tag: 'Przedpokój i sypialnia',
    title: 'Szafy wnękowe',
    text: 'Wnęka wykorzystana od ściany do ściany i od podłogi po sufit.',
    drawing: wardrobe,
  },
  {
    tag: 'Kuchnia',
    title: 'Zabudowa kuchenna',
    text: 'Szafki dolne i górne, blat i fronty. Złożone, wypoziomowane i wyregulowane na miejscu.',
    drawing: kitchen,
  },
];

const tips: Tip[] = [
  {
    icon: Ruler,
    title: 'Wymiary otworu',
    text: 'Szerokość i wysokość zmierz w trzech miejscach. Ściany rzadko są równe, więc liczy się najmniejszy wynik.',
  },
  {
    icon: Camera,
    title: 'Dwa zdjęcia',
    text: 'Jedno całej ściany, drugie z bliska: próg, stara rama albo wnęka.',
  },
  {
    icon: CalendarDays,
    title: 'Etap remontu',
    text: 'Czy tynki i wylewki są już suche, jaka będzie podłoga i na kiedy to ma być gotowe.',
  },
];

export default function App() {
  return (
    <>
      <Header company={company} nav={nav} />
      <main>
        <HeroSection company={company} highlights={highlights} />
        <SectionGrid
          id="drzwi-i-okna"
          eyebrow="Oferta"
          title="Drzwi i okna,"
          accent="które się domykają."
          text="Dobre drzwi źle osadzone będą skrzypieć, ocierać i wiać. Dlatego w tej robocie najważniejszy jest montaż."
          items={doorsAndWindows}
        />
        <SectionGrid
          id="schody-i-zabudowy"
          eyebrow="Wnętrze"
          title="Schody i zabudowy"
          accent="dopasowane do miejsca."
          text="Elementy, które wchodzą na koniec budowy i zostają na lata."
          items={stairsAndFurniture}
        />
        <PrepSection tips={tips} />
        <VisitSection company={company} />
      </main>
      <Footer company={company} />
    </>
  );
}
