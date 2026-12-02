import React, { useId } from 'react';

/**
 * Multi-layered ruffled botanical blossom with concentric petal whorls and fine venation,
 * strictly in white, sky blue, and blue.
 */
export const LayeredPeonyBlossom: React.FC<{
  className?: string;
  tone?: 'royal' | 'sky' | 'porcelain';
}> = ({ className = '', tone = 'sky' }) => {
  const uid = useId().replace(/:/g, '');
  const outerGrad = `peony-outer-${uid}`;
  const midGrad = `peony-mid-${uid}`;
  const innerGrad = `peony-inner-${uid}`;
  const centerGlow = `peony-glow-${uid}`;

  const outerAngles = [0, 45, 90, 135, 180, 225, 270, 315];
  const innerAngles = [0, 60, 120, 180, 240, 300];

  const outerStart =
    tone === 'royal' ? '#0F3D75' : tone === 'sky' ? '#15539E' : '#2B7BBB';
  const outerMid =
    tone === 'royal' ? '#2B7BBB' : tone === 'sky' ? '#38BDF8' : '#7DD3FC';
  const midStart =
    tone === 'royal' ? '#15539E' : tone === 'sky' ? '#2B7BBB' : '#7DD3FC';

  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={outerGrad} x1="110" y1="110" x2="110" y2="16" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={outerStart} />
          <stop offset="56%" stopColor={outerMid} />
          <stop offset="92%" stopColor="#E3F2FD" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id={midGrad} x1="110" y1="110" x2="110" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={midStart} />
          <stop offset="60%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id={innerGrad} x1="110" y1="110" x2="110" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="70%" stopColor="#E3F2FD" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        <radialGradient id={centerGlow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#BAE6FD" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Outer broad ruffled petals */}
      <g opacity="0.92">
        {outerAngles.map((angle, i) => (
          <g key={`o-${i}`} transform={`rotate(${angle} 110 110)`}>
            <path
              d="M110 110 C92 84, 83 52, 95 28 C102 16, 118 16, 125 28 C137 52, 128 84, 110 110 Z"
              fill={`url(#${outerGrad})`}
              stroke="#FFFFFF"
              strokeWidth="1.15"
            />
            <path
              d="M110 102 C108 78, 108 52, 110 30"
              stroke="#FFFFFF"
              strokeOpacity="0.55"
              strokeWidth="0.8"
              strokeLinecap="round"
            />
          </g>
        ))}
      </g>

      {/* Mid whorl petals */}
      <g opacity="0.95">
        {outerAngles.map((angle, i) => (
          <g key={`m-${i}`} transform={`rotate(${angle + 22.5} 110 110)`}>
            <path
              d="M110 110 C96 89, 92 64, 101 44 C106 34, 114 34, 119 44 C128 64, 124 89, 110 110 Z"
              fill={`url(#${midGrad})`}
              stroke="#FFFFFF"
              strokeWidth="1"
            />
          </g>
        ))}
      </g>

      {/* Inner luminous petals */}
      <g>
        {innerAngles.map((angle, i) => (
          <g key={`in-${i}`} transform={`rotate(${angle + 12} 110 110)`}>
            <path
              d="M110 110 C101 94, 99 76, 105 62 C108 55, 112 55, 115 62 C121 76, 119 94, 110 110 Z"
              fill={`url(#${innerGrad})`}
              stroke="#FFFFFF"
              strokeWidth="0.9"
            />
          </g>
        ))}
      </g>

      <circle cx="110" cy="110" r="22" fill={`url(#${centerGlow})`} />
      <circle cx="110" cy="110" r="9.5" fill="#FFFFFF" stroke="#15539E" strokeWidth="1.5" />
      <circle cx="110" cy="110" r="4" fill="#38BDF8" />
    </svg>
  );
};

/**
 * Graceful curved 6-petal starburst lily blossom with slender curving stamens.
 */
