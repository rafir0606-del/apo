import React, { useId } from 'react';

export type WingMode = 'rest' | 'gentle' | 'flight';

interface BlueButterflyProps {
  className?: string;
  wingMode?: WingMode;
  manualWing?: {
    scaleX: number;
    tiltDeg: number;
  };
  leftWingRef?: React.RefObject<SVGGElement | null>;
  rightWingRef?: React.RefObject<SVGGElement | null>;
}

/**
 * Consistent, iridescent Blue Butterfly used across Homepage, Cocoon Emergence,
 * and Butterfly Journey. Strictly sky blue, blue, and white.
 */
export const BlueButterfly: React.FC<BlueButterflyProps> = ({
  className = '',
  wingMode = 'gentle',
  manualWing,
  leftWingRef,
  rightWingRef,
}) => {
  const uid = useId().replace(/:/g, '');
  const wingOuter = `bf-outer-${uid}`;
  const wingInner = `bf-inner-${uid}`;
  const bodyGrad = `bf-body-${uid}`;

  const isExternallyDriven = Boolean(manualWing || leftWingRef || rightWingRef);

  const leftAnimClass = isExternallyDriven
    ? ''
    : wingMode === 'flight'
      ? 'animate-wing-left-flight'
      : wingMode === 'gentle'
        ? 'animate-wing-left-gentle'
        : '';
  const rightAnimClass = isExternallyDriven
    ? ''
    : wingMode === 'flight'
      ? 'animate-wing-right-flight'
      : wingMode === 'gentle'
        ? 'animate-wing-right-gentle'
        : '';

  const leftWingStyle = manualWing
    ? {
        transformOrigin: '100px 100px',
        transform: `scaleX(${manualWing.scaleX.toFixed(4)}) rotate(${(-manualWing.tiltDeg).toFixed(2)}deg)`,
      }
    : undefined;
  const rightWingStyle = manualWing
    ? {
        transformOrigin: '100px 100px',
        transform: `scaleX(${manualWing.scaleX.toFixed(4)}) rotate(${manualWing.tiltDeg.toFixed(2)}deg)`,
      }
    : undefined;

  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={wingOuter} x1="100" y1="95" x2="20" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F3D75" />
          <stop offset="28%" stopColor="#15539E" />
          <stop offset="60%" stopColor="#38BDF8" />
          <stop offset="88%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id={wingInner} x1="100" y1="100" x2="175" y2="35" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0B346B" />
          <stop offset="45%" stopColor="#2B7BBB" />
          <stop offset="85%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor="#E3F2FD" />
        </linearGradient>
        <linearGradient id={bodyGrad} x1="100" y1="62" x2="100" y2="148" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0B346B" />
          <stop offset="100%" stopColor="#2B7BBB" />
        </linearGradient>
      </defs>

      {/* Left Wing Group */}
      <g
        ref={leftWingRef}
        className={leftAnimClass}
        style={leftWingStyle ?? (isExternallyDriven ? { transformOrigin: '100px 100px' } : undefined)}
      >
        <path
          d="M98 95 C78 65, 39 32, 19 41 C7 47, 14 81, 34 99 C52 115, 78 110, 98 102 Z"
          fill={`url(#${wingOuter})`}
          stroke="#15539E"
          strokeWidth="1.2"
        />
        <path
          d="M98 104 C78 108, 48 118, 40 139 C34 155, 52 167, 70 156 C86 147, 94 126, 98 108 Z"
          fill={`url(#${wingInner})`}
          stroke="#15539E"
          strokeWidth="1.1"
        />
        {/* Iridescent inner highlight */}
        <path
          d="M91 96 C70 76, 48 60, 29 52 C24 64, 30 82, 46 95 C62 106, 78 104, 91 96 Z"
          fill="#FFFFFF"
          fillOpacity="0.18"
        />
        <path
          d="M94 94 C72 78, 48 62, 28 54 M92 98 C68 92, 46 86, 26 78 M92 108 C74 122, 60 136, 52 150"
          stroke="#FFFFFF"
          strokeWidth="0.95"
          strokeOpacity="0.7"
          strokeLinecap="round"
        />
        <circle cx="29" cy="51" r="2.9" fill="#FFFFFF" opacity="0.92" />
        <circle cx="23" cy="65" r="2.1" fill="#FFFFFF" opacity="0.82" />
        <circle cx="26" cy="79" r="1.6" fill="#E3F2FD" opacity="0.82" />
        <circle cx="52" cy="148" r="2.3" fill="#FFFFFF" opacity="0.86" />
      </g>

      {/* Right Wing Group */}
      <g
        ref={rightWingRef}
        className={rightAnimClass}
        style={rightWingStyle ?? (isExternallyDriven ? { transformOrigin: '100px 100px' } : undefined)}
      >
        <path
          d="M102 95 C122 65, 161 32, 181 41 C193 47, 186 81, 166 99 C148 115, 122 110, 102 102 Z"
          fill={`url(#${wingOuter})`}
          stroke="#15539E"
          strokeWidth="1.2"
        />
        <path
          d="M102 104 C122 108, 152 118, 160 139 C166 155, 148 167, 130 156 C114 147, 106 126, 102 108 Z"
          fill={`url(#${wingInner})`}
          stroke="#15539E"
          strokeWidth="1.1"
        />
        <path
          d="M109 96 C130 76, 152 60, 171 52 C176 64, 170 82, 154 95 C138 106, 122 104, 109 96 Z"
          fill="#FFFFFF"
          fillOpacity="0.18"
        />
        <path
          d="M106 94 C128 78, 152 62, 172 54 M108 98 C132 92, 154 86, 174 78 M108 108 C126 122, 140 136, 148 150"
          stroke="#FFFFFF"
          strokeWidth="0.95"
          strokeOpacity="0.7"
          strokeLinecap="round"
        />
        <circle cx="171" cy="51" r="2.9" fill="#FFFFFF" opacity="0.92" />
        <circle cx="177" cy="65" r="2.1" fill="#FFFFFF" opacity="0.82" />
        <circle cx="174" cy="79" r="1.6" fill="#E3F2FD" opacity="0.82" />
        <circle cx="148" cy="148" r="2.3" fill="#FFFFFF" opacity="0.86" />
      </g>

      {/* Thorax & Abdomen */}
      <ellipse cx="100" cy="92" rx="4.5" ry="12" fill={`url(#${bodyGrad})`} />
      <path d="M97 102 C97 122, 98 138, 100 144 C102 138, 103 122, 103 102 Z" fill="#0B346B" />
      <circle cx="100" cy="78" r="4.2" fill="#0B346B" />

      {/* Delicate Curved Antennae */}
      <path
        d="M98 75 C92 62, 84 54, 78 52 M102 75 C108 62, 116 54, 122 52"
        stroke="#0B346B"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="77.5" cy="52" r="1.7" fill="#38BDF8" />
      <circle cx="122.5" cy="52" r="1.7" fill="#38BDF8" />
    </svg>
  );
};

