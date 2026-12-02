import React from 'react';
import { FINAL_PAGE_MESSAGE, splitFinalMessageForAnimation } from '../../data/birthdayJourney';
import { SpiderLilySingle } from '../artwork/BlueSpiderLily';
import {
  AsymmetricStemLeft,
  CascadingVineTopRight,
  DelicateBranchTopLeft,
  LayeredPeonyBlossom,
  MeadowArchBottomRight,
  StarburstLilyBlossom,
  TinyForgetMeNot,
} from '../artwork/GardenFlora';

/**
 * Glowing light motes appearing gradually after background fade-in (Step 2)
 * and continuing to pulse calmly across the composition.
 */
const GLOW_PARTICLES = [
  { left: '14%', top: '22%', size: 12, seqDelay: '0.45s', kind: 'star' },
  { left: '34%', top: '16%', size: 7, seqDelay: '0.6s', kind: 'dot' },
  { left: '64%', top: '14%', size: 11, seqDelay: '0.72s', kind: 'star' },
  { left: '84%', top: '28%', size: 8, seqDelay: '0.84s', kind: 'dot' },
  { left: '10%', top: '56%', size: 7, seqDelay: '0.92s', kind: 'dot' },
  { left: '88%', top: '54%', size: 10, seqDelay: '1.0s', kind: 'star' },
  { left: '26%', top: '78%', size: 11, seqDelay: '0.78s', kind: 'star' },
  { left: '68%', top: '82%', size: 8, seqDelay: '0.96s', kind: 'dot' },
  { left: '46%', top: '27%', size: 6, seqDelay: '1.08s', kind: 'dot' },
  { left: '56%', top: '73%', size: 7, seqDelay: '1.16s', kind: 'dot' },
] as const;

/**
 * Detached petals drifting peacefully after the floral garden develops (Step 7).
 */
const DETACHED_PETALS = [
  { left: '18%', top: '34%', size: 14, seqDelay: '3.4s', dur: '11.5s', tone: '#7DD3FC' },
  { left: '72%', top: '22%', size: 12, seqDelay: '3.75s', dur: '12.8s', tone: '#FFFFFF' },
  { left: '30%', top: '18%', size: 11, seqDelay: '4.1s', dur: '13.5s', tone: '#BAE6FD' },
  { left: '80%', top: '62%', size: 13, seqDelay: '3.95s', dur: '12s', tone: '#7DD3FC' },
  { left: '15%', top: '68%', size: 12, seqDelay: '4.3s', dur: '14s', tone: '#FFFFFF' },
  { left: '54%', top: '14%', size: 10, seqDelay: '4.6s', dur: '12.4s', tone: '#BAE6FD' },
] as const;

