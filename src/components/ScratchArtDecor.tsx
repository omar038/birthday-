// Delicate hand-drawn scratch-art SVG celebration motifs (stars, swirls, birthday bunting)
// inspired directly by Manar's glowing mint, cyan, starlight-gold, and lavender chalk drawings.

export function ScratchBirthdayGarland() {
  return (
    <div className="pointer-events-none w-full overflow-hidden select-none" aria-hidden="true">
      <svg
        viewBox="0 0 1200 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-12 md:h-16 opacity-75"
        preserveAspectRatio="none"
      >
        {/* Delicate hand-drawn festive string */}
        <path
          d="M0 10 Q 300 44 600 18 Q 900 48 1200 12"
          stroke="url(#garlandGrad)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Hand-sketched pennant flags */}
        <path d="M90 19 L106 42 L124 23" stroke="#4EE6B0" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M210 29 L226 53 L244 31" stroke="#53C8E8" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M340 31 L356 54 L374 30" stroke="#E7DF86" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M475 24 L491 48 L509 22" stroke="#A992F5" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M685 24 L701 48 L719 27" stroke="#4EE6B0" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M820 33 L836 56 L854 34" stroke="#E7DF86" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M960 30 L976 53 L994 27" stroke="#53C8E8" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M1085 21 L1101 44 L1119 18" stroke="#A992F5" strokeWidth="1.4" strokeLinejoin="round" />
        {/* Twinkling scratch-art 8-point stars */}
        <g stroke="#E7DF86" strokeWidth="1.3" strokeLinecap="round">
          <path d="M598 32 V48 M590 40 H606 M593 35 L603 45 M603 35 L593 45" />
        </g>
        <g stroke="#4EE6B0" strokeWidth="1.2" strokeLinecap="round">
          <path d="M162 46 V58 M156 52 H168" />
          <path d="M1035 45 V57 M1029 51 H1041" />
        </g>
        <defs>
          <linearGradient id="garlandGrad" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#53C8E8" stopOpacity="0.4" />
            <stop offset="0.33" stopColor="#4EE6B0" stopOpacity="0.9" />
            <stop offset="0.66" stopColor="#E7DF86" stopOpacity="0.85" />
            <stop offset="1" stopColor="#A992F5" stopOpacity="0.5" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export function ScratchStarDivider() {
  return (
    <div className="flex items-center justify-center gap-4 my-12" aria-hidden="true">
      <span className="h-px flex-1 max-w-[180px] bg-gradient-to-l from-[#4EE6B0]/50 to-transparent" />
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <path
          d="M13 2V24M2 13H24M5.5 5.5L20.5 20.5M20.5 5.5L5.5 20.5"
          stroke="#E7DF86"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
      <span className="h-px flex-1 max-w-[180px] bg-gradient-to-r from-[#53C8E8]/50 to-transparent" />
    </div>
  );
}

export function ScratchCornerStars({ className = '' }: { className?: string }) {
  return (
    <svg
      width="84"
      height="84"
      viewBox="0 0 84 84"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* 8-point scratch star */}
      <path
        d="M28 8V34M15 21H41M19 12L37 30M37 12L19 30"
        stroke="#4EE6B0"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {/* Small spiral swirl matching Manar's drawings */}
      <path
        d="M58 42 C63 40, 67 45, 64 51 C60 57, 50 56, 48 49 C46 41, 54 33, 64 35 C72 37, 76 46, 73 54"
        stroke="#53C8E8"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {/* Tiny gold cross star */}
      <path
        d="M22 56V68M16 62H28"
        stroke="#E7DF86"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

const CANDLE_COLORS = [
  { body: '#4EE6B0', stripe: '#090B10', height: 34, delay: '0s' },
  { body: '#F28BB2', stripe: '#090B10', height: 42, delay: '0.25s' },
  { body: '#E7DF86', stripe: '#090B10', height: 48, delay: '0.45s' },
  { body: '#53C8E8', stripe: '#090B10', height: 40, delay: '0.15s' },
  { body: '#A992F5', stripe: '#090B10', height: 34, delay: '0.35s' }
];

export function AnimatedBirthdayCandles({ className = '' }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-end gap-3.5 select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      {CANDLE_COLORS.map((c, idx) => (
        <div key={idx} className="relative flex flex-col items-center">
          {/* Warm flickering radial halo */}
          <span
            style={{ animationDelay: c.delay }}
            className="animate-candle-halo absolute -top-5 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#F5B971]/35 blur-md"
          />
          {/* Animated teardrop flame */}
          <div className="relative w-3 h-5 mb-0.5">
            <span
              style={{ animationDelay: c.delay }}
              className="animate-flame absolute bottom-0 left-1/2 w-2.5 h-4 rounded-full bg-gradient-to-t from-[#F59E0B] via-[#FDE047] to-[#FFFFFF] shadow-[0_0_10px_#F5B971]"
            />
          </div>
          {/* Wick */}
          <span className="w-[1.5px] h-1.5 bg-[#D7E2DE]/80" />
          {/* Striped glowing candle stick */}
          <div
            style={{
              height: `${c.height}px`,
              borderColor: c.body,
              backgroundImage: `repeating-linear-gradient(135deg, ${c.body}44 0px, ${c.body}44 4px, transparent 4px, transparent 8px)`
            }}
            className="w-2.5 border bg-[#0E121B]"
          />
        </div>
      ))}
    </div>
  );
}

export function FloatingHeroBalloons() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none z-[1]"
      aria-hidden="true"
    >
      {/* Left floating scratch-art balloon */}
      <svg
        width="64"
        height="112"
        viewBox="0 0 64 112"
        fill="none"
        className="hidden md:block absolute top-24 left-6 opacity-55 animate-float"
      >
        <ellipse cx="32" cy="34" rx="22" ry="27" fill="#53C8E8" fillOpacity="0.14" stroke="#53C8E8" strokeWidth="1.6" />
        <path d="M20 22 C20 16, 25 13, 29 13" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M29 61 L35 61 L32 66 Z" fill="#53C8E8" />
        <path d="M32 66 Q 24 80, 34 92 Q 39 101, 30 110" stroke="#53C8E8" strokeOpacity="0.55" strokeWidth="1.2" strokeLinecap="round" />
      </svg>

      {/* Right floating scratch-art balloon */}
      <svg
        width="56"
        height="104"
        viewBox="0 0 64 112"
        fill="none"
        style={{ animationDelay: '1.2s' }}
        className="hidden md:block absolute top-32 right-6 opacity-50 animate-float"
      >
        <ellipse cx="32" cy="34" rx="22" ry="27" fill="#F28BB2" fillOpacity="0.14" stroke="#F28BB2" strokeWidth="1.6" />
        <path d="M20 22 C20 16, 25 13, 29 13" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M29 61 L35 61 L32 66 Z" fill="#F28BB2" />
        <path d="M32 66 Q 40 80, 30 92 Q 25 101, 34 110" stroke="#F28BB2" strokeOpacity="0.55" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/**
 * Full-page glowing scratch-art / dark-board chalk background featuring
 * hand-drawn birthday cakes, bunting garlands, gift boxes, balloons, spirals,
 * and 8-point stars inspired by Manar's glowing drawings.
 */
export function ScratchBirthdayBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[15] overflow-hidden select-none mix-blend-screen"
      aria-hidden="true"
    >
      {/* Top-Left Corner Hand-Drawn Bunting & Swirl */}
      <svg
        viewBox="0 0 340 220"
        fill="none"
        className="absolute top-12 left-0 w-52 sm:w-72 md:w-80 opacity-[0.26]"
      >
        <path
          d="M-10 24 Q 115 92, 325 12"
          stroke="#4EE6B0"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path d="M28 40 L46 72 L66 47" stroke="#E7DF86" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M88 53 L106 86 L128 57" stroke="#F28BB2" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M154 57 L170 89 L192 54" stroke="#53C8E8" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M222 46 L238 77 L260 39" stroke="#A992F5" strokeWidth="1.5" strokeLinejoin="round" />
        {/* Little hanging chalk sparkles */}
        <path d="M140 112 V128 M132 120 H148 M135 115 L145 125 M145 115 L135 125" stroke="#E7DF86" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M56 122 C63 118, 69 125, 65 133 C60 140, 48 138, 46 129 C44 119, 55 111, 67 114" stroke="#53C8E8" strokeWidth="1.3" strokeLinecap="round" />
      </svg>

      {/* Top-Right Corner Hand-Drawn Bunting & Fairy Lights */}
      <svg
        viewBox="0 0 340 220"
        fill="none"
        className="absolute top-12 right-0 w-52 sm:w-72 md:w-80 opacity-[0.26]"
      >
        <path
          d="M350 24 Q 225 92, 15 12"
          stroke="#53C8E8"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path d="M312 40 L294 72 L274 47" stroke="#F28BB2" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M252 53 L234 86 L212 57" stroke="#4EE6B0" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M186 57 L170 89 L148 54" stroke="#E7DF86" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M118 46 L102 77 L80 39" stroke="#A992F5" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M276 116 V132 M268 124 H284 M271 119 L281 129 M281 119 L271 129" stroke="#4EE6B0" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="204" cy="116" r="2.2" fill="#E7DF86" />
        <circle cx="242" cy="148" r="1.8" fill="#F28BB2" />
      </svg>

      {/* Mid-Left Hand-Drawn Glowing Tiered Birthday Cake */}
      <svg
        viewBox="0 0 220 240"
        fill="none"
        className="absolute top-[36%] -left-4 sm:left-3 w-36 sm:w-48 md:w-56 opacity-[0.22]"
      >
        {/* Plate */}
        <path d="M24 202 Q 110 218, 196 202" stroke="#53C8E8" strokeWidth="1.8" strokeLinecap="round" />
        {/* Bottom tier */}
        <rect x="38" y="144" width="144" height="56" rx="8" stroke="#4EE6B0" strokeWidth="1.8" />
        {/* Scalloped frosting wave on bottom tier */}
        <path
          d="M38 158 Q 52 170, 66 158 Q 80 170, 94 158 Q 108 170, 122 158 Q 136 170, 150 158 Q 164 170, 182 158"
          stroke="#F28BB2"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Little decorative hearts/dots on bottom tier */}
        <circle cx="68" cy="182" r="2.5" stroke="#E7DF86" strokeWidth="1.3" />
        <circle cx="110" cy="182" r="2.5" stroke="#E7DF86" strokeWidth="1.3" />
        <circle cx="152" cy="182" r="2.5" stroke="#E7DF86" strokeWidth="1.3" />

        {/* Top tier */}
        <rect x="64" y="96" width="92" height="48" rx="7" stroke="#A992F5" strokeWidth="1.8" />
        <path
          d="M64 110 Q 76 121, 88 110 Q 100 121, 112 110 Q 124 121, 136 110 Q 148 121, 156 110"
          stroke="#4EE6B0"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Diagonal chalk stripes on top tier */}
        <path d="M84 126 L92 138 M108 126 L116 138 M132 126 L140 138" stroke="#53C8E8" strokeWidth="1.3" strokeLinecap="round" />

        {/* 3 Hand-drawn birthday candles */}
        <rect x="82" y="64" width="7" height="32" rx="2" stroke="#53C8E8" strokeWidth="1.5" />
        <rect x="106.5" y="56" width="7" height="40" rx="2" stroke="#E7DF86" strokeWidth="1.5" />
        <rect x="131" y="64" width="7" height="32" rx="2" stroke="#F28BB2" strokeWidth="1.5" />

        {/* Glowing teardrop candle flames */}
        <path d="M85.5 46 Q 91 54, 85.5 60 Q 80 54, 85.5 46 Z" stroke="#E7DF86" fill="#E7DF86" fillOpacity="0.22" strokeWidth="1.4" />
        <path d="M110 36 Q 116 45, 110 52 Q 104 45, 110 36 Z" stroke="#F5B971" fill="#E7DF86" fillOpacity="0.28" strokeWidth="1.4" />
        <path d="M134.5 46 Q 140 54, 134.5 60 Q 129 54, 134.5 46 Z" stroke="#E7DF86" fill="#E7DF86" fillOpacity="0.22" strokeWidth="1.4" />

        {/* Sparkle rays & stars around cake */}
        <path d="M40 76 V92 M32 84 H48 M35 79 L45 89 M45 79 L35 89" stroke="#E7DF86" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M180 68 V82 M173 75 H187" stroke="#4EE6B0" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M168 34 Q 176 26, 184 34 Q 184 44, 168 52 Q 152 44, 152 34 Q 160 26, 168 34 Z" stroke="#F28BB2" strokeWidth="1.3" />
      </svg>

      {/* Mid-Right Hand-Drawn Gift Box, Party Hat & Floating Balloons */}
      <svg
        viewBox="0 0 220 260"
        fill="none"
        className="absolute top-[42%] -right-4 sm:right-3 w-36 sm:w-48 md:w-56 opacity-[0.22]"
      >
        {/* Bouquet of 2 chalk balloons */}
        <ellipse cx="144" cy="64" rx="26" ry="32" stroke="#F28BB2" strokeWidth="1.6" />
        <path d="M132 50 C132 43, 138 39, 143 39" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M144 96 Q 134 118, 146 138" stroke="#F28BB2" strokeWidth="1.2" strokeLinecap="round" />

        <ellipse cx="96" cy="84" rx="22" ry="27" stroke="#53C8E8" strokeWidth="1.6" />
        <path d="M96 111 Q 108 130, 98 148" stroke="#53C8E8" strokeWidth="1.2" strokeLinecap="round" />

        {/* Hand-drawn Birthday Gift Box */}
        <rect x="64" y="164" width="94" height="66" rx="5" stroke="#4EE6B0" strokeWidth="1.7" />
        <rect x="58" y="150" width="106" height="16" rx="3" stroke="#E7DF86" strokeWidth="1.6" />
        {/* Vertical & horizontal ribbon */}
        <line x1="111" y1="150" x2="111" y2="230" stroke="#F28BB2" strokeWidth="1.6" />
        <line x1="64" y1="196" x2="158" y2="196" stroke="#F28BB2" strokeWidth="1.4" />
        {/* Ribbon bow */}
        <path d="M111 150 C96 132, 82 138, 90 148 C96 153, 106 151, 111 150 Z" stroke="#E7DF86" strokeWidth="1.5" />
        <path d="M111 150 C126 132, 140 138, 132 148 C126 153, 116 151, 111 150 Z" stroke="#E7DF86" strokeWidth="1.5" />

        {/* Spiral & Star */}
        <path d="M40 124 V138 M33 131 H47 M36 127 L44 135 M44 127 L36 135" stroke="#A992F5" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M174 124 C180 120, 186 127, 182 134 C177 141, 166 139, 165 130" stroke="#4EE6B0" strokeWidth="1.3" strokeLinecap="round" />
      </svg>

      {/* Bottom-Left Hand-Drawn Birthday Cupcake & Confetti Swirls */}
      <svg
        viewBox="0 0 200 200"
        fill="none"
        className="hidden sm:block absolute bottom-6 left-4 w-36 md:w-44 opacity-[0.2]"
      >
        {/* Cupcake wrapper */}
        <path d="M58 122 L68 172 H132 L142 122 Z" stroke="#53C8E8" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M78 124 L82 170 M100 124 V170 M122 124 L118 170" stroke="#53C8E8" strokeOpacity="0.65" strokeWidth="1.2" />
        {/* Frosted swirl dome */}
        <path
          d="M52 122 C48 102, 68 94, 78 96 C82 78, 118 78, 122 96 C132 94, 152 102, 148 122 Z"
          stroke="#F28BB2"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        {/* Single birthday candle on top */}
        <rect x="96" y="54" width="8" height="28" rx="2" stroke="#4EE6B0" strokeWidth="1.5" />
        <path d="M100 36 Q 106 44, 100 51 Q 94 44, 100 36 Z" stroke="#E7DF86" fill="#E7DF86" fillOpacity="0.25" strokeWidth="1.4" />
        {/* Sprinkles & stars */}
        <path d="M36 74 V86 M30 80 H42" stroke="#E7DF86" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M162 66 V78 M156 72 H168" stroke="#A992F5" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M76 106 L82 110 M112 104 L118 108 M96 98 L102 101" stroke="#E7DF86" strokeWidth="1.4" strokeLinecap="round" />
      </svg>

      {/* Bottom-Right Hand-Drawn Birthday Cake Slice & Party Hat */}
      <svg
        viewBox="0 0 210 210"
        fill="none"
        className="hidden sm:block absolute bottom-6 right-4 w-36 md:w-44 opacity-[0.2]"
      >
        {/* Party Hat */}
        <path d="M106 44 L62 152 Q 106 168, 150 152 Z" stroke="#A992F5" strokeWidth="1.7" strokeLinejoin="round" />
        {/* Stripes on party hat */}
        <path d="M89 86 Q 106 94, 123 86" stroke="#4EE6B0" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M76 118 Q 106 130, 136 118" stroke="#F28BB2" strokeWidth="1.4" strokeLinecap="round" />
        {/* Star pom-pom on top */}
        <path d="M106 24 V42 M97 33 H115 M100 27 L112 39 M112 27 L100 39" stroke="#E7DF86" strokeWidth="1.5" strokeLinecap="round" />
        {/* Curled festive streamers */}
        <path d="M40 120 Q 52 108, 44 96 Q 36 84, 50 74" stroke="#53C8E8" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M168 112 Q 180 100, 170 88 Q 160 76, 174 66" stroke="#4EE6B0" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="52" cy="144" r="2.2" fill="#E7DF86" />
        <circle cx="164" cy="142" r="2.2" fill="#F28BB2" />
      </svg>
    </div>
  );
}


