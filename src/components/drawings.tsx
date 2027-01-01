// Rysunki oferty. To ilustracje, nie zdjęcia realizacji.
import type { ReactNode } from 'react';

const OAK = '#BC8850';
const OAK_LIGHT = '#D0A06A';
const OAK_DARK = '#8E5F31';
const WHITE = '#FBFCFA';
const DARK = '#2A2E2B';

function Scene({ wall, floor = '#C9B08F', floorY = 212, children }: { wall: string; floor?: string; floorY?: number; children: ReactNode }) {
  return (
    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="400" height="250" fill={wall} />
      <rect y={floorY} width="400" height={250 - floorY} fill={floor} />
      {children}
    </svg>
  );
}

export const interiorDoor = (
  <Scene wall="#CBD8CC">
    <rect y="204" width="400" height="8" fill={WHITE} />
    <rect x="142" y="22" width="116" height="190" fill={WHITE} />
    <rect x="152" y="32" width="96" height="180" fill={OAK} />
    <path d="M152 77h96M152 122h96M152 167h96" stroke={OAK_DARK} strokeWidth="2" />
    <path d="M168 32c4 60-4 120 2 180M190 32c-5 70 5 110 0 180M214 32c5 60-5 120 1 180M234 32c-3 70 4 120-1 180" stroke={OAK_DARK} strokeWidth="1" opacity=".35" fill="none" />
    <rect x="236" y="116" width="6" height="26" rx="3" fill={DARK} />
    <rect x="220" y="122" width="21" height="4" rx="2" fill={DARK} />
    <rect x="276" y="112" width="12" height="18" rx="2" fill={WHITE} />
    <path d="M48 212l5-44h30l5 44z" fill="#1E5B42" />
    <path d="M68 168c-2-34-24-46-34-50 2 24 12 42 34 50zM68 168c-2-42 10-62 26-72 4 32-4 58-26 72zM68 168c8-22 24-28 38-28-4 18-18 28-38 28z" fill="#3F7D5E" />
  </Scene>
);

export const entranceDoor = (
  <Scene wall="#D9D6CC" floor="#A3A79F">
    <path d="M0 44h400M0 84h400M0 124h400M0 164h400M60 0v44M180 0v44M320 0v44M20 44v40M120 44v40M290 44v40M380 44v40M60 84v40M330 84v40M100 124v40M300 124v40M50 164v48M350 164v48" stroke="#C4C0B3" strokeWidth="2" />
    <rect x="96" y="204" width="208" height="14" fill="#8A8F87" />
    <rect x="128" y="18" width="144" height="186" fill={DARK} />
    <rect x="136" y="26" width="92" height="178" fill="#1E5B42" />
    <rect x="234" y="26" width="30" height="178" fill="#BFDDE6" />
    <path d="M234 130l30-50v26l-30 50z" fill="#fff" opacity=".5" />
    <path d="M150 50h64M150 82h64M150 114h64M150 146h64M150 178h64" stroke="#123B2A" strokeWidth="2.5" />
    <rect x="216" y="70" width="5" height="90" rx="2.5" fill="#D5DAD4" />
    <rect x="292" y="62" width="14" height="30" rx="3" fill={DARK} />
    <path d="M292 92h14l10 26h-34z" fill="#FFE9B8" opacity=".7" />
  </Scene>
);

export const windowDrawing = (
  <Scene wall="#DCE4DC" floorY={250}>
    <rect x="92" y="24" width="216" height="168" fill={WHITE} />
    <rect x="102" y="34" width="196" height="148" fill="#C3DEE6" />
    <circle cx="256" cy="66" r="15" fill="#FFF4D2" />
    <path d="M102 146c34-26 62-12 92-22s66-20 104-8v66H102z" fill="#8DB596" />
    <path d="M102 164c50-16 96 2 196-16v34H102z" fill="#5E9173" />
    <path d="M200 34v148" stroke={WHITE} strokeWidth="18" />
    <path d="M200 34v148M102 34h196v148H102z" stroke="#C9D2C9" strokeWidth="1.5" fill="none" />
    <rect x="189" y="98" width="6" height="26" rx="3" fill="#AEB8B0" />
    <rect x="76" y="192" width="248" height="13" rx="2" fill={OAK_LIGHT} />
    <rect x="76" y="202" width="248" height="4" fill={OAK_DARK} />
    <path d="M256 192l4-26h26l4 26z" fill="#B96A45" />
    <path d="M273 166c-4-22-16-26-22-28 0 16 8 26 22 28zM273 166c0-26 10-34 20-38 2 20-6 34-20 38z" fill="#1E5B42" />
  </Scene>
);

