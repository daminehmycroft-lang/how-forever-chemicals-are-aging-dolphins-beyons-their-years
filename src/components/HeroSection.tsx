import { ArrowDown, Award, Sparkles, Volume2 } from "lucide-react";
import { useState } from "react";
import { ASSETS } from "../data/oceanData";

interface HeroSectionProps {
  onDiveIn: () => void;
  onTalkToFinn: () => void;
  points: number;
  badgeCount: number;
}

export function HeroSection({
  onDiveIn,
  onTalkToFinn,
  points,
  badgeCount,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative z-10 mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 lg:pt-14 lg:pb-20"
    >
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left editorial column */}
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="mb-3 text-sm font-medium tracking-wide text-cyan-300">
            Interactive Marine Science Expedition · PFAS &amp; Dolphin Longevity
          </p>

          <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
            Why Forever Chemicals Are Aging Dolphins Beyond Their Years
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-cyan-100/85 sm:text-lg">
            Beneath sunlit turquoise currents, invisible carbon-fluorine
            molecules called <strong className="text-white">PFAS</strong> travel
            from coastal rivers into dolphin bloodstreams—speeding up cellular
            aging. Dive beneath the surface to uncover the science, play ocean
            missions, and chat with Finn.
          </p>

          <p className="mt-4 font-display text-base font-semibold text-violet-200">
            &ldquo;Dive Deeper. Discover More. Save Our Dolphins!&rdquo;
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onDiveIn}
              className="cursor-pointer inline-flex items-center gap-2 rounded-lg bg-[#22D3EE] px-6 py-3 text-base font-bold text-[#041526] shadow-lg shadow-cyan-500/20 hover:bg-cyan-300 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>DIVE IN!</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onTalkToFinn}
              className="cursor-pointer inline-flex items-center gap-2 rounded-lg border border-cyan-300/35 bg-[#08243E]/80 px-5 py-3 text-sm font-semibold text-cyan-100 hover:border-cyan-200 hover:bg-[#0B2F4F] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <Volume2 className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              <span>Talk to Finn AI</span>
            </button>
          </div>

          {/* Unboxed metadata / progress strip */}
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-cyan-300/15 pt-5 text-sm text-cyan-100/75">
            <span className="inline-flex items-center gap-1.5 font-mono-tabular">
              <Sparkles className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              Ocean Points: <strong className="text-white">{points}</strong>
            </span>
            <span aria-hidden="true" className="text-cyan-400/40">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono-tabular">
              <Award className="h-4 w-4 text-violet-300" aria-hidden="true" />
              Badges Earned: <strong className="text-white">{badgeCount} / 6</strong>
            </span>
          </div>
        </div>

        {/* Right visual underwater stage */}
        <div className="relative flex min-h-[340px] flex-col overflow-hidden rounded-2xl border border-cyan-300/20 bg-[#062038] lg:col-span-6">
          {!imgError ? (
            <img
              src={ASSETS.heroDolphin}
              alt="Bottlenose dolphin gliding beneath sunlit turquoise ocean waves above a coral reef"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-center lg:min-h-[420px]"
            />
          ) : (
            <div className="flex h-full min-h-[380px] items-center justify-center bg-gradient-to-br from-teal-900 via-cyan-950 to-slate-950 p-8">
              <span className="font-display text-xl text-cyan-200">
                Turquoise Reef Sanctuary
              </span>
            </div>
          )}

          {/* Measured contrast scrim */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041526]/90 via-[#041526]/20 to-transparent"
            aria-hidden="true"
          />

          {/* Animated SVG swimming dolphin silhouette overlay */}
          <div
            className="pointer-events-none absolute top-6 right-6 w-40 sm:w-48 animate-dolphin"
            aria-hidden="true"
          >
            <svg viewBox="0 0 240 120" className="w-full drop-shadow-[0_6px_16px_rgba(34,211,238,0.35)]">
              <defs>
                <linearGradient id="dolphinGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.92" />
                  <stop offset="60%" stopColor="#2DD4BF" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.85" />
                </linearGradient>
              </defs>
              <path
                d="M28,74 C55,44 96,26 142,36 C165,41 184,52 204,60 C214,64 221,67 218,71 C213,75 198,74 184,74 C166,74 148,79 130,85 C106,93 74,90 48,84 L22,98 L30,78 L12,68 Z"
                fill="url(#dolphinGlow)"
              />
              {/* Dorsal fin */}
              <path
                d="M112,35 C118,14 134,8 139,13 C135,22 132,30 135,36 Z"
                fill="url(#dolphinGlow)"
              />
              {/* Pectoral fin */}
              <path
                d="M148,74 C142,90 128,99 124,96 C128,87 134,78 138,74 Z"
                fill="#5EEAD4"
                opacity="0.9"
              />
              {/* Eye */}
              <circle cx="183" cy="60" r="2.6" fill="#041526" />
              {/* Bubble trail */}
              <circle cx="24" cy="48" r="3" fill="#CFFAFE" opacity="0.7" />
              <circle cx="14" cy="36" r="4.5" fill="#A5F3FC" opacity="0.55" />
            </svg>
          </div>

          {/* Bottom caption overlay */}
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <p className="text-xs font-medium tracking-wide text-cyan-300">
              Atlantic Bottlenose Dolphin · Tursiops truncatus
            </p>
            <p className="mt-1 text-sm text-cyan-50/90">
              Long-lived apex ocean predators act as coastal sentinels—revealing
              how forever chemicals affect marine life and our shared waters.
            </p>
          </div>
        </div>
      </div>

      {/* 4-column ocean science snapshot strip below hero split */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-cyan-300/15 bg-[#072139]/90 p-5">
          <p className="text-xs font-medium text-cyan-300">Bond Strength</p>
          <p className="mt-1 font-display text-2xl font-bold text-white font-mono-tabular">
            ~485 kJ/mol
          </p>
          <p className="mt-1 text-xs text-cyan-100/75">
            Carbon-fluorine bonds resist sunlight, heat, and ocean microbes.
          </p>
        </div>

        <div className="rounded-xl border border-cyan-300/15 bg-[#072139]/90 p-5">
          <p className="text-xs font-medium text-teal-300">Daily Intake</p>
          <p className="mt-1 font-display text-2xl font-bold text-white font-mono-tabular">
            15–30 lbs/day
          </p>
          <p className="mt-1 text-xs text-cyan-100/75">
            Fish &amp; squid eaten by an adult dolphin, magnifying PFAS upward.
          </p>
        </div>

        <div className="rounded-xl border border-cyan-300/15 bg-[#072139]/90 p-5">
          <p className="text-xs font-medium text-rose-300">Harbor Peaks</p>
          <p className="mt-1 font-display text-2xl font-bold text-white font-mono-tabular">
            1,000–3,000 ng/g
          </p>
          <p className="mt-1 text-xs text-cyan-100/75">
            PFOS concentrations recorded in polluted estuary dolphin plasma.
          </p>
        </div>

        <div className="rounded-xl border border-cyan-300/15 bg-[#072139]/90 p-5">
          <p className="text-xs font-medium text-violet-300">Biological Aging</p>
          <p className="mt-1 font-display text-2xl font-bold text-white font-mono-tabular">
            Epigenetic Drift
          </p>
          <p className="mt-1 text-xs text-cyan-100/75">
            Chronic immune &amp; oxidative stress shifts DNA methylation clocks.
          </p>
        </div>
      </div>
    </section>
  );
}