export const StarburstLilyBlossom: React.FC<{
  className?: string;
}> = ({ className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const petalGrad = `star-petal-${uid}`;
  const angles = [0, 60, 120, 180, 240, 300];

  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={petalGrad} x1="100" y1="100" x2="100" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#15539E" />
          <stop offset="48%" stopColor="#38BDF8" />
          <stop offset="86%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>

      <g opacity="0.68">
        {angles.map((angle, i) => (
          <g key={`sb-${i}`} transform={`rotate(${angle + 30} 100 100)`}>
            <path
              d="M100 100 C92 78, 90 54, 100 34 C110 54, 108 78, 100 100 Z"
              fill="#7DD3FC"
            />
          </g>
        ))}
      </g>

      <g>
        {angles.map((angle, i) => (
          <g key={`sf-${i}`} transform={`rotate(${angle} 100 100)`}>
            <path
              d="M100 100 C88 76, 86 44, 100 18 C114 44, 112 76, 100 100 Z"
              fill={`url(#${petalGrad})`}
              stroke="#FFFFFF"
              strokeWidth="1.1"
            />
            <path
              d="M100 94 C99 70, 99 46, 100 26"
              stroke="#FFFFFF"
              strokeOpacity="0.7"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
          </g>
        ))}
      </g>

      {angles.map((angle, i) => (
        <g key={`st-${i}`} transform={`rotate(${angle + 25} 100 100)`}>
          <path
            d="M100 100 C105 76, 114 54, 128 38"
            stroke="#15539E"
            strokeWidth="1.2"
            strokeOpacity="0.82"
            strokeLinecap="round"
          />
          <circle cx="129" cy="37" r="2.3" fill="#FFFFFF" stroke="#15539E" strokeWidth="1" />
        </g>
      ))}

      <circle cx="100" cy="100" r="6.5" fill="#FFFFFF" stroke="#15539E" strokeWidth="1.4" />
      <circle cx="100" cy="100" r="2.6" fill="#38BDF8" />
    </svg>
  );
};

/**
 * Tiny delicate 5-petal blossom for small and subtle garden accents.
 */
export const TinyForgetMeNot: React.FC<{
  className?: string;
  pale?: boolean;
}> = ({ className = '', pale = false }) => {
  const uid = useId().replace(/:/g, '');
  const grad = `tiny-bloom-${uid}`;
  const angles = [0, 72, 144, 216, 288];

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={grad} cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor={pale ? '#BAE6FD' : '#2B7BBB'} />
          <stop offset="60%" stopColor={pale ? '#E3F2FD' : '#7DD3FC'} />
          <stop offset="100%" stopColor="#FFFFFF" />
        </radialGradient>
      </defs>

      {angles.map((angle, i) => (
        <g key={i} transform={`rotate(${angle} 50 50)`}>
          <path
            d="M50 50 C38 36, 36 16, 50 12 C64 16, 62 36, 50 50 Z"
            fill={`url(#${grad})`}
            stroke="#FFFFFF"
            strokeWidth="1.2"
          />
        </g>
      ))}
      <circle cx="50" cy="50" r="6.5" fill="#FFFFFF" stroke="#2B7BBB" strokeWidth="1.3" />
      <circle cx="50" cy="50" r="2.6" fill="#38BDF8" />
    </svg>
  );
};

/**
 * Sweeping asymmetrical curved stem rising from the bottom-left edge with unfolding leaves & buds.
 */
