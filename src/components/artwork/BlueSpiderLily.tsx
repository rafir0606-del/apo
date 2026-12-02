import React, { useId } from 'react';

interface SpiderLilySingleProps {
  className?: string;
}

/**
 * Botanical Blue Spider Lily blossom with layered ruffled recurved petals,
 * delicate venation, and long curved stamens, strictly in sky blue, blue, and white.
 */
export const SpiderLilySingle: React.FC<SpiderLilySingleProps> = ({ className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const petalGrad = `lily-petal-${uid}`;
  const petalDeepGrad = `lily-petal-deep-${uid}`;
  const centerGlow = `lily-center-${uid}`;

  const petalAngles = [0, 60, 120, 180, 240, 300];
  const stamenAngles = [18, 78, 138, 198, 258, 318];

  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={petalGrad} x1="120" y1="120" x2="120" y2="16" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F3D75" />
          <stop offset="28%" stopColor="#15539E" />
          <stop offset="64%" stopColor="#38BDF8" />
          <stop offset="88%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id={petalDeepGrad} x1="120" y1="120" x2="120" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0B346B" />
          <stop offset="55%" stopColor="#2B7BBB" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
        <radialGradient id={centerGlow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor="#15539E" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Back layer petals for botanical depth */}
      <g opacity="0.76">
        {petalAngles.map((angle, i) => (
          <g key={`back-${i}`} transform={`rotate(${angle + 30} 120 120)`}>
            <path
              d="M120 120 C111 94, 100 68, 113 40 C117 31, 125 29, 128 38 C132 62, 128 92, 120 120 Z"
              fill={`url(#${petalDeepGrad})`}
            />
          </g>
        ))}
      </g>

      {/* Primary ruffled spider lily petals with crisp white rim & center rib */}
      <g>
        {petalAngles.map((angle, i) => (
          <g key={`front-${i}`} transform={`rotate(${angle} 120 120)`}>
            <path
              d="M120 120 C109 98, 98 73, 105 49 C109 36, 116 21, 123 19 C128 18, 131 31, 128 45 C126 56, 134 65, 131 78 C129 93, 125 107, 120 120 Z"
              fill={`url(#${petalGrad})`}
              stroke="#FFFFFF"
              strokeWidth="1"
              strokeOpacity="0.88"
            />
            <path
              d="M120 116 C117 90, 116 64, 122 28"
              stroke="#FFFFFF"
              strokeWidth="0.95"
              strokeOpacity="0.72"
              strokeLinecap="round"
            />
            <path
              d="M117 86 C113 72, 113 56, 117 42 M124 84 C126 70, 126 56, 124 42"
              stroke="#E3F2FD"
              strokeWidth="0.55"
              strokeOpacity="0.55"
              strokeLinecap="round"
            />
          </g>
        ))}
      </g>

      {/* Center glow */}
      <circle cx="120" cy="120" r="19" fill={`url(#${centerGlow})`} />

      {/* Long sweeping curved spider lily stamens */}
      <g>
        {stamenAngles.map((angle, i) => (
          <g key={`stamen-${i}`} transform={`rotate(${angle} 120 120)`}>
            <path
              d="M120 120 C123 84, 137 49, 165 21"
              stroke="#15539E"
              strokeWidth="1.65"
              strokeLinecap="round"
              opacity="0.88"
            />
            <path
              d="M120 120 C123 84, 137 49, 165 21"
              stroke="#BAE6FD"
              strokeWidth="0.8"
              strokeLinecap="round"
            />
            <ellipse
              cx="166.5"
              cy="19.5"
              rx="3.6"
              ry="2"
              transform="rotate(-35 166.5 19.5)"
              fill="#FFFFFF"
              stroke="#15539E"
              strokeWidth="1.1"
            />
          </g>
        ))}
      </g>

      {/* Luminous center pistil */}
      <circle cx="120" cy="120" r="5.8" fill="#FFFFFF" stroke="#15539E" strokeWidth="1.5" />
      <circle cx="120" cy="120" r="2.3" fill="#38BDF8" />
    </svg>
  );
};

/**
 * 3-blossom Blue Spider Lily cluster with delicate sky-blue leaves,
 * anchored to the top-right corner of the Page 1 photo frame.
 */
