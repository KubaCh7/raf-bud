import { typo } from '../typo';

type Props = { eyebrow: string; title: string; accent: string; text?: string; dark?: boolean };

export function SectionHeader({ eyebrow, title, accent, text, dark = false }: Props) {
  return (
    <div className="max-w-2xl">
      <p className={`text-xs uppercase tracking-[0.3em] sm:tracking-[0.55em] ${dark ? 'text-accentSoft' : 'text-accent'}`}>{eyebrow}</p>
      <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.02] sm:text-5xl lg:text-6xl">
        {typo(title)} <em className={dark ? 'text-accentSoft' : 'text-accent'}>{typo(accent)}</em>
      </h2>
      {text && <p className={`mt-5 max-w-xl leading-relaxed ${dark ? 'text-white/75' : 'text-muted'}`}>{typo(text)}</p>}
    </div>
  );
}
