import { Award, CheckCircle2, Lock, Sparkles } from "lucide-react";
import { useState } from "react";
import { BADGES, SURPRISE_FACTS } from "../data/oceanData";

interface DiscoveriesAndBadgesProps {
  unlockedBadges: string[];
  factsPopped: number;
  points: number;
  onPopFact: () => void;
}

export function DiscoveriesAndBadges({
  unlockedBadges,
  factsPopped,
  points,
  onPopFact,
}: DiscoveriesAndBadgesProps) {
  const [factIndex, setFactIndex] = useState(0);
  const [popping, setPopping] = useState(false);

  const currentFact = SURPRISE_FACTS[factIndex];

  const handleBubblePop = () => {
    setPopping(true);
    setFactIndex((prev) => (prev + 1) % SURPRISE_FACTS.length);
    onPopFact();
    setTimeout(() => setPopping(false), 240);
  };

  return (
    <section className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Surprise Discovery Bubble Popper */}
        <div className="flex flex-col justify-between rounded-2xl border border-cyan-300/20 bg-[#061E36]/95 p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-cyan-300">
                Surprise Ocean Discovery · {factsPopped} Popped
              </span>
              <span className="font-mono-tabular text-xs text-cyan-100/70">
                +10 pts per bubble
              </span>
            </div>

            <div
              className={`mt-4 rounded-xl border border-cyan-300/20 bg-[#041526]/80 p-5 transition-transform duration-200 ${
                popping ? "scale-[0.98]" : "scale-100"
              }`}
            >
              <p className="text-xs font-medium text-violet-300">
                {currentFact.category} · {currentFact.source}
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-white">
                {currentFact.headline}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-cyan-100/85">
                {currentFact.detail}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleBubblePop}
            className="cursor-pointer mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#22D3EE] to-[#2DD4BF] px-5 py-3 text-sm font-bold text-[#041526] hover:brightness-110 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Pop a Discovery Bubble</span>
          </button>
        </div>

        {/* Achievement Badges Gallery */}
        <div className="rounded-2xl border border-cyan-300/20 bg-[#061E36]/95 p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-300/15 pb-4">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-violet-300" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-white">
                Explorer Achievement Badges
              </h3>
            </div>
            <span className="font-mono-tabular text-sm font-semibold text-cyan-300">
              {unlockedBadges.length} / {BADGES.length} Unlocked · {points} pts
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {BADGES.map((badge) => {
              const unlocked = unlockedBadges.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  className={`rounded-xl border p-4 transition-colors ${
                    unlocked
                      ? "border-cyan-300/45 bg-[#0A2B4A]"
                      : "border-cyan-300/10 bg-[#041526]/65 opacity-75"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: unlocked
                          ? `${badge.accent}25`
                          : "rgba(148,163,184,0.12)",
                        color: unlocked ? badge.accent : "#94A3B8",
                      }}
                    >
                      {unlocked ? (
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Lock className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                    <span className="text-xs font-medium text-cyan-100/70">
                      {unlocked ? "Earned" : "Locked"}
                    </span>
                  </div>
                  <p className="mt-3 font-display text-sm font-bold text-white">
                    {badge.title}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-cyan-100/70">
                    {badge.criteria}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
