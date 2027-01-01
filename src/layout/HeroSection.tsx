import { ArrowDown, Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { DoorScene } from '../components/DoorScene';
import { typo } from '../typo';
import type { Company } from '../App';

export function HeroSection({ company, highlights }: { company: Company; highlights: { title: string; text: string }[] }) {
  return (
    <section id="start" className="relative overflow-hidden border-b border-line">
      <div className="wrap grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-sm text-muted">
            <MapPin className="h-4 w-4 text-accent" aria-hidden />
            {company.city}, od {company.since} roku
          </p>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[0.95] sm:text-7xl xl:text-[5.25rem]">
            Drzwi, okna i schody. <em className="text-accent">Zamontowane jak trzeba.</em>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            {typo('Raf-Bud to firma Rafała Chacińskiego z Wołomina. Zajmuje się montażem stolarki budowlanej w domach i mieszkaniach.')}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#drzwi-i-okna" className="btn-main">
              Zobacz ofertę
              <ArrowDown className="h-4 w-4" aria-hidden />
            </a>
            {company.phone ? (
              <a href={`tel:${company.phone.replace(/\s/g, '')}`} className="btn-light">
                <Phone className="h-4 w-4 text-accent" aria-hidden />
                {company.phone}
              </a>
            ) : (
              <a href={company.routeUrl} target="_blank" rel="noreferrer" className="btn-light">
                <Navigation className="h-4 w-4 text-accent" aria-hidden />
                Wyznacz trasę
              </a>
            )}
          </div>
          {company.hours.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              {company.hours.map((h) => (
                <li key={h.days} className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-accent" aria-hidden />
                  {h.days}: {h.time}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="relative">
          <div className="absolute -inset-10 rounded-full bg-accentSoft/40 blur-3xl" aria-hidden />
          <div className="relative rounded-[2rem] border border-line bg-card/80 p-3 shadow-soft">
            <DoorScene />
          </div>
        </div>
      </div>
      <div className="wrap pb-12 sm:pb-16">
        <ul className="grid overflow-hidden rounded-[2rem] border border-line bg-card/80 shadow-soft sm:grid-cols-3">
          {highlights.map((item) => (
            <li key={item.title} className="border-b border-line p-6 last:border-0 sm:border-b-0 sm:border-r lg:px-8">
              <p className="font-display text-2xl font-semibold">{item.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{typo(item.text)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
