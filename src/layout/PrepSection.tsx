import type { LucideIcon } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { typo } from '../typo';

export type Tip = { icon: LucideIcon; title: string; text: string };

export function PrepSection({ tips }: { tips: Tip[] }) {
  return (
    <section id="przygotowanie" className="bg-ink py-16 text-white sm:py-20 lg:py-24">
      <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <SectionHeader
          dark
          eyebrow="Zanim pogadamy"
          title="Trzy rzeczy,"
          accent="które warto mieć pod ręką."
          text="Z nimi od razu wiadomo, o jakiej robocie mowa."
        />
        <ul className="divide-y divide-white/15 border-y border-white/15">
          {tips.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-5 py-7">
              <Icon className="mt-1.5 h-5 w-5 shrink-0 text-accentSoft" aria-hidden />
              <div>
                <h3 className="font-display text-3xl font-semibold leading-tight">{title}</h3>
                <p className="mt-2 max-w-lg leading-relaxed text-white/75">{typo(text)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
