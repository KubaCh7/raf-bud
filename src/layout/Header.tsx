import { MapPin, Navigation, Phone } from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import type { Company, NavLink } from '../App';

export function Header({ company, nav }: { company: Company; nav: NavLink[] }) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-4">
        <a href="#start" aria-label="Raf-Bud, początek strony" className="shrink-0">
          <BrandMark className="h-6 w-auto sm:h-7" />
        </a>
        <nav aria-label="Główna" className="hidden gap-7 text-sm font-medium lg:flex">
          {nav.map((link) => (
            <a key={link.href} href={link.href} className="py-3 text-muted transition hover:text-accent">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-sm text-muted xl:flex">
            <MapPin className="h-4 w-4 text-accent" aria-hidden />
            {company.street}, {company.city}
          </span>
          {company.phone ? (
            <a href={`tel:${company.phone.replace(/\s/g, '')}`} className="btn-main !min-h-11 !px-5">
              <Phone className="h-4 w-4" aria-hidden />
              Zadzwoń
            </a>
          ) : (
            <a href={company.routeUrl} target="_blank" rel="noreferrer" className="btn-main !min-h-11 !px-5">
              <Navigation className="h-4 w-4" aria-hidden />
              Dojazd
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