export const SpiderLilyCluster: React.FC<{ className?: string }> = ({ className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const leafGrad = `cluster-leaf-${uid}`;
  const hasPosition = /\b(absolute|fixed|sticky|relative)\b/.test(className);

  return (
    <div
      className={`${hasPosition ? '' : 'relative '}select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 260 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_10px_18px_rgba(21,83,158,0.16)]"
      >
        <defs>
          <linearGradient id={leafGrad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#15539E" />
            <stop offset="60%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#BAE6FD" />
          </linearGradient>
        </defs>
        <path
          d="M52 72 C24 52, 14 26, 20 14 C36 22, 62 42, 78 68 Z"
          fill={`url(#${leafGrad})`}
          opacity="0.82"
        />
        <path
          d="M188 142 C218 144, 240 162, 246 178 C224 182, 198 172, 176 156 Z"
          fill={`url(#${leafGrad})`}
          opacity="0.76"
        />
        <path
          d="M150 48 C176 26, 208 24, 224 32 C214 52, 188 68, 158 70 Z"
          fill={`url(#${leafGrad})`}
          opacity="0.7"
        />
      </svg>

      <div className="absolute -top-3 left-[12%] w-[58%] h-[58%] rotate-[-14deg] drop-shadow-[0_6px_12px_rgba(21,83,158,0.18)]">
        <SpiderLilySingle className="w-full h-full" />
      </div>

      <div className="absolute top-[16%] right-0 w-[56%] h-[56%] rotate-[24deg] drop-shadow-[0_6px_12px_rgba(21,83,158,0.18)]">
        <SpiderLilySingle className="w-full h-full" />
      </div>

      <div className="absolute bottom-[4%] left-[18%] w-[64%] h-[64%] rotate-[6deg] drop-shadow-[0_10px_16px_rgba(11,52,107,0.22)]">
        <SpiderLilySingle className="w-full h-full" />
      </div>
    </div>
  );
};

/**
 * Corner floral spray for the envelope (Page 5) and letter sheet (Page 6).
 */
export const SpiderLilyCorner: React.FC<{ className?: string }> = ({ className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const sprayGrad = `corner-spray-${uid}`;

  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={sprayGrad} x1="0" y1="0" x2="160" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#15539E" />
          <stop offset="55%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#E3F2FD" />
        </linearGradient>
      </defs>
      <path
        d="M12 18 C48 22, 82 44, 114 82"
        stroke="#2B7BBB"
        strokeWidth="1.4"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      <path
        d="M18 14 C38 48, 42 86, 36 126"
        stroke="#2B7BBB"
        strokeWidth="1.4"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      <path
        d="M48 30 C64 16, 86 14, 98 24 C84 36, 64 42, 48 30 Z"
        fill={`url(#${sprayGrad})`}
        opacity="0.58"
      />
      <path
        d="M28 54 C14 70, 14 92, 26 106 C38 92, 40 70, 28 54 Z"
        fill={`url(#${sprayGrad})`}
        opacity="0.52"
      />
      <g transform="translate(-8, -8) scale(0.56)">
        <SpiderLilySingle className="w-[240px] h-[240px]" />
      </g>
    </svg>
  );
};

/**
 * Atmospheric sky-blue & white background layer with flowing abstract curves,
 * balanced floral silhouettes, tiny glowing sparkles, and gentle drifting petals
 * shared across all 8 scenes without distracting from central content.
 */
export const FloralBackdrop: React.FC = () => {
  const sparkles = [
    { left: '9%', top: '16%', size: 12, delay: '0s', kind: 'star' },
    { left: '22%', top: '82%', size: 8, delay: '1.1s', kind: 'dot' },
    { left: '84%', top: '14%', size: 13, delay: '0.6s', kind: 'star' },
    { left: '91%', top: '42%', size: 7, delay: '2.2s', kind: 'dot' },
    { left: '12%', top: '54%', size: 7, delay: '1.7s', kind: 'dot' },
    { left: '76%', top: '84%', size: 12, delay: '2.8s', kind: 'star' },
    { left: '46%', top: '9%', size: 9, delay: '1.9s', kind: 'star' },
    { left: '63%', top: '90%', size: 7, delay: '3.2s', kind: 'dot' },
  ] as const;

  const petals = [
    { left: '13%', top: '24%', delay: '0s', size: 12 },
    { left: '79%', top: '19%', delay: '2.4s', size: 10 },
    { left: '64%', top: '71%', delay: '4.2s', size: 11 },
    { left: '28%', top: '68%', delay: '1.5s', size: 9 },
    { left: '88%', top: '58%', delay: '3.3s', size: 10 },
  ] as const;

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Multi-layered sky-blue & porcelain-white ambient washes */}
      <div
        className="absolute -top-36 -left-24 w-[620px] h-[520px] rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(255,255,255,0.92) 0%, rgba(186,230,253,0.34) 48%, rgba(227,242,253,0) 76%)',
        }}
      />
      <div
        className="absolute -bottom-32 -right-24 w-[660px] h-[560px] rounded-full opacity-50"
        style={{
          background:
            'radial-gradient(circle, rgba(125,211,252,0.28) 0%, rgba(186,230,253,0.2) 52%, rgba(227,242,253,0) 78%)',
        }}
      />

      {/* Delicate sweeping abstract curves & luminous ribbons */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full opacity-70"
      >
        <defs>
          <linearGradient id="backdrop-ribbon-a" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#BAE6FD" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="backdrop-ribbon-b" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.32" />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M-80 180 C240 60, 520 260, 860 150 C1120 66, 1310 140, 1520 74"
          stroke="url(#backdrop-ribbon-a)"
          strokeWidth="1.6"
        />
        <path
          d="M-60 218 C270 104, 540 296, 880 190 C1130 112, 1325 182, 1520 120"
          stroke="#FFFFFF"
          strokeOpacity="0.48"
          strokeWidth="0.9"
        />
        <path
          d="M-90 735 C220 630, 480 805, 820 715 C1100 640, 1290 770, 1530 685"
          stroke="url(#backdrop-ribbon-b)"
          strokeWidth="1.6"
        />
        <path
          d="M-70 772 C240 676, 510 832, 850 752 C1120 688, 1300 802, 1530 726"
          stroke="#BAE6FD"
          strokeOpacity="0.38"
          strokeWidth="0.95"
        />
        <circle
          cx="180"
          cy="140"
          r="92"
          stroke="#FFFFFF"
          strokeOpacity="0.36"
          strokeWidth="0.9"
          strokeDasharray="4 6"
        />
        <circle
          cx="1270"
          cy="760"
          r="116"
          stroke="#7DD3FC"
          strokeOpacity="0.28"
          strokeWidth="0.9"
          strokeDasharray="4 7"
        />
      </svg>

      {/* Top-left atmospheric floral silhouette */}
      <div className="absolute -top-24 -left-24 w-88 h-88 opacity-[0.11] animate-float-slow">
        <SpiderLilySingle className="w-full h-full" />
      </div>

      {/* Bottom-right atmospheric floral silhouette */}
      <div
        className="absolute -bottom-28 -right-24 w-[420px] h-[420px] opacity-[0.11] animate-float-slow"
        style={{ animationDelay: '2.1s' }}
      >
        <SpiderLilySingle className="w-full h-full rotate-45" />
      </div>

      {/* Secondary soft mid-right & bottom-left floral halos for frame balance */}
      <div
        className="hidden lg:block absolute top-[16%] -right-16 w-64 h-64 opacity-[0.065] animate-float-gentle"
        style={{ animationDelay: '1.1s' }}
      >
        <SpiderLilySingle className="w-full h-full -rotate-12" />
      </div>
      <div
        className="hidden lg:block absolute bottom-[12%] -left-20 w-56 h-56 opacity-[0.055] animate-float-gentle"
        style={{ animationDelay: '2.8s' }}
      >
        <SpiderLilySingle className="w-full h-full rotate-24" />
      </div>

      {/* Subtle perimeter glowing star sparkles & luminous motes */}
      {sparkles.map((sparkle, idx) =>
        sparkle.kind === 'star' ? (
          <svg
            key={`sparkle-${idx}`}
            viewBox="0 0 24 24"
            className="absolute animate-twinkle-soft"
            style={{
              left: sparkle.left,
              top: sparkle.top,
              width: sparkle.size,
              height: sparkle.size,
              animationDelay: sparkle.delay,
            }}
          >
            <path
              d="M12 1 L14.4 9.6 L23 12 L14.4 14.4 L12 23 L9.6 14.4 L1 12 L9.6 9.6 Z"
              fill="#FFFFFF"
              stroke="#7DD3FC"
              strokeWidth="0.9"
            />
          </svg>
        ) : (
          <div
            key={`sparkle-${idx}`}
            className="absolute rounded-full bg-[#FFFFFF] shadow-[0_0_10px_rgba(125,211,252,0.85)] animate-twinkle-soft"
            style={{
              left: sparkle.left,
              top: sparkle.top,
              width: sparkle.size,
              height: sparkle.size,
              animationDelay: sparkle.delay,
            }}
          />
        )
      )}

      {/* Lightweight drifting sky-blue & white petals */}
      {petals.map((petal, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          className="absolute animate-petal-drift"
          style={{
            left: petal.left,
            top: petal.top,
            width: petal.size,
            height: petal.size,
            animationDelay: petal.delay,
          }}
        >
          <path
            d="M12 2 C16 7, 17 15, 12 22 C7 15, 8 7, 12 2 Z"
            fill="#7DD3FC"
            fillOpacity="0.62"
            stroke="#FFFFFF"
            strokeWidth="0.8"
          />
        </svg>
      ))}

      {/* Soft ambient porcelain-white center wash so content remains crisp */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[840px] h-[560px] rounded-full opacity-48"
        style={{
          background:
            'radial-gradient(circle, rgba(255,255,255,0.92) 0%, rgba(186,230,253,0.26) 54%, rgba(227,242,253,0) 78%)',
        }}
      />
    </div>
  );
};
