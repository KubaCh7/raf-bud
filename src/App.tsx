import hero from '../assets/zdjecia/hero.webp';
import schodyPietro from '../assets/zdjecia/schody-pietro.webp';
import { Logo } from './components/Logo';
import { RequestForm } from './components/RequestForm';
import { company, faq, services } from './data';
import { typo } from './typo';

const tel = `tel:+48${company.phone.replace(/\D/g, '')}`;
const canSend = Boolean(company.phone || company.email);

const nav = [
  { href: '#co-robie', label: 'Co robię' },
  ...(canSend ? [{ href: '#napisz', label: 'Napisz' }] : []),
  { href: '#pytania', label: 'Pytania' },
  { href: '#kontakt', label: 'Kontakt' },
];

export default function App() {
  return (
    <>
      <div className="bg-navy text-[15px] text-white">
        <div className="wrap flex flex-wrap justify-between gap-x-6 py-2">
          <span>
            {company.street}, {company.city}
          </span>
          {company.phone && (
            <a href={tel} className="hover:underline">
              Zadzwoń: <b>{company.phone}</b>
            </a>
          )}
        </div>
      </div>

      <header className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5">
        <a href="/" aria-label="Raf-Bud, strona główna">
          <Logo className="h-12 w-auto sm:h-[62px]" />
        </a>
        <nav aria-label="Główna" className="flex flex-wrap gap-x-6 font-medium sm:gap-x-7">
          {nav.map((l) => (
            <a key={l.href} href={l.href} className="py-2.5 underline-offset-4 hover:underline">
              {l.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section className="wrap grid items-center gap-8 pb-14 pt-2 md:grid-cols-[minmax(0,470px)_1fr] md:gap-12 md:pb-16">
          <div>
            <h1 className="text-[32px] font-bold leading-[1.18] text-navy sm:text-[42px]">{typo('Montaż drzwi, okien i schodów w Wołominie')}</h1>
            <p className="mt-5">
              {typo('Nazywam się Rafał Chaciński i od 2007 roku prowadzę firmę Raf-Bud. Oprócz drzwi, okien i schodów montuję też szafy we wnękach i kuchnie.')}
            </p>
            <p className="mt-4">{typo('Jeśli masz coś do zamontowania, odezwij się i powiedz, co to jest i gdzie. Umówimy się, żebym obejrzał to na miejscu.')}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              {company.phone && (
                <a href={tel} className="btn-amber">
                  Zadzwoń: {company.phone}
                </a>
              )}
              {canSend ? (
                <a href="#napisz" className={company.phone ? 'link py-2' : 'btn-amber'}>
                  Napisz, co jest do zrobienia
                </a>
              ) : (
                <a href={company.mapLink} target="_blank" rel="noreferrer" className="btn-amber">
                  Jak dojechać
                </a>
              )}
            </div>
          </div>
          <img src={hero} alt="Przykręcanie zawiasu do ramy okna" width={1200} height={860} className="w-full" />
        </section>

        <section id="co-robie" className="wrap scroll-mt-4">
          <div className="border-t border-line py-12 sm:py-14">
            <h2>Co robię</h2>
            <ul className="mt-7 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <li key={s.title}>
                  <img src={s.photo} alt={s.alt} width={800} height={534} loading="lazy" className="w-full" />
                  <h3 className="mt-3.5 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-1 text-base">{typo(s.text)}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {canSend && (
          <section id="napisz" className="scroll-mt-4 bg-pale py-12 sm:py-16">
            <div className="wrap grid gap-8 lg:grid-cols-[1fr_720px] lg:gap-12">
              <div>
                <h2>Napisz, co jest do zrobienia</h2>
                <p className="mt-4">{typo('Nie musisz znać fachowych nazw ani dokładnych wymiarów, zmierzę na miejscu.')}</p>
                <p className="mt-4">{typo('Jeśli czegoś nie robię albo nie mam terminu, powiem to od razu, żebyś nie czekał.')}</p>
              </div>
              <RequestForm />
            </div>
          </section>
        )}

        <section id="pytania" className="wrap scroll-mt-4">
          <div className={`grid gap-8 py-12 sm:py-14 md:grid-cols-[1fr_340px] md:gap-14 ${canSend ? '' : 'border-t border-line'}`}>
            <div>
              <h2>O co ludzie najczęściej pytają</h2>
              <dl>
                {faq.map((f) => (
                  <div key={f.q} className="mt-5">
                    <dt className="font-semibold">{f.q}</dt>
                    <dd>{typo(f.a)}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <img src={schodyPietro} alt="Schody na piętro z białą balustradą" width={900} height={950} loading="lazy" className="w-full" />
          </div>
        </section>

        <section id="kontakt" className="scroll-mt-4 bg-pale">
          <div className="wrap grid gap-8 py-12 md:grid-cols-[1fr_1.5fr] md:gap-12">
            <div>
              <h2>Kontakt</h2>
              <dl className="mt-5 space-y-5">
                {company.phone && (
                  <div>
                    <dt className="font-semibold">Telefon</dt>
                    <dd>
                      <a href={tel} className="link">
                        {company.phone}
                      </a>
                    </dd>
                  </div>
                )}
                {company.email && (
                  <div>
                    <dt className="font-semibold">E-mail</dt>
                    <dd className="break-words">
                      <a href={`mailto:${company.email}`} className="link">
                        {company.email}
                      </a>
                    </dd>
                  </div>
                )}
                <div>
                  <dt className="font-semibold">Adres</dt>
                  <dd>
                    {company.street}, {company.city}
                    <br />
                    <a href={company.mapLink} target="_blank" rel="noreferrer" className="link">
                      Jak dojechać
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold">Dane firmy</dt>
                  <dd>
                    {company.name}
                    <br />
                    NIP {company.nip}
                  </dd>
                </div>
              </dl>
            </div>
            <iframe title={`Mapa: ${company.street}, Wołomin`} src={company.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[320px] w-full border-0 bg-line md:h-[380px]" />
          </div>
        </section>
      </main>

      <footer className="wrap flex flex-wrap justify-between gap-x-6 gap-y-1 py-5 text-sm text-muted">
        <span>
          © {new Date().getFullYear()} {company.name}
        </span>
        <span>Zdjęcia poglądowe</span>
      </footer>
    </>
  );
}