export const stairs = (
  <Scene wall="#E4E6DD" floorY={226}>
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <g key={i}>
        <rect x={80 + i * 40} y={204 - i * 27} width={320 - i * 40} height="27" fill={WHITE} />
        <rect x={74 + i * 40} y={199 - i * 27} width={326 - i * 40} height="7" fill={OAK} />
        <path d={`M${80 + i * 40} ${206 - i * 27}h${320 - i * 40}`} stroke="#C6CCC2" strokeWidth="2" />
        <path d={`M${94 + i * 40} ${199 - i * 27}v-74`} stroke={DARK} strokeWidth="3" />
      </g>
    ))}
    <path d="M82 131L346 -47" stroke={OAK_DARK} strokeWidth="9" strokeLinecap="round" />
  </Scene>
);

export const wardrobe = (
  <Scene wall="#CBD8CC">
    <rect x="70" y="0" width="260" height="212" fill={WHITE} />
    <rect x="78" y="8" width="244" height="204" fill={OAK_DARK} />
    <rect x="82" y="12" width="78" height="200" fill={OAK_LIGHT} />
    <rect x="240" y="12" width="78" height="200" fill={OAK_LIGHT} />
    <path d="M102 12c5 70-4 130 2 200M128 12c-5 70 5 130 0 200M262 12c5 70-4 130 2 200M290 12c-5 70 5 130 0 200" stroke={OAK} strokeWidth="1.5" fill="none" />
    <path d="M152 92v44M248 92v44" stroke={DARK} strokeWidth="4" strokeLinecap="round" />
    <rect x="164" y="12" width="72" height="200" fill="#6F4A26" />
    <path d="M164 44h72M164 156h72M164 184h72" stroke={OAK_LIGHT} strokeWidth="5" />
    <path d="M164 58h72" stroke="#D5DAD4" strokeWidth="3" />
    <path d="M172 60h14l3 62h-20zM190 60h12l4 50h-19z" fill="#A9CDB6" />
    <path d="M206 60h12l4 72h-19z" fill={WHITE} />
    <path d="M221 60h9l3 54h-14z" fill="#1E5B42" />
    <rect x="172" y="26" width="34" height="16" rx="2" fill="#D9D6CC" />
    <rect x="172" y="141" width="40" height="6" fill="#D9D6CC" />
    <rect x="172" y="147" width="40" height="7" fill="#A9CDB6" />
    <path d="M172 212v-8c8 0 10-8 14-8l12 9v7zM204 212v-8c8 0 10-8 14-8l12 9v7z" fill={WHITE} />
  </Scene>
);

export const kitchen = (
  <Scene wall="#EEF0EA">
    <path d="M0 100h400M0 124h400M40 76v24M120 76v24M200 76v24M280 76v24M360 76v24M80 100v24M160 100v24M240 100v24M320 100v24" stroke="#D2DAD1" strokeWidth="1.5" />
    <rect x="30" y="14" width="120" height="62" fill="#2C5E49" />
    <rect x="250" y="14" width="120" height="62" fill="#2C5E49" />
    <path d="M90 14v62M310 14v62" stroke="#123B2A" strokeWidth="2" />
    <path d="M164 50h72" stroke={OAK} strokeWidth="6" />
    <path d="M172 47v-15h10v15zM188 47v-11h12v11z" fill={WHITE} stroke="#C6CCC2" />
    <path d="M212 47c-7-8-5-18 3-24 7 7 8 17 3 24z" fill="#3F7D5E" />
    <rect x="22" y="138" width="356" height="10" fill={OAK} />
    <rect x="30" y="148" width="340" height="58" fill="#2C5E49" />
    <rect x="38" y="206" width="324" height="6" fill={DARK} />
    <path d="M115 148v58M285 148v58M115 168h85M115 187h85M200 148v58" stroke="#123B2A" strokeWidth="2" />
    <rect x="208" y="154" width="69" height="46" rx="3" fill={DARK} />
    <rect x="216" y="166" width="53" height="26" rx="2" fill="#4A514C" />
    <path d="M98 166v16M302 166v16M148 158h18M148 177h18M148 196h18M78 54v12M102 54v12M298 54v12M322 54v12M216 160h53" stroke="#D5DAD4" strokeWidth="3" strokeLinecap="round" />
    <path d="M66 138v-26c0-12 20-12 20 0v3" stroke="#8A948D" strokeWidth="4" fill="none" />
    <path d="M226 138v-16h34v16z" fill="#B96A45" />
    <path d="M222 122h42" stroke={DARK} strokeWidth="4" strokeLinecap="round" />
  </Scene>
);
