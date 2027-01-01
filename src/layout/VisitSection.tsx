import { Clock, FileText, MapPin, Navigation, Phone } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import type { Company } from '../App';

export function VisitSection({ company }: { company: Company }) {
  const rows = [
    { icon: MapPin, label: 'Adres', value: `${company.street}, ${company.zip} ${company.city}` },
    ...(company.phone ? [{ icon: Phone, label: 'Telefon', value: company.phone }] : []),
    ...company.hours.map((h) => ({ icon: Clock, label: h.days, value: h.time })),
    { icon: FileText, label: 'Firma', value: `${company.fullName}, NIP ${company.nip}` },
  ];

  return (
    <section id="kontakt" className="border-b border-line py-16 sm:py-20 lg:py-24">
      <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeader eyebrow="Kontakt" title="Znajdziesz nas" accent="w Wołominie." />
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {rows.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-4 py-5">
                <Icon className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden />
                <div>
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="mt-0.5 font-medium">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
          <a href={company.routeUrl} target="_blank" rel="noreferrer" className="btn-main mt-8">
            <Navigation className="h-4 w-4" aria-hidden />
            Wyznacz trasę
          </a>
        </div>
        <div className="rounded-[2rem] border border-line bg-card/80 p-3 shadow-soft">
          <iframe
            title={`Mapa: ${company.street}, ${company.city}`}
            src={company.mapUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[340px] w-full rounded-[1.5rem] border-0 bg-paperSoft sm:h-[460px]"
          />
        </div>
      </div>
    </section>
  );
}