export const FinalPage: React.FC = () => {
  return (
    <main
      data-testid="final-page"
      className="relative z-10 flex-1 min-h-0 w-full flex items-center justify-center px-5 py-8 overflow-hidden"
    >
      {/* STEP 1: Rich Layered Blue, Sky-Blue & White Atmospheric Canvas, Light Rays & Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden garden-fade-in"
        style={{ ['--seq-delay' as string]: '0s', ['--seq-dur' as string]: '0.95s' }}
      >
        {/* Multi-layered atmospheric sky gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 52% 48%, rgba(255,255,255,0.95) 0%, rgba(227,242,253,0.78) 45%, rgba(186,230,253,0.52) 100%)',
          }}
        />

        {/* Soft diagonal atmospheric light rays */}
        <div
          className="absolute -top-32 left-[18%] w-[260px] h-[140vh] rotate-[24deg] opacity-40"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.78) 50%, rgba(255,255,255,0) 100%)',
          }}
        />
        <div
          className="absolute -top-32 right-[22%] w-[210px] h-[140vh] -rotate-[18deg] opacity-35"
          style={{
            background:
              'linear-gradient(90deg, rgba(186,230,253,0) 0%, rgba(255,255,255,0.68) 50%, rgba(186,230,253,0) 100%)',
          }}
        />

        {/* Soft background floral silhouettes creating depth behind foreground stems */}
        <div className="absolute -left-20 top-[14%] w-[360px] h-[360px] opacity-[0.09] -rotate-12">
          <LayeredPeonyBlossom tone="sky" className="w-full h-full" />
        </div>
        <div className="absolute right-[8%] -bottom-24 w-[420px] h-[420px] opacity-[0.09] rotate-12">
          <SpiderLilySingle className="w-full h-full" />
        </div>
        <div className="hidden md:block absolute left-[42%] -top-24 w-[310px] h-[310px] opacity-[0.07] rotate-45">
          <StarburstLilyBlossom className="w-full h-full" />
        </div>

        {/* Full-canvas flowing botanical curves & filigree lines */}
        <svg
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0 w-full h-full opacity-85"
        >
          <defs>
            <linearGradient id="final-wave-a" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
              <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0.28" />
            </linearGradient>
            <linearGradient id="final-wave-b" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
              <stop offset="52%" stopColor="#BAE6FD" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#2B7BBB" stopOpacity="0.22" />
            </linearGradient>
          </defs>

          <path
            d="M-60 710 C220 560, 420 260, 740 330 C1040 396, 1230 180, 1510 110"
            stroke="url(#final-wave-a)"
            strokeWidth="1.8"
          />
          <path
            d="M-40 240 C260 360, 520 580, 840 530 C1120 486, 1290 660, 1500 760"
            stroke="url(#final-wave-b)"
            strokeWidth="1.5"
          />
          <path
            d="M210 890 C440 730, 580 650, 760 668 C960 688, 1140 790, 1340 890"
            stroke="#FFFFFF"
            strokeOpacity="0.62"
            strokeWidth="1.15"
            strokeDasharray="5 8"
          />
          <path
            d="M120 20 C360 160, 540 200, 760 168 C990 135, 1180 42, 1380 10"
            stroke="#BAE6FD"
            strokeOpacity="0.55"
            strokeWidth="1.1"
            strokeDasharray="4 7"
          />
        </svg>
      </div>

      {/* STEP 2: Tiny Glowing Particles Gradually Appearing & Softly Pulsing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {GLOW_PARTICLES.map((p, idx) => (
          <div
            key={`particle-${idx}`}
            className="absolute garden-fade-in"
            style={{
              left: p.left,
              top: p.top,
              ['--seq-delay' as string]: p.seqDelay,
              ['--seq-dur' as string]: '0.85s',
            }}
          >
            {p.kind === 'star' ? (
              <svg
                viewBox="0 0 24 24"
                className="animate-twinkle-soft"
                style={{
                  width: p.size,
                  height: p.size,
                  animationDelay: `${1.1 + idx * 0.25}s`,
                }}
              >
                <path
                  d="M12 1 L14.4 9.6 L23 12 L14.4 14.4 L12 23 L9.6 14.4 L1 12 L9.6 9.6 Z"
                  fill="#FFFFFF"
                  stroke="#38BDF8"
                  strokeWidth="0.95"
                />
              </svg>
            ) : (
              <div
                className="rounded-full bg-[#FFFFFF] shadow-[0_0_12px_rgba(56,189,248,0.85)] animate-twinkle-soft"
                style={{
                  width: p.size,
                  height: p.size,
                  animationDelay: `${1.2 + idx * 0.3}s`,
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* STEPS 3–6: Asymmetrical Natural Botanical Garden Layer */}
      <div
        aria-hidden="true"
        data-testid="final-floral-garden"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Curving Stems & Unfolding Leaves (Asymmetric Placement across all corners) */}
        <AsymmetricStemLeft className="absolute -bottom-4 -left-4 w-[240px] h-[252px] sm:w-[360px] sm:h-[378px] lg:w-[420px] lg:h-[440px]" />
        <CascadingVineTopRight className="absolute -top-3 -right-4 w-[240px] h-[196px] sm:w-[370px] sm:h-[302px] lg:w-[440px] lg:h-[360px]" />
        <MeadowArchBottomRight className="absolute -bottom-3 -right-4 w-[250px] h-[152px] sm:w-[380px] sm:h-[230px] lg:w-[460px] lg:h-[280px]" />
        <DelicateBranchTopLeft className="absolute -top-2 -left-3 w-[195px] h-[160px] sm:w-[290px] sm:h-[240px] lg:w-[340px] lg:h-[280px]" />

        {/* STEP 3 (0.85s): First Large Focal Flower — Bottom-Left Anchor (sways gently post-bloom) */}
        <div
          data-testid="seq-flower-1"
          className="absolute left-[4%] bottom-[13%] sm:left-[6%] sm:bottom-[16%] lg:left-[7.5%] lg:bottom-[17%] w-[132px] h-[132px] sm:w-[196px] sm:h-[196px] lg:w-[224px] lg:h-[224px]"
        >
          <div
            className="w-full h-full garden-bloom"
            style={{ ['--seq-delay' as string]: '0.85s', ['--seq-dur' as string]: '1.5s' }}
          >
            <div
              className="relative w-full h-full garden-sway"
              style={{ ['--sway-delay' as string]: '2.5s', ['--sway-dur' as string]: '6.2s' }}
            >
              <div
                className="absolute inset-4 rounded-full opacity-55"
                style={{ background: 'radial-gradient(circle, rgba(21,83,158,0.22) 0%, rgba(21,83,158,0) 72%)' }}
              />
              <LayeredPeonyBlossom tone="royal" className="relative w-full h-full" />
            </div>
          </div>
        </div>

        {/* STEP 4 (1.55s): Second Large Flower — Upper-Right Cascading Canopy (subtle breathing) */}
        <div
          data-testid="seq-flower-2"
          className="absolute right-[4%] top-[6%] sm:right-[8%] sm:top-[8%] lg:right-[10%] lg:top-[8%] w-[124px] h-[124px] sm:w-[184px] sm:h-[184px] lg:w-[210px] lg:h-[210px]"
        >
          <div
            className="w-full h-full garden-bloom"
            style={{ ['--seq-delay' as string]: '1.55s', ['--seq-dur' as string]: '1.45s' }}
          >
            <div
              className="relative w-full h-full garden-breathe"
              style={{ ['--sway-delay' as string]: '3.1s' }}
            >
              <div
                className="absolute inset-4 rounded-full opacity-55"
                style={{ background: 'radial-gradient(circle, rgba(21,83,158,0.22) 0%, rgba(21,83,158,0) 72%)' }}
              />
              <SpiderLilySingle className="relative w-full h-full rotate-12" />
            </div>
          </div>
        </div>

        {/* STEP 5a (2.20s): Medium-Large Flower — Lower-Right Meadow Overlapping Background Silhouette (still for balance) */}
        <div
          data-testid="seq-flower-3"
          className="absolute right-[8%] bottom-[5%] sm:right-[13%] sm:bottom-[8%] lg:right-[16%] lg:bottom-[9%] w-[104px] h-[104px] sm:w-[152px] sm:h-[152px] lg:w-[172px] lg:h-[172px]"
        >
          <div
            className="relative w-full h-full garden-bloom"
            style={{ ['--seq-delay' as string]: '2.2s', ['--seq-dur' as string]: '1.35s' }}
          >
            <div
              className="absolute inset-3 rounded-full opacity-50"
              style={{ background: 'radial-gradient(circle, rgba(21,83,158,0.2) 0%, rgba(21,83,158,0) 72%)' }}
            />
            <StarburstLilyBlossom className="relative w-full h-full -rotate-12" />
          </div>
        </div>

        {/* STEP 5b (2.68s): Medium Flower — Upper-Left Branch Accent (still) */}
        <div
          data-testid="seq-flower-4"
          className="absolute left-[10%] top-[6%] sm:left-[15%] sm:top-[8%] lg:left-[18%] lg:top-[9%] w-[82px] h-[82px] sm:w-[116px] sm:h-[116px] lg:w-[128px] lg:h-[128px]"
        >
          <div
            className="relative w-full h-full garden-bloom"
            style={{ ['--seq-delay' as string]: '2.68s', ['--seq-dur' as string]: '1.25s' }}
          >
            <div
              className="absolute inset-2 rounded-full opacity-45"
              style={{ background: 'radial-gradient(circle, rgba(43,123,187,0.18) 0%, rgba(43,123,187,0) 72%)' }}
            />
            <LayeredPeonyBlossom tone="porcelain" className="relative w-full h-full" />
          </div>
        </div>

        {/* STEP 5c (3.02s): Medium Companion Flower — Bottom-Center-Left Along Branch (gentle sway) */}
        <div
          data-testid="seq-flower-5"
          className="absolute left-[22%] bottom-[4%] sm:left-[23%] sm:bottom-[6%] lg:left-[25%] lg:bottom-[7%] w-[76px] h-[76px] sm:w-[104px] sm:h-[104px]"
        >
          <div
            className="w-full h-full garden-bloom"
            style={{ ['--seq-delay' as string]: '3.02s', ['--seq-dur' as string]: '1.15s' }}
          >
            <div
              className="w-full h-full garden-sway"
              style={{ ['--sway-delay' as string]: '4.2s', ['--sway-dur' as string]: '6.8s' }}
            >
              <StarburstLilyBlossom className="w-full h-full rotate-20" />
            </div>
          </div>
        </div>

        {/* STEP 5d (3.32s): Small Flower — Mid-Right Vine Blossom (gentle sway) */}
        <div
          data-testid="seq-flower-6"
          className="absolute right-[10%] top-[25%] sm:right-[17%] sm:top-[29%] lg:right-[19%] lg:top-[30%] w-[58px] h-[58px] sm:w-[78px] sm:h-[78px] lg:w-[90px] lg:h-[90px]"
        >
          <div
            className="w-full h-full garden-bloom"
            style={{ ['--seq-delay' as string]: '3.32s', ['--seq-dur' as string]: '1.05s' }}
          >
            <div
              className="w-full h-full garden-sway"
              style={{ ['--sway-delay' as string]: '4.4s', ['--sway-dur' as string]: '5.9s' }}
            >
              <LayeredPeonyBlossom tone="sky" className="w-full h-full" />
            </div>
          </div>
        </div>

        {/* STEP 5e (3.55s): Small & Tiny Flowers Blooming One After Another */}
        <div
          data-testid="seq-flower-7"
          className="absolute right-[28%] top-[7%] sm:right-[31%] sm:top-[8%] w-[52px] h-[52px] sm:w-[68px] sm:h-[68px]"
        >
          <div
            className="w-full h-full garden-bloom"
            style={{ ['--seq-delay' as string]: '3.55s', ['--seq-dur' as string]: '1.0s' }}
          >
            <TinyForgetMeNot pale className="w-full h-full" />
          </div>
        </div>

        <div
          data-testid="seq-flower-8"
          className="absolute left-[7%] top-[32%] sm:left-[9%] sm:top-[30%] w-[48px] h-[48px] sm:w-[64px] sm:h-[64px]"
        >
          <div
            className="w-full h-full garden-bloom"
            style={{ ['--seq-delay' as string]: '3.78s', ['--seq-dur' as string]: '0.95s' }}
          >
            <TinyForgetMeNot className="w-full h-full" />
          </div>
        </div>

        <div
          data-testid="seq-flower-9"
          className="absolute right-[34%] bottom-[14%] sm:right-[31%] sm:bottom-[8%] w-[44px] h-[44px] sm:w-[56px] sm:h-[56px] lg:w-[66px] lg:h-[66px]"
        >
          <div
            className="w-full h-full garden-bloom"
            style={{ ['--seq-delay' as string]: '3.98s', ['--seq-dur' as string]: '0.95s' }}
          >
            <TinyForgetMeNot pale className="w-full h-full" />
          </div>
        </div>

        {/* STEP 7 (3.4s+): Detached Delicate Petals Floating Slowly Across Canvas */}
        {DETACHED_PETALS.map((petal, idx) => (
          <svg
            key={`detached-petal-${idx}`}
            viewBox="0 0 24 24"
            className="absolute garden-petal-drift"
            style={{
              left: petal.left,
              top: petal.top,
              width: petal.size,
              height: petal.size,
              ['--seq-delay' as string]: petal.seqDelay,
              ['--drift-dur' as string]: petal.dur,
            }}
          >
            <path
              d="M12 2 C16.5 7, 17.5 15, 12 22 C6.5 15, 7.5 7, 12 2 Z"
              fill={petal.tone}
              fillOpacity="0.82"
              stroke="#38BDF8"
              strokeWidth="0.75"
            />
          </svg>
        ))}
      </div>

      {/* STEP 8: Translucent Integrated Message Clearing — ONLY "I hope you like it 👀" */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 py-6">
        {/* Soft organic mist aura integrated seamlessly into the floral clearing (NO box) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-14 -inset-y-10 rounded-full opacity-90 garden-fade-in"
          style={{
            ['--seq-delay' as string]: '2.1s',
            ['--seq-dur' as string]: '1.4s',
            background:
              'radial-gradient(ellipse at center, rgba(255,255,255,0.92) 0%, rgba(244,250,255,0.68) 48%, rgba(227,242,253,0) 76%)',
          }}
        />

        <h1
          data-testid="final-message"
          aria-label={FINAL_PAGE_MESSAGE}
          className="relative garden-text-float font-display text-[2.15rem] sm:text-[3.25rem] lg:text-[3.85rem] font-semibold tracking-tight text-[#0F3D75] text-balance leading-[1.15] [text-shadow:0_2px_18px_rgba(255,255,255,0.95)]"
        >
          <span aria-hidden="true">
            {(() => {
              const segmented = splitFinalMessageForAnimation(FINAL_PAGE_MESSAGE);
              return (
                <>
                  {segmented.words.map((wordGroup, wIdx) => (
                    <React.Fragment key={`${wordGroup.word}-${wIdx}`}>
                      <span className="inline-block whitespace-nowrap">
                        {wordGroup.letters.map((token) => (
                          <span
                            key={`char-${token.index}`}
                            data-testid={`final-letter-${token.index}`}
                            data-char={token.char}
                            className="garden-letter"
                            style={{
                              ['--letter-delay' as string]: `${(2.15 + token.index * 0.092).toFixed(3)}s`,
                              ['--shimmer-delay' as string]: `${(4.2 + token.index * 0.036).toFixed(3)}s`,
                            }}
                          >
                            {token.char}
                          </span>
                        ))}
                      </span>
                      {' '}
                    </React.Fragment>
                  ))}
                  {segmented.emoji && (
                    <span data-testid="final-emoji" className="garden-emoji-arrive">
                      {segmented.emoji}
                    </span>
                  )}
                </>
              );
            })()}
          </span>
        </h1>
      </div>
    </main>
  );
};
