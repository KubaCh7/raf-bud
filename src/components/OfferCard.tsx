import type { ReactNode } from 'react';
import { typo } from '../typo';

export type OfferItem = {
  tag: string;
  title: string;
  text: string;
  /** Rysunek używany, dopóki nie ma zdjęcia realizacji. */
  drawing: ReactNode;
  /** Zdjęcie realizacji: zaimportuj z assets/ i wpisz tutaj, zastąpi rysunek. */
  photo?: { src: string; alt: string };
};

export function OfferCard({ tag, title, text, drawing, photo }: OfferItem) {
  return (
    <article className="group overflow-hidden rounded-[1.5rem] border border-line bg-card/90 shadow-soft transition duration-300 hover:-translate-y-1">
      <div className="h-[250px] overflow-hidden bg-paperSoft [&>*]:h-full [&>*]:w-full [&>*]:object-cover [&>*]:transition [&>*]:duration-500 group-hover:[&>*]:scale-[1.03]">
        {photo ? <img src={photo.src} alt={photo.alt} loading="lazy" /> : drawing}
      </div>
      <div className="p-6">
        <p className="text-sm font-medium text-accent">{tag}</p>
        <h3 className="mt-1 font-display text-3xl font-semibold leading-tight">{title}</h3>
        <p className="mt-3 leading-relaxed text-muted">{typo(text)}</p>
      </div>
    </article>
  );
}
