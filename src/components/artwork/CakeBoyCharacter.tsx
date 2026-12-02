import React from 'react';

export type BoyMood = 'walking' | 'reaching' | 'eating' | 'happy';

interface CakeBoyCharacterProps {
  mood: BoyMood;
  className?: string;
}

/**
 * Cute, playful 2D cartoon boy SVG strictly using white, sky blue, and blue,
 * with black reserved exclusively for hair, eyes, mouth, outlines, and shoes.
 */
export const CakeBoyCharacter: React.FC<CakeBoyCharacterProps> = ({
  mood,
  className = '',
}) => {
  const isWalking = mood === 'walking';
  const isReaching = mood === 'reaching';
  const isEating = mood === 'eating';
  const isHappy = mood === 'happy';

  return (
    <svg
      viewBox="0 0 150 185"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Ground shadow */}
      <ellipse cx="76" cy="175" rx="34" ry="7" fill="#BAE6FD" fillOpacity="0.6" />

      <g className={isWalking ? 'animate-boy-walk' : isEating ? 'animate-boy-eat' : ''}>
        {/* Legs & Shoes */}
        <g>
          {/* Left leg */}
          <rect
            x="58"
            y="134"
            width="12"
            height="28"
            rx="5"
            fill="#15539E"
            stroke="#0D1017"
            strokeWidth="1.6"
          />
          <ellipse
            cx="62"
            cy="166"
            rx="11"
            ry="6.5"
            fill="#0D1017"
          />
          <path
            d="M55 165 Q62 162 69 165"
            stroke="#FFFFFF"
            strokeWidth="1.3"
            strokeLinecap="round"
          />

          {/* Right leg */}
          <rect
            x="78"
            y="134"
            width="12"
            height="28"
            rx="5"
            fill="#15539E"
            stroke="#0D1017"
            strokeWidth="1.6"
          />
          <ellipse
            cx="84"
            cy="166"
            rx="11"
            ry="6.5"
            fill="#0D1017"
          />
          <path
            d="M77 165 Q84 162 91 165"
            stroke="#FFFFFF"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>

        {/* Hoodie / Sweater torso (Sky Blue & White) */}
        <path
          d="M48 94 C48 84, 98 84, 98 94 L102 135 C102 140, 44 140, 44 135 Z"
          fill="#38BDF8"
          stroke="#0D1017"
          strokeWidth="1.8"
        />
        {/* White front collar & hoodie pocket */}
        <path
          d="M58 88 Q73 99 88 88"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <rect
          x="56"
          y="112"
          width="34"
          height="16"
          rx="6"
          fill="#BAE6FD"
          stroke="#15539E"
          strokeWidth="1.2"
        />
        {/* Cute sky-blue star badge on chest */}
        <circle cx="73" cy="101" r="4.5" fill="#FFFFFF" stroke="#15539E" strokeWidth="1.1" />

        {/* Back/Right arm */}
        <path
          d="M95 95 C108 102, 112 118, 104 126"
          stroke="#0D1017"
          strokeWidth="8.5"
          strokeLinecap="round"
        />
        <path
          d="M95 95 C108 102, 112 118, 104 126"
          stroke="#7DD3FC"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <circle cx="103" cy="127" r="6" fill="#FFFFFF" stroke="#0D1017" strokeWidth="1.6" />

        {/* Front/Left arm (reaches toward cake or lifts slice to mouth) */}
        {isReaching ? (
          <g>
            <path
              d="M51 96 C34 94, 20 90, 10 86"
              stroke="#0D1017"
              strokeWidth="8.5"
              strokeLinecap="round"
            />
            <path
              d="M51 96 C34 94, 20 90, 10 86"
              stroke="#7DD3FC"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <circle cx="9" cy="86" r="6" fill="#FFFFFF" stroke="#0D1017" strokeWidth="1.6" />
          </g>
        ) : isEating ? (
          <g>
            <path
              d="M51 96 C36 96, 36 82, 48 76"
              stroke="#0D1017"
              strokeWidth="8.5"
              strokeLinecap="round"
            />
            <path
              d="M51 96 C36 96, 36 82, 48 76"
              stroke="#7DD3FC"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <circle cx="48" cy="76" r="6" fill="#FFFFFF" stroke="#0D1017" strokeWidth="1.6" />
          </g>
        ) : (
          <g>
            <path
              d="M51 96 C40 104, 38 118, 45 126"
              stroke="#0D1017"
              strokeWidth="8.5"
              strokeLinecap="round"
            />
            <path
              d="M51 96 C40 104, 38 118, 45 126"
              stroke="#7DD3FC"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <circle cx="45" cy="127" r="6" fill="#FFFFFF" stroke="#0D1017" strokeWidth="1.6" />
          </g>
        )}

        {/* Head */}
        <g>
          {/* Ears */}
          <circle cx="40" cy="54" r="6.5" fill="#FFFFFF" stroke="#0D1017" strokeWidth="1.7" />
          <circle cx="104" cy="54" r="6.5" fill="#FFFFFF" stroke="#0D1017" strokeWidth="1.7" />

          {/* Face circle (porcelain white so strictly palette-safe) */}
          <circle cx="72" cy="52" r="32" fill="#FFFFFF" stroke="#0D1017" strokeWidth="1.9" />

          {/* Cute playful black messy hair + sky-blue cap brim/band */}
          <path
            d="M40 48 C40 24, 58 14, 74 15 C92 16, 105 28, 104 48 C98 37, 90 34, 83 38 C76 30, 68 31, 61 38 C54 33, 46 37, 40 48 Z"
            fill="#0D1017"
          />
          {/* Playful hair tuft */}
          <path
            d="M68 16 C64 7, 74 6, 78 15 C84 8, 91 12, 85 20"
            fill="#0D1017"
          />
          {/* Sky-blue sweatband / cap accent */}
          <path
            d="M42 40 Q72 28 102 40"
            stroke="#38BDF8"
            strokeWidth="4.2"
            strokeLinecap="round"
          />

          {/* Soft sky-blue blush cheeks */}
          <ellipse cx="52" cy="60" rx="5.5" ry="3.2" fill="#BAE6FD" fillOpacity="0.9" />
          <ellipse cx="92" cy="60" rx="5.5" ry="3.2" fill="#BAE6FD" fillOpacity="0.9" />

          {/* Eyes */}
          {isEating || isHappy ? (
            <g>
              {/* Happy squeezed laughing arcs (^ <) */}
              <path
                d="M52 52 Q58 45 64 52"
                stroke="#0D1017"
                strokeWidth="2.4"
                strokeLinecap="round"
                fill="none"
              />
              {isHappy ? (
                <path
                  d="M80 48 L88 52 L80 56"
                  stroke="#0D1017"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              ) : (
                <path
                  d="M80 52 Q86 45 92 52"
                  stroke="#0D1017"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  fill="none"
                />
              )}
            </g>
          ) : (
            <g>
              {/* Bright mischievous eyes looking toward cake */}
              <circle cx="57" cy="52" r="4" fill="#0D1017" />
              <circle cx="85" cy="52" r="4" fill="#0D1017" />
              <circle cx="55.8" cy="50.6" r="1.4" fill="#FFFFFF" />
              <circle cx="83.8" cy="50.6" r="1.4" fill="#FFFFFF" />
            </g>
          )}

          {/* Mouth expressions */}
          {isEating ? (
            <ellipse
              cx="70"
              cy="66"
              rx="6.5"
              ry="5.5"
              fill="#0D1017"
              className="animate-boy-chew"
            />
          ) : isHappy ? (
            <g>
              {/* Cheeky open grin with sky-blue mischievous tongue/wink vibe */}
              <path
                d="M61 63 Q72 74 83 63 Z"
                fill="#0D1017"
              />
              <path
                d="M69 68 C69 75, 77 75, 77 68 Z"
                fill="#7DD3FC"
                stroke="#0D1017"
                strokeWidth="1.2"
              />
            </g>
          ) : (
            <path
              d="M62 63 Q71 71 81 63"
              stroke="#0D1017"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
          )}
        </g>

        {/* Tiny sky-blue cake crumbs when eating/happy */}
        {(isEating || isHappy) && (
          <g>
            <circle cx="44" cy="68" r="2" fill="#38BDF8" />
            <circle cx="56" cy="72" r="1.6" fill="#7DD3FC" />
            <circle cx="38" cy="76" r="1.8" fill="#BAE6FD" />
          </g>
        )}
      </g>
    </svg>
  );
};

interface CakeSliceVectorProps {
  className?: string;
}

/**
 * Single birthday cake slice strictly in white, sky blue, and blue.
 */
export const CakeSliceVector: React.FC<CakeSliceVectorProps> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 64 58"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Tiny white plate */}
    <ellipse cx="32" cy="49" rx="28" ry="6.5" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="1.4" />
    {/* Cake slice sponge & sky-blue cream layers */}
    <path
      d="M14 24 L50 18 L50 43 L14 46 Z"
      fill="#FFFFFF"
      stroke="#2B7BBB"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    {/* Middle sky-blue cream layer */}
    <path d="M14 33 L50 28 L50 34 L14 38 Z" fill="#7DD3FC" />
    {/* Bottom royal blue ribbon */}
    <path d="M14 42 L50 38 L50 43 L14 46 Z" fill="#15539E" />
    {/* Top wedge frosting */}
    <path
      d="M14 24 L32 10 L50 18 L14 24 Z"
      fill="#E3F2FD"
      stroke="#7DD3FC"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    {/* Frosting dot on top */}
    <circle cx="32" cy="14" r="3.4" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.1" />
  </svg>
);
