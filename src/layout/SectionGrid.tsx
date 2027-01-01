import { OfferCard, type OfferItem } from '../components/OfferCard';
import { SectionHeader } from '../components/SectionHeader';

type Props = { id: string; eyebrow: string; title: string; accent: string; text: string; items: OfferItem[] };

export function SectionGrid({ id, items, ...header }: Props) {
  return (
    <section id={id} className="border-b border-line py-16 sm:py-20 lg:py-24">
      <div className="wrap">
        <SectionHeader {...header} />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 [&>*:last-child:nth-child(odd)]:sm:col-span-2 [&>*:last-child:nth-child(odd)]:lg:col-span-1">
          {items.map((item) => (
            <OfferCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