export const AsymmetricStemLeft: React.FC<{ className?: string }> = ({ className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const leafGrad = `stem-left-leaf-${uid}`;

  return (
    <svg
      viewBox="0 0 420 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={leafGrad} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#15539E" />
          <stop offset="58%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#E3F2FD" />
        </linearGradient>
      </defs>

      {/* Primary sweeping curved stem */}
      <path
        d="M-12 430 C48 350, 96 292, 138 214 C168 158, 198 112, 236 68"
        stroke="#2B7BBB"
        strokeWidth="2.6"
        strokeOpacity="0.72"
        strokeLinecap="round"
        className="garden-stem-path"
        style={{ ['--seq-delay' as string]: '0.55s', ['--seq-dur' as string]: '1.8s' }}
      />

      {/* Secondary branching stem reaching rightward */}
      <path
        d="M114 256 C168 258, 224 274, 294 310"
        stroke="#38BDF8"
        strokeWidth="1.8"
        strokeOpacity="0.68"
        strokeLinecap="round"
        className="garden-stem-path"
        style={{ ['--seq-delay' as string]: '1.15s', ['--seq-dur' as string]: '1.5s' }}
      />

      {/* Fine upper tendril */}
      <path
        d="M168 164 C132 132, 92 122, 54 134"
        stroke="#7DD3FC"
        strokeWidth="1.5"
        strokeOpacity="0.75"
        strokeLinecap="round"
        className="garden-stem-path"
        style={{ ['--seq-delay' as string]: '1.35s', ['--seq-dur' as string]: '1.4s' }}
      />

      {/* Unfolding botanical leaves */}
      <g className="garden-leaf" style={{ ['--seq-delay' as string]: '1.1s', ['--seq-dur' as string]: '1s' }}>
        <path
          d="M78 318 C46 286, 40 248, 56 226 C82 246, 94 282, 78 318 Z"
          fill={`url(#${leafGrad})`}
          opacity="0.76"
        />
      </g>
      <g className="garden-leaf" style={{ ['--seq-delay' as string]: '1.35s', ['--seq-dur' as string]: '1s' }}>
        <path
          d="M126 246 C158 216, 198 206, 226 220 C200 248, 162 258, 126 246 Z"
          fill={`url(#${leafGrad})`}
          opacity="0.72"
        />
      </g>
      <g className="garden-leaf" style={{ ['--seq-delay' as string]: '1.55s', ['--seq-dur' as string]: '0.95s' }}>
        <path
          d="M162 174 C188 152, 220 148, 242 158 C222 180, 190 186, 162 174 Z"
          fill={`url(#${leafGrad})`}
          opacity="0.68"
        />
      </g>
      <g className="garden-leaf" style={{ ['--seq-delay' as string]: '1.75s', ['--seq-dur' as string]: '0.95s' }}>
        <path
          d="M214 274 C228 298, 250 314, 274 316 C264 290, 240 274, 214 274 Z"
          fill={`url(#${leafGrad})`}
          opacity="0.7"
        />
      </g>

      {/* Delicate closed buds */}
      <g className="garden-leaf" style={{ ['--seq-delay' as string]: '1.85s', ['--seq-dur' as string]: '0.85s' }}>
        <path
          d="M52 134 C38 124, 30 110, 34 98 C48 104, 58 118, 52 134 Z"
          fill="#FFFFFF"
          stroke="#38BDF8"
          strokeWidth="1.2"
        />
        <circle cx="238" cy="66" r="5" fill="#FFFFFF" stroke="#2B7BBB" strokeWidth="1.4" />
      </g>
    </svg>
  );
};

/**
 * Cascading upper-right canopy vine sweeping gently inward and downward.
 */
export const CascadingVineTopRight: React.FC<{ className?: string }> = ({ className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const leafGrad = `vine-tr-leaf-${uid}`;

  return (
    <svg
      viewBox="0 0 440 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={leafGrad} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#15539E" />
          <stop offset="55%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#E3F2FD" />
        </linearGradient>
      </defs>

      <path
        d="M452 18 C362 46, 286 92, 224 164 C188 206, 168 248, 160 288"
        stroke="#2B7BBB"
        strokeWidth="2.3"
        strokeOpacity="0.68"
        strokeLinecap="round"
        className="garden-stem-path"
        style={{ ['--seq-delay' as string]: '1.05s', ['--seq-dur' as string]: '1.75s' }}
      />
      <path
        d="M322 72 C264 46, 206 38, 146 52"
        stroke="#38BDF8"
        strokeWidth="1.7"
        strokeOpacity="0.68"
        strokeLinecap="round"
        className="garden-stem-path"
        style={{ ['--seq-delay' as string]: '1.5s', ['--seq-dur' as string]: '1.4s' }}
      />
      <path
        d="M254 132 C288 158, 316 192, 330 232"
        stroke="#7DD3FC"
        strokeWidth="1.5"
        strokeOpacity="0.72"
        strokeLinecap="round"
        className="garden-stem-path"
        style={{ ['--seq-delay' as string]: '1.75s', ['--seq-dur' as string]: '1.35s' }}
      />

      <g className="garden-leaf" style={{ ['--seq-delay' as string]: '1.65s', ['--seq-dur' as string]: '0.95s' }}>
        <path
          d="M350 58 C366 84, 356 116, 332 134 C316 108, 324 76, 350 58 Z"
          fill={`url(#${leafGrad})`}
          opacity="0.74"
        />
      </g>
      <g className="garden-leaf" style={{ ['--seq-delay' as string]: '1.9s', ['--seq-dur' as string]: '0.95s' }}>
        <path
          d="M276 110 C244 102, 212 114, 196 136 C224 146, 256 136, 276 110 Z"
          fill={`url(#${leafGrad})`}
          opacity="0.7"
        />
      </g>
      <g className="garden-leaf" style={{ ['--seq-delay' as string]: '2.1s', ['--seq-dur' as string]: '0.95s' }}>
        <path
          d="M206 188 C176 190, 152 208, 140 232 C168 234, 194 214, 206 188 Z"
          fill={`url(#${leafGrad})`}
          opacity="0.68"
        />
      </g>

      <g className="garden-leaf" style={{ ['--seq-delay' as string]: '2.25s', ['--seq-dur' as string]: '0.85s' }}>
        <circle cx="144" cy="52" r="4.8" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.4" />
        <circle cx="331" cy="234" r="4.5" fill="#E3F2FD" stroke="#2B7BBB" strokeWidth="1.3" />
      </g>
    </svg>
  );
};

/**
 * Low sweeping meadow stem hugging the bottom-right edge for asymmetric depth.
 */
export const MeadowArchBottomRight: React.FC<{ className?: string }> = ({ className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const leafGrad = `meadow-br-leaf-${uid}`;

  return (
    <svg
      viewBox="0 0 460 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={leafGrad} x1="100%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#0F3D75" />
          <stop offset="55%" stopColor="#2B7BBB" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </linearGradient>
      </defs>

      <path
        d="M472 246 C380 238, 294 210, 214 156 C168 124, 128 110, 86 108"
        stroke="#2B7BBB"
        strokeWidth="2.3"
        strokeOpacity="0.68"
        strokeLinecap="round"
        className="garden-stem-path"
        style={{ ['--seq-delay' as string]: '1.75s', ['--seq-dur' as string]: '1.65s' }}
      />
      <path
        d="M320 212 C282 170, 266 122, 268 72"
        stroke="#38BDF8"
        strokeWidth="1.6"
        strokeOpacity="0.65"
        strokeLinecap="round"
        className="garden-stem-path"
        style={{ ['--seq-delay' as string]: '2.1s', ['--seq-dur' as string]: '1.3s' }}
      />

      <g className="garden-leaf" style={{ ['--seq-delay' as string]: '2.25s', ['--seq-dur' as string]: '0.95s' }}>
        <path
          d="M366 230 C368 196, 386 168, 412 152 C416 184, 396 214, 366 230 Z"
          fill={`url(#${leafGrad})`}
          opacity="0.7"
        />
      </g>
      <g className="garden-leaf" style={{ ['--seq-delay' as string]: '2.45s', ['--seq-dur' as string]: '0.95s' }}>
        <path
          d="M254 180 C222 184, 192 204, 174 228 C206 230, 236 208, 254 180 Z"
          fill={`url(#${leafGrad})`}
          opacity="0.72"
        />
      </g>
      <g className="garden-leaf" style={{ ['--seq-delay' as string]: '2.65s', ['--seq-dur' as string]: '0.9s' }}>
        <circle cx="84" cy="108" r="4.8" fill="#FFFFFF" stroke="#2B7BBB" strokeWidth="1.3" />
      </g>
    </svg>
  );
};

/**
 * Slender asymmetrical upper-left botanical branch reaching gently toward the porcelain peony & tiny bloom.
 */
export const DelicateBranchTopLeft: React.FC<{ className?: string }> = ({ className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const leafGrad = `branch-tl-leaf-${uid}`;

  return (
    <svg
      viewBox="0 0 340 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={leafGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#15539E" />
          <stop offset="55%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#E3F2FD" />
        </linearGradient>
      </defs>

      <path
        d="M-10 34 C58 46, 126 70, 198 92 C236 104, 270 100, 304 86"
        stroke="#2B7BBB"
        strokeWidth="1.8"
        strokeOpacity="0.6"
        strokeLinecap="round"
        className="garden-stem-path"
        style={{ ['--seq-delay' as string]: '1.8s', ['--seq-dur' as string]: '1.65s' }}
      />
      <path
        d="M74 56 C82 104, 88 156, 82 214"
        stroke="#38BDF8"
        strokeWidth="1.5"
        strokeOpacity="0.62"
        strokeLinecap="round"
        className="garden-stem-path"
        style={{ ['--seq-delay' as string]: '2.15s', ['--seq-dur' as string]: '1.4s' }}
      />

      <g className="garden-leaf" style={{ ['--seq-delay' as string]: '2.3s', ['--seq-dur' as string]: '0.95s' }}>
        <path
          d="M114 66 C132 42, 162 32, 184 40 C166 64, 138 76, 114 66 Z"
          fill={`url(#${leafGrad})`}
          opacity="0.68"
        />
      </g>
      <g className="garden-leaf" style={{ ['--seq-delay' as string]: '2.5s', ['--seq-dur' as string]: '0.95s' }}>
        <path
          d="M80 124 C54 128, 36 146, 28 168 C54 166, 74 148, 80 124 Z"
          fill={`url(#${leafGrad})`}
          opacity="0.64"
        />
      </g>
      <g className="garden-leaf" style={{ ['--seq-delay' as string]: '2.7s', ['--seq-dur' as string]: '0.85s' }}>
        <circle cx="306" cy="85" r="4.2" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.2" />
      </g>
    </svg>
  );
};
