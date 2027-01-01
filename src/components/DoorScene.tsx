import { useEffect, useState } from 'react';

/** Drzwi otwierają się same po wejściu na stronę, a potem na kliknięcie. */
export function DoorScene() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[#2C5E49] sm:aspect-[5/5] lg:aspect-[4/4.6]">
      {/* ściana, listwa, podłoga */}
      <div className="absolute inset-x-0 bottom-0 h-[17%] bg-[#B98A57]">
        <div className="absolute inset-x-0 top-[34%] h-px bg-[#8F6537]" />
        <div className="absolute inset-x-0 top-[68%] h-px bg-[#8F6537]" />
        <div className="absolute left-[22%] top-0 h-[34%] w-px bg-[#8F6537]" />
        <div className="absolute left-[74%] top-[34%] h-[34%] w-px bg-[#8F6537]" />
        <div className="absolute left-[40%] top-[68%] h-[32%] w-px bg-[#8F6537]" />
      </div>
      <div className="absolute inset-x-0 bottom-[17%] h-[3.5%] border-t border-white/40 bg-[#EDF1EA]" />

      {/* światło na podłodze */}
      <div
        className="door-light absolute bottom-0 left-[14%] h-[17%] w-[72%] bg-[#FFE9B8] mix-blend-soft-light"
        style={{ clipPath: 'polygon(17% 0, 83% 0, 100% 100%, 0 100%)', opacity: open ? 1 : 0 }}
      />

      {/* ościeżnica */}
      <div className="absolute bottom-[17%] left-1/2 h-[74%] w-[52%] -translate-x-1/2 bg-[#F4F6F1] px-[3.2%] pt-[3.2%] shadow-[0_0_0_1px_rgba(21,36,29,0.15),0_10px_30px_rgba(0,0,0,0.25)]">
        <div className="relative h-full w-full overflow-hidden bg-[#F8EFD9]">
          <svg viewBox="0 0 200 360" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
            <rect width="200" height="360" fill="#F3E9D2" />
            <rect x="74" y="62" width="100" height="140" fill="#FFFFFF" />
            <rect x="81" y="69" width="86" height="126" fill="#BFDDE6" />
            <path d="M81 168c18-16 34-9 48-15s24-10 38-5v47H81z" fill="#8DB596" />
            <path d="M124 69v126M81 118h86" stroke="#fff" strokeWidth="5" />
            <rect x="68" y="202" width="112" height="7" fill="#fff" />
            <rect y="278" width="200" height="9" fill="#fff" />
            <path d="M0 287h200v73H0z" fill="#C99B66" />
            <path d="M0 305h200M0 329h200M60 287l-14 18M130 287l8 18M96 305l-4 24M170 305l12 24M50 329l-16 31M140 329l10 31" stroke="#A87843" strokeWidth="1.5" />
            <path d="M84 287h84l32 73H64z" fill="#FFF2CE" opacity=".55" />
          </svg>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Zamknij drzwi' : 'Otwórz drzwi'}
            className="door-stage absolute inset-0 h-full w-full cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-accentSoft"
          >
            <span data-open={open} className="door-leaf block h-full w-full">
              <svg viewBox="0 0 200 360" preserveAspectRatio="none" className="h-full w-full" aria-hidden>
                <rect width="200" height="360" fill="#BC8850" />
                <path d="M9 0v360M191 0v360" stroke="#A37140" strokeWidth="1" />
                <g fill="none" stroke="#A97743" strokeWidth="1.2" opacity=".7">
                  <path d="M14 0c6 90-5 190 3 360M22 0c-4 120 7 220-2 360M180 0c5 130-6 230 2 360M187 0c-5 100 4 250-3 360" />
                </g>
                {[26, 196].map((y) => (
                  <g key={y}>
                    <rect x="30" y={y} width="140" height={y === 26 ? 146 : 138} fill="#8E5F31" />
                    <rect x="34" y={y + 4} width="136" height={y === 26 ? 142 : 134} fill="#D3A26A" />
                    <rect x="36" y={y + 6} width="128" height={y === 26 ? 134 : 126} fill="#C49158" />
                    <path
                      d={`M58 ${y + 6}c8 40-6 84 2 ${y === 26 ? 134 : 126}M84 ${y + 6}c-9 50 10 90-2 ${y === 26 ? 134 : 126}M112 ${y + 6}c10 44-8 86 3 ${y === 26 ? 134 : 126}M140 ${y + 6}c-6 52 7 88-2 ${y === 26 ? 134 : 126}`}
                      fill="none"
                      stroke="#AE7B45"
                      strokeWidth="1.2"
                    />
                  </g>
                ))}
                <rect x="177" y="166" width="11" height="44" rx="5" fill="#2A2E2B" />
                <rect x="152" y="179" width="34" height="6" rx="3" fill="#3B403C" />
                <circle cx="182.5" cy="200" r="2" fill="#C49158" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
