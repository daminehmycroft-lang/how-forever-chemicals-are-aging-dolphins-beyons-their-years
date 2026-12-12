import { CheckCircle2, Circle, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { ASSETS, OCEAN_ACTIONS } from "../data/oceanData";

interface OceanProtectionHubProps {
  pledgedIds: string[];
  onTogglePledge: (id: string, points: number) => void;
}

const CATEGORIES = ["All", "Home", "Water & Food", "Community", "Policy"] as const;

export function OceanProtectionHub({
  pledgedIds,
  onTogglePledge,
}: OceanProtectionHubProps) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const [imgError, setImgError] = useState(false);

  const visibleActions =
    filter === "All"
      ? OCEAN_ACTIONS
      : OCEAN_ACTIONS.filter((a) => a.category === filter);

  return (
    <section
      id="protect"
      className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left sanctuary visual + pledge meter */}
        <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-cyan-300/20 bg-[#061E36]/95 lg:col-span-5">
          <div className="relative h-60">
            {!imgError ? (
              <img
                src={ASSETS.coralSanctuary}
                alt="Healthy vibrant turquoise coral reef sanctuary with sunbeams and marine wildlife"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-gradient-to-br from-teal-900 to-slate-950">
                <span className="text-cyan-200">Healthy Ocean Sanctuary</span>
              </div>
            )}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061E36] via-transparent to-transparent"
              aria-hidden="true"
            />
          </div>

          <div className="p-6 pt-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-teal-300">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Save Our Dolphins Action Hub</span>
            </div>

            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Practical Steps to Cut PFAS Runoff
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-cyan-100/80">
              Every PFAS-free swap at home and every local watershed cleanup
              reduces the flow of forever chemicals into dolphin nurseries. Check
              actions below to build your Ocean Guardian pledge!
            </p>

            <div className="mt-5 rounded-xl border border-cyan-300/15 bg-[#041526]/80 p-4">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-cyan-200">Personal Ocean Pledge Progress</span>
                <span className="font-mono-tabular text-teal-300">
                  {pledgedIds.length} / {OCEAN_ACTIONS.length} Actions
                </span>
              </div>
              <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-900">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#2DD4BF] to-[#22D3EE] transition-all duration-300"
                  style={{
                    width: `${(pledgedIds.length / OCEAN_ACTIONS.length) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right interactive pledge checklist */}
        <div className="rounded-2xl border border-cyan-300/20 bg-[#061E36]/95 p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cyan-300/15 pb-4">
            <h3 className="font-display text-xl font-semibold text-white">
              Choose Your Conservation Actions
            </h3>

            <div className="flex flex-wrap gap-1 rounded-lg bg-[#041526] p-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    filter === cat
                      ? "bg-[#22D3EE] text-[#041526]"
                      : "text-cyan-100/75 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {visibleActions.map((action) => {
              const checked = pledgedIds.includes(action.id);
              return (
                <button
                  key={action.id}
                  type="button"
                  onClick={() => onTogglePledge(action.id, action.points)}
                  className={`cursor-pointer flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
                    checked
                      ? "border-teal-400/55 bg-[#0A2F4A]"
                      : "border-cyan-300/15 bg-[#041526]/70 hover:border-cyan-300/40"
                  }`}
                >
                  <span className="mt-0.5 shrink-0 text-teal-300">
                    {checked ? (
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Circle className="h-5 w-5 text-cyan-300/45" aria-hidden="true" />
                    )}
                  </span>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-medium text-cyan-300">
                        {action.category}
                      </span>
                      <span className="font-mono-tabular text-xs font-semibold text-teal-300">
                        +{action.points} pts
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {action.title}
                    </p>
                    <p className="mt-1 text-xs text-cyan-100/75">
                      {action.impact}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