export const ButterflyWithLeaves: React.FC<{ className?: string }> = ({ className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const leafBlue = `bf-leaf-${uid}`;
  const hasPosition = /\b(absolute|fixed|sticky|relative)\b/.test(className);

  return (
    <div
      className={`${hasPosition ? '' : 'relative '}select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 220 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_10px_18px_rgba(21,83,158,0.16)]"
      >
        <defs>
          <linearGradient id={leafBlue} x1="20" y1="200" x2="180" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0B346B" />
            <stop offset="55%" stopColor="#2B7BBB" />
            <stop offset="100%" stopColor="#BAE6FD" />
          </linearGradient>
        </defs>

        <path d="M95 140 C104 95, 114 55, 118 22" stroke="#2B7BBB" strokeWidth="1.8" strokeLinecap="round" />
        {[
          { cx: 117, cy: 26, r: 4.5 },
          { cx: 112, cy: 40, r: 5 },
          { cx: 122, cy: 48, r: 4.5 },
          { cx: 108, cy: 58, r: 5.2 },
          { cx: 119, cy: 66, r: 4.8 },
        ].map((bud, idx) => (
          <ellipse
            key={idx}
            cx={bud.cx}
            cy={bud.cy}
            rx={bud.r * 0.75}
            ry={bud.r * 1.25}
            transform={`rotate(${idx % 2 === 0 ? -20 : 20} ${bud.cx} ${bud.cy})`}
            fill="#BAE6FD"
            stroke="#2B7BBB"
            strokeWidth="1"
          />
        ))}

        <path d="M110 120 C125 84, 146 58, 168 42 C164 78, 144 108, 118 128 Z" fill={`url(#${leafBlue})`} opacity="0.88" />
        <path d="M108 134 C134 114, 166 108, 192 114 C172 138, 144 148, 114 146 Z" fill={`url(#${leafBlue})`} opacity="0.8" />
        <path d="M84 142 C58 164, 34 186, 18 206 C48 204, 78 188, 98 158 Z" fill={`url(#${leafBlue})`} opacity="0.85" />
        <path d="M98 152 C92 178, 98 202, 114 216 C122 194, 118 170, 108 150 Z" fill={`url(#${leafBlue})`} opacity="0.72" />
      </svg>

      <div className="absolute top-[14%] left-[4%] w-[82%] h-[82%] rotate-[22deg] drop-shadow-[0_10px_14px_rgba(11,52,107,0.2)]">
        <BlueButterfly wingMode="gentle" className="w-full h-full" />
      </div>
    </div>
  );
};
