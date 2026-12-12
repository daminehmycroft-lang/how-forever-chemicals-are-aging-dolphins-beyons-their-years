import { ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { useState } from "react";
import { TIMELINE_MILESTONES } from "../data/oceanData";

interface InteractiveTimelineProps {
  exploredYears: string[];
  onExploreMilestone: (year: string) => void;
}

const ERAS = ["All", "Discovery", "Industrial Boom", "Dolphin Science", "Action"] as const;

export function InteractiveTimeline({
  exploredYears,
  onExploreMilestone,
}: InteractiveTimelineProps) {
  const [eraFilter, setEraFilter] = useState<(typeof ERAS)[number]>("All");
  const [selectedYear, setSelectedYear] = useState(TIMELINE_MILESTONES[0].year);

  const visibleMilestones =
    eraFilter === "All"
      ? TIMELINE_MILESTONES
      : TIMELINE_MILESTONES.filter((m) => m.era === eraFilter);

  const activeMilestone =
    visibleMilestones.find((m) => m.year === selectedYear) ||
    visibleMilestones[0];

  const activeIdx = visibleMilestones.findIndex(
    (m) => m.year === activeMilestone.year
  );

  const selectMilestone = (year: string) => {
    setSelectedYear(year);
    onExploreMilestone(year);
  };

  return (
    <section
      id="timeline"
      className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-cyan-300">
            Historical Research Timeline · {exploredYears.length} of{" "}
            {TIMELINE_MILESTONES.length} Explored
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
            From 1938 Lab Bench to Dolphin Epigenetics
          </h2>
        </div>

        {/* Era filter buttons */}
        <div
          role="group"
          aria-label="Filter timeline by era"
          className="flex flex-wrap gap-1.5 rounded-xl border border-cyan-300/15 bg-[#061D33]/90 p-1"
        >
          {ERAS.map((era) => (
            <button
              key={era}
              type="button"
              onClick={() => {
                setEraFilter(era);
                const first =
                  era === "All"
                    ? TIMELINE_MILESTONES[0]
                    : TIMELINE_MILESTONES.find((m) => m.era === era);
                if (first) selectMilestone(first.year);
              }}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                eraFilter === era
                  ? "bg-[#22D3EE] text-[#041526]"
                  : "text-cyan-100/75 hover:text-white"
              }`}
            >
              {era}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive horizontal node track */}
      <div className="mt-8 rounded-2xl border border-cyan-300/20 bg-[#061E36]/95 p-6">
        <div className="flex gap-2 overflow-x-auto pb-4">
          {visibleMilestones.map((m) => {
            const isSelected = m.year === activeMilestone.year;
            const visited = exploredYears.includes(m.year);
            return (
              <button
                key={m.year}
                type="button"
                onClick={() => selectMilestone(m.year)}
                className={`cursor-pointer flex min-w-[140px] flex-1 flex-col items-start rounded-xl border p-3.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
                  isSelected
                    ? "border-cyan-300 bg-[#0D3254] text-white"
                    : "border-cyan-300/15 bg-[#041526]/70 text-cyan-100/75 hover:border-cyan-300/40"
                }`}
              >
                <span className="font-mono-tabular text-sm font-bold text-cyan-300">
                  {m.year}
                </span>
                <span className="mt-1 text-xs font-medium text-cyan-100/80">
                  {m.era}
                  {visited ? " · Read" : ""}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active milestone detail */}
        <div className="mt-4 grid grid-cols-1 gap-6 border-t border-cyan-300/15 pt-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-medium text-violet-300">
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono-tabular">{activeMilestone.year}</span>
              <span aria-hidden="true">·</span>
              <span>{activeMilestone.era}</span>
            </div>

            <h3 className="mt-2 font-display text-2xl font-bold text-white">
              {activeMilestone.title}
            </h3>

            <p className="mt-3 text-base leading-relaxed text-cyan-100/85">
              {activeMilestone.summary}
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-cyan-300/15 bg-[#041526]/80 p-5 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold text-cyan-300">
                Scientific Evidence &amp; Impact
              </p>
              <p className="mt-2 text-sm leading-relaxed text-cyan-100/85">
                {activeMilestone.scientificNote}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-cyan-300/15 pt-4">
              <span className="font-mono-tabular text-xs font-semibold text-rose-300">
                {activeMilestone.metricLabel}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={activeIdx <= 0}
                  onClick={() =>
                    activeIdx > 0 &&
                    selectMilestone(visibleMilestones[activeIdx - 1].year)
                  }
                  aria-label="Previous milestone"
                  className="cursor-pointer rounded-lg border border-cyan-300/25 p-2 text-cyan-200 hover:bg-[#0B2D4E] disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={activeIdx >= visibleMilestones.length - 1}
                  onClick={() =>
                    activeIdx < visibleMilestones.length - 1 &&
                    selectMilestone(visibleMilestones[activeIdx + 1].year)
                  }
                  aria-label="Next milestone"
                  className="cursor-pointer rounded-lg border border-cyan-300/25 p-2 text-cyan-200 hover:bg-[#0B2D4E] disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
