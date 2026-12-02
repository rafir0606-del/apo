import React, { useId } from 'react';

export type CatMood = 'walking' | 'surprised' | 'looking';

interface WalkingBlackCatProps {
  className?: string;
  mood?: CatMood;
  facing?: 1 | -1;
}

/**
 * Cute animated Black Cat drawn in black fur tones (#0D1017 / #1A202C)
 * with sky-blue & white eyes, blinking, gentle tail sway, alternating walking legs,
 * a cute surprised reaction on wrong password, and an upward gaze toward the heart on unlock.
 */
export const WalkingBlackCat: React.FC<WalkingBlackCatProps> = ({
  className = '',
  mood = 'walking',
  facing = 1,
}) => {
  const uid = useId().replace(/:/g, '');
  const furGrad = `cat-fur-${uid}`;
  const eyeGrad = `cat-eye-${uid}`;
  const isPaused = mood !== 'walking';

  return (
    <div
      data-testid="walking-black-cat"
      data-mood={mood}
      className={`relative select-none pointer-events-none ${isPaused ? 'cat-walk-paused' : ''} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 210 175"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
        style={{
          transform: `scaleX(${facing})`,
          transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <defs>
          <linearGradient id={furGrad} x1="60" y1="35" x2="150" y2="155" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1A202C" />
            <stop offset="55%" stopColor="#0D1017" />
            <stop offset="100%" stopColor="#06080C" />
          </linearGradient>
          <radialGradient id={eyeGrad} cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#7DD3FC" />
            <stop offset="100%" stopColor="#2B7BBB" />
          </radialGradient>
        </defs>

        {/* Soft sky-blue ground shadow under paws */}
        <ellipse cx="105" cy="154" rx="54" ry="8" fill="#7DD3FC" fillOpacity="0.32" />

        {/* Surprised alert mark (sky-blue/white) above head when password is wrong */}
        {mood === 'surprised' && (
          <g transform="translate(154, 14)">
            <path
              d="M6 0 L10 14 M6 19.5 L6 20.5"
              stroke="#2B7BBB"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M17 6 L24 3"
              stroke="#38BDF8"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Gently curling & swaying black tail (perks alertly when surprised/looking) */}
        <g
          className="animate-cat-tail"
          style={
            mood === 'surprised'
              ? { transform: 'rotate(20deg)', transition: 'transform 200ms ease' }
              : mood === 'looking'
                ? { transform: 'rotate(10deg)', transition: 'transform 300ms ease' }
                : undefined
          }
        >
          <path
            d="M54 106 C28 102, 16 74, 29 52 C35 42, 46 43, 44 53 C36 69, 43 88, 60 95 Z"
            fill={`url(#${furGrad})`}
            stroke="#06080C"
            strokeWidth="1.2"
          />
          <circle cx="35" cy="48" r="4" fill="#1A202C" />
        </g>

        {/* Body & Articulated Legs */}
        <g
          className="animate-cat-bob"
          style={
            mood === 'surprised'
              ? { transform: 'translateY(-3px)', transition: 'transform 160ms ease-out' }
              : undefined
          }
        >
          {/* Far-side legs (diagonal walking pair) */}
          <g style={{ transformOrigin: '72px 118px' }} className="animate-cat-leg-b">
            <path
              d="M65 114 C62 128, 60 140, 62 149 C63 153, 71 153, 73 148 C75 139, 77 126, 78 116 Z"
              fill="#06080C"
            />
          </g>
          <g style={{ transformOrigin: '124px 116px' }} className="animate-cat-leg-a">
            <path
              d="M118 114 C116 128, 117 140, 119 149 C120 153, 128 153, 130 148 C131 139, 131 126, 130 116 Z"
              fill="#06080C"
            />
          </g>

          {/* Rounded plump torso */}
          <ellipse cx="97" cy="106" rx="41" ry="26" fill={`url(#${furGrad})`} />
          <path
            d="M126 92 C137 98, 140 114, 130 123 C124 127, 117 123, 118 114 C119 104, 121 96, 126 92 Z"
            fill="#1A202C"
          />

          {/* Near-side legs */}
          <g style={{ transformOrigin: '78px 118px' }} className="animate-cat-leg-a">
            <path
              d="M71 114 C69 129, 68 141, 70 150 C71 154, 80 154, 82 149 C84 139, 85 127, 85 116 Z"
              fill="#0D1017"
              stroke="#1A202C"
              strokeWidth="0.9"
            />
            <ellipse cx="77" cy="150" rx="5.5" ry="3.2" fill="#1A202C" />
          </g>
          <g style={{ transformOrigin: '132px 116px' }} className="animate-cat-leg-b">
            <path
              d="M126 114 C126 129, 126 141, 128 150 C129 154, 138 154, 139 149 C140 139, 139 126, 138 115 Z"
              fill="#0D1017"
              stroke="#1A202C"
              strokeWidth="0.9"
            />
            <ellipse cx="134" cy="150" rx="5.5" ry="3.2" fill="#1A202C" />
          </g>

          {/* Sky-blue collar & heart charm */}
          <path
            d="M119 88 Q135 97 148 86"
            stroke="#38BDF8"
            strokeWidth="4.2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M136 93 C136 90.5, 132.5 90.5, 132.5 93 C132.5 95.8, 136 98.2, 136 98.2 C136 98.2, 139.5 95.8, 139.5 93 C139.5 90.5, 136 90.5, 136 93 Z"
            fill="#BAE6FD"
            stroke="#FFFFFF"
            strokeWidth="0.7"
          />

          {/* Head Group with walking nod, surprised tilt, or upward gaze toward the heart */}
          <g
            className={mood === 'walking' ? 'animate-cat-head' : ''}
            style={{
              transformOrigin: '139px 78px',
              transform:
                mood === 'surprised'
                  ? 'rotate(-10deg) translateY(-2px)'
                  : mood === 'looking'
                    ? 'rotate(-16deg) translateY(-3px)'
                    : undefined,
              transition: 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Pointed Ears */}
            <path d="M114 54 L109 24 L132 42 Z" fill="#0D1017" stroke="#1A202C" strokeWidth="1" />
            <path d="M148 42 L168 23 L165 55 Z" fill="#0D1017" stroke="#1A202C" strokeWidth="1" />
            <path d="M116 49 L113 31 L128 43 Z" fill="#2B7BBB" fillOpacity="0.45" />
            <path d="M150 43 L163 30 L161 50 Z" fill="#2B7BBB" fillOpacity="0.45" />

            {/* Rounded Face */}
            <ellipse cx="139" cy="65" rx="28" ry="24" fill={`url(#${furGrad})`} />

            {/* Luminous Sky-Blue Eyes (wide when surprised, glancing upward when looking) */}
            <g className={mood === 'walking' ? 'animate-cat-blink' : ''}>
              <ellipse
                cx="129"
                cy={mood === 'looking' ? 61 : 64}
                rx={mood === 'surprised' ? 6.6 : 5.6}
                ry={mood === 'surprised' ? 7.2 : 6.2}
                fill={`url(#${eyeGrad})`}
              />
              <ellipse
                cx="151"
                cy={mood === 'looking' ? 61 : 64}
                rx={mood === 'surprised' ? 6.6 : 5.6}
                ry={mood === 'surprised' ? 7.2 : 6.2}
                fill={`url(#${eyeGrad})`}
              />
              <ellipse
                cx={mood === 'looking' ? 129 : 130}
                cy={mood === 'looking' ? 58.5 : 64.5}
                rx={mood === 'surprised' ? 2.0 : 2.3}
                ry={mood === 'surprised' ? 3.2 : 3.8}
                fill="#06080C"
              />
              <ellipse
                cx={mood === 'looking' ? 151 : 152}
                cy={mood === 'looking' ? 58.5 : 64.5}
                rx={mood === 'surprised' ? 2.0 : 2.3}
                ry={mood === 'surprised' ? 3.2 : 3.8}
                fill="#06080C"
              />
              <circle cx="128" cy={mood === 'looking' ? 56.5 : 61.8} r="1.7" fill="#FFFFFF" />
              <circle cx="150" cy={mood === 'looking' ? 56.5 : 61.8} r="1.7" fill="#FFFFFF" />
            </g>

            {/* Nose & expressive mouth ('o' when surprised, ':3' otherwise) */}
            <path d="M138 71 L143 71 L140.5 74 Z" fill="#7DD3FC" />
            {mood === 'surprised' ? (
              <circle cx="140.5" cy="78" r="2.6" fill="#BAE6FD" stroke="#FFFFFF" strokeWidth="0.6" />
            ) : (
              <path
                d="M134 76 Q137.5 79 140.5 75.5 Q143.5 79 147 76"
                stroke="#BAE6FD"
                strokeWidth="1.2"
                strokeLinecap="round"
                fill="none"
              />
            )}

            {/* Delicate White Whiskers */}
            <path
              d="M118 68 L101 65 M118 72 L100 74 M160 68 L177 65 M160 72 L178 74"
              stroke="#E3F2FD"
              strokeWidth="1.15"
              strokeOpacity="0.78"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </div>
  );
};
