import {
  Activity,
  AlertTriangle,
  Atom,
  CheckCircle2,
  Droplets,
  Fish,
  Flame,
  Info,
} from "lucide-react";
import { useState } from "react";
import {
  ASSETS,
  DOLPHIN_ANATOMY_HOTSPOTS,
} from "../data/oceanData";

type StageId = "bond" | "pathways" | "foodweb" | "aging";

interface DeepDiveLearningProps {
  stagesViewed: string[];
  onStageSelect: (stageId: StageId) => void;
}

const STAGES: Array<{ id: StageId; label: string; short: string }> = [
  { id: "bond", label: "01. Forever Chemistry", short: "What Are PFAS?" },
  { id: "pathways", label: "02. Ocean Pathways", short: "Entering the Sea" },
  { id: "foodweb", label: "03. Bioaccumulation", short: "Inside Dolphins" },
  { id: "aging", label: "04. Biological Aging", short: "Epigenetic Clock" },
];

const EVERYDAY_SOURCES = [
  {
    name: "Firefighting Foam (AFFF)",
    route: "Coastal airfields & training sites seep into groundwater and estuaries.",
  },
  {
    name: "Water-Repellent Textiles",
    route: "Laundry wash water carries fluorinated fibers through treatment plants.",
  },
  {
    name: "Non-Stick Coatings",
    route: "Industrial manufacturing discharges reach rivers and ocean currents.",
  },
  {
    name: "Greaseproof Wrappers",
    route: "Landfill rain leachate washes dissolved PFAS into coastal creeks.",
  },
];

export function DeepDiveLearning({
  stagesViewed,
  onStageSelect,
}: DeepDiveLearningProps) {
  const [activeStage, setActiveStage] = useState<StageId>("bond");

  // Stage 1 state: Heat/Breakdown force slider
  const [energyInput, setEnergyInput] = useState(120);
  const [selectedSourceIdx, setSelectedSourceIdx] = useState(0);

  // Stage 2 state: Ocean pathway toggles
  const [pathwaysActive, setPathwaysActive] = useState({
    runoff: true,
    wastewater: true,
    rain: false,
    foam: true,
  });
  const [pathwayImgError, setPathwayImgError] = useState(false);

  // Stage 3 state: Years in estuary slider
  const [estuaryYears, setEstuaryYears] = useState(12);
  const [tissueFocus, setTissueFocus] = useState<"blood" | "blubber">("blood");

  // Stage 4 state: Epigenetic Aging Clock & Anatomy hotspots
  const [calendarAge, setCalendarAge] = useState(16);
  const [pfasLoad, setPfasLoad] = useState(1800);
  const [activeHotspotId, setActiveHotspotId] = useState(
    DOLPHIN_ANATOMY_HOTSPOTS[0].id
  );
  const [agingImgError, setAgingImgError] = useState(false);

  const handleStageChange = (id: StageId) => {
    setActiveStage(id);
    onStageSelect(id);
  };

  // Calculations for Stage 1
  const cfBroken = energyInput >= 950;
  const chBroken = energyInput >= 320;

  // Calculations for Stage 2
  const activeRouteCount = Object.values(pathwaysActive).filter(Boolean).length;
  const coastalPpt =
    (pathwaysActive.runoff ? 18 : 0) +
    (pathwaysActive.wastewater ? 14 : 0) +
    (pathwaysActive.rain ? 6 : 0) +
    (pathwaysActive.foam ? 32 : 0);

  // Calculations for Stage 3
  const planktonPpb = Math.round(6 + estuaryYears * 0.9);
  const fishPpb = Math.round(45 + estuaryYears * 11.5);
  const dolphinPlasmaNgG = Math.round(180 + estuaryYears * 95);

  // Calculations for Stage 4
  const agingAcceleration = Number(((pfasLoad / 3000) * 6.8).toFixed(1));
  const biologicalAge = Number((calendarAge + agingAcceleration).toFixed(1));
  const agingState =
    pfasLoad < 650
      ? { label: "NOMINAL", color: "text-teal-300", icon: CheckCircle2 }
      : pfasLoad < 1600
        ? { label: "ELEVATED STRESS", color: "text-amber-300", icon: AlertTriangle }
        : { label: "ACCELERATED AGING", color: "text-rose-300", icon: Activity };

  const activeHotspot =
    DOLPHIN_ANATOMY_HOTSPOTS.find((h) => h.id === activeHotspotId) ||
    DOLPHIN_ANATOMY_HOTSPOTS[0];

  return (
    <section
      id="learn"
      className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-cyan-300">
            Interactive Science Lab · {stagesViewed.length} of 4 Stages Explored
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
            How Invisible Chemicals Reach Dolphin DNA
          </h2>
        </div>
        <p className="max-w-md text-sm text-cyan-100/75">
          Select each stage and adjust the simulation controls to trace PFAS
          from everyday products into ocean food webs and cellular aging clocks.
        </p>
      </div>

      {/* Interactive Stage Switcher Tabs */}
      <div
        role="tablist"
        aria-label="PFAS educational stages"
        className="mt-7 grid grid-cols-2 gap-2 rounded-xl border border-cyan-300/15 bg-[#061D33]/90 p-1.5 lg:grid-cols-4"
      >
        {STAGES.map((stage) => {
          const isActive = activeStage === stage.id;
          const isViewed = stagesViewed.includes(stage.id);
          return (
            <button
              key={stage.id}
              role="tab"
              aria-selected={isActive}
              type="button"
              onClick={() => handleStageChange(stage.id)}
              className={`cursor-pointer flex flex-col items-start rounded-lg px-4 py-2.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
                isActive
                  ? "bg-[#22D3EE] text-[#041526] shadow-sm"
                  : "text-cyan-100/80 hover:bg-[#0B2A47] hover:text-white"
              }`}
            >
              <span className="text-xs font-semibold whitespace-nowrap">
                {stage.label}
                {isViewed && !isActive ? " · Viewed" : ""}
              </span>
              <span
                className={`text-xs ${
                  isActive ? "text-[#041526]/80 font-medium" : "text-cyan-200/60"
                }`}
              >
                {stage.short}
              </span>
            </button>
          );
        })}
      </div>

      {/* Stage 1: Carbon-Fluorine Bond Simulator */}
      {activeStage === "bond" && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Visual Canvas (7 cols) */}
          <div className="rounded-2xl border border-cyan-300/20 bg-[#061E36]/95 p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-300/15 pb-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-white">
                  Carbon-Fluorine Bond Stress Test
                </h3>
                <p className="text-xs text-cyan-100/70">
                  Compare a normal organic bond (C-H) with a PFAS bond (C-F).
                </p>
              </div>
              <span className="font-mono-tabular text-xs font-medium text-cyan-300">
                Test Temp: {energyInput}°C
              </span>
            </div>

            {/* Interactive SVG Bond Comparison */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Normal C-H Bond */}
              <div className="rounded-xl border border-cyan-300/15 bg-[#041526]/80 p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-teal-300">
                    Natural Molecule (C–H)
                  </span>
                  <span className="font-mono-tabular text-cyan-100/75">
                    {chBroken ? "Broken" : "Intact"}
                  </span>
                </div>

                <svg viewBox="0 0 220 120" className="mt-3 w-full">
                  <circle cx="65" cy="60" r="24" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
                  <text x="65" y="65" textAnchor="middle" fill="#ECFEFF" fontSize="14" fontWeight="700">
                    C
                  </text>
                  {!chBroken ? (
                    <line
                      x1="89"
                      y1="60"
                      x2="136"
                      y2="60"
                      stroke="#2DD4BF"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  ) : (
                    <>
                      <line x1="89" y1="60" x2="106" y2="54" stroke="#FB7185" strokeWidth="3" strokeDasharray="4 4" />
                      <line x1="122" y1="66" x2="140" y2="60" stroke="#FB7185" strokeWidth="3" strokeDasharray="4 4" />
                    </>
                  )}
                  <circle
                    cx={chBroken ? 168 : 155}
                    cy={chBroken ? 48 : 60}
                    r="18"
                    fill="#0F354C"
                    stroke={chBroken ? "#FB7185" : "#2DD4BF"}
                    strokeWidth="2"
                  />
                  <text
                    x={chBroken ? 168 : 155}
                    y={chBroken ? 53 : 65}
                    textAnchor="middle"
                    fill="#ECFEFF"
                    fontSize="13"
                    fontWeight="700"
                  >
                    H
                  </text>
                </svg>

                <p className="mt-2 text-xs text-cyan-100/75">
                  {chBroken
                    ? "Natural microbes, heat, and sunlight break down ordinary organic chains."
                    : "At ambient ocean temperatures, microbes gradually digest C–H bonds."}
                </p>
              </div>

              {/* PFAS C-F Bond */}
              <div className="rounded-xl border border-rose-400/25 bg-[#041526]/80 p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-rose-300">
                    PFAS Forever Bond (C–F)
                  </span>
                  <span className="font-mono-tabular text-cyan-100/75">
                    {cfBroken ? "Incinerated" : "Locked Tight"}
                  </span>
                </div>

                <svg viewBox="0 0 220 120" className="mt-3 w-full">
                  <circle cx="65" cy="60" r="24" fill="#1E293B" stroke="#FB7185" strokeWidth="2.5" />
                  <text x="65" y="65" textAnchor="middle" fill="#ECFEFF" fontSize="14" fontWeight="700">
                    C
                  </text>
                  {!cfBroken ? (
                    <>
                      <line x1="89" y1="54" x2="135" y2="54" stroke="#FB7185" strokeWidth="4" />
                      <line x1="89" y1="60" x2="135" y2="60" stroke="#A78BFA" strokeWidth="4" />
                      <line x1="89" y1="66" x2="135" y2="66" stroke="#FB7185" strokeWidth="4" />
                    </>
                  ) : (
                    <line x1="92" y1="60" x2="132" y2="60" stroke="#FBBF24" strokeWidth="3" strokeDasharray="3 5" />
                  )}
                  <circle
                    cx={cfBroken ? 165 : 155}
                    cy={cfBroken ? 72 : 60}
                    r="20"
                    fill="#3B1228"
                    stroke="#FB7185"
                    strokeWidth="2.5"
                  />
                  <text
                    x={cfBroken ? 165 : 155}
                    y={cfBroken ? 77 : 65}
                    textAnchor="middle"
                    fill="#FFE4E6"
                    fontSize="14"
                    fontWeight="700"
                  >
                    F
                  </text>
                </svg>

                <p className="mt-2 text-xs text-cyan-100/75">
                  {cfBroken
                    ? "Only extreme industrial thermal destruction (>950°C) cracks the C–F grip."
                    : "Fluorine pulls electrons so fiercely (~485 kJ/mol) that ocean water and digestion cannot break it."}
                </p>
              </div>
            </div>

            {/* Labeled Energy Slider */}
            <div className="mt-6 rounded-xl border border-cyan-300/15 bg-[#041526]/70 p-4">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="energy-slider" className="font-medium text-white flex items-center gap-2">
                  <Flame className="h-4 w-4 text-rose-300" aria-hidden="true" />
                  Thermal &amp; Environmental Breakdown Energy
                </label>
                <span className="font-mono-tabular font-semibold text-cyan-300">
                  {energyInput} °C
                </span>
              </div>
              <input
                id="energy-slider"
                type="range"
                min={20}
                max={1050}
                step={10}
                value={energyInput}
                onChange={(e) => setEnergyInput(Number(e.target.value))}
                className="mt-3 w-full accent-[#22D3EE] cursor-pointer"
              />
              <div className="mt-1 flex justify-between text-xs text-cyan-100/60 font-mono-tabular">
                <span>20°C Ocean</span>
                <span>320°C Organic Limit</span>
                <span>950°C+ Incineration</span>
              </div>
            </div>
          </div>

          {/* Control & Concept Deck (5 cols) */}
          <div className="flex flex-col justify-between rounded-2xl border border-cyan-300/20 bg-[#061E36]/95 p-6 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-cyan-300">
                <Atom className="h-4 w-4" aria-hidden="true" />
                <span>Why &ldquo;Forever Chemicals&rdquo; Persist</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-cyan-100/85">
                PFAS stands for <strong className="text-white">per- and polyfluoroalkyl substances</strong>—a family of more than 4,700 synthetic compounds engineered since the 1940s to repel water, oil, and heat.
              </p>

              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-violet-200">
                Inspect Everyday PFAS Sources
              </p>
              <div className="mt-2.5 grid grid-cols-1 gap-2">
                {EVERYDAY_SOURCES.map((src, idx) => (
                  <button
                    key={src.name}
                    type="button"
                    onClick={() => setSelectedSourceIdx(idx)}
                    className={`cursor-pointer rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
                      selectedSourceIdx === idx
                        ? "border-cyan-300 bg-[#0D3254] text-white font-semibold"
                        : "border-cyan-300/15 bg-[#041526]/60 text-cyan-100/80 hover:border-cyan-300/40"
                    }`}
                  >
                    {src.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-violet-300/20 bg-[#0A2240] p-4">
              <p className="text-xs font-semibold text-violet-200">
                Pathway Note · {EVERYDAY_SOURCES[selectedSourceIdx].name}
              </p>
              <p className="mt-1 text-sm text-cyan-50/90">
                {EVERYDAY_SOURCES[selectedSourceIdx].route}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Stage 2: Ocean Pathways */}
      {activeStage === "pathways" && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border border-cyan-300/20 bg-[#061E36]/95 lg:col-span-7">
            <div className="relative">
              {!pathwayImgError ? (
                <img
                  src={ASSETS.pfasPathway}
                  alt="Scientific pathway diagram showing PFAS coastal runoff moving through plankton and schooling fish to a bottlenose dolphin"
                  referrerPolicy="no-referrer"
                  onError={() => setPathwayImgError(true)}
                  className="h-64 w-full object-cover sm:h-80"
                />
              ) : (
                <div className="flex h-72 items-center justify-center bg-gradient-to-br from-cyan-950 to-slate-950 p-6">
                  <span className="text-cyan-200">Ocean Runoff Pathway</span>
                </div>
              )}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061E36] via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>

            <div className="p-6 pt-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-white">
                  Simulated Estuary Load
                </h3>
                <span className="font-mono-tabular text-sm font-semibold text-rose-300">
                  {coastalPpt} ng/L · {activeRouteCount} Active Sources
                </span>
              </div>

              {/* Dynamic animated water current bar */}
              <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-[#041526] border border-cyan-300/20">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.min(100, (coastalPpt / 70) * 100)}%`,
                    background:
                      coastalPpt > 40
                        ? "linear-gradient(90deg, #22D3EE, #FB7185)"
                        : "linear-gradient(90deg, #2DD4BF, #22D3EE)",
                  }}
                />
              </div>

              <p className="mt-3 text-sm text-cyan-100/80">
                Because PFAS dissolves readily in water instead of settling
                quickly, rivers act like conveyor belts—spreading persistent
                plumes across shallow bays where resident dolphins feed and raise
                calves.
              </p>
            </div>
          </div>

          {/* Toggle switches */}
          <div className="flex flex-col justify-between rounded-2xl border border-cyan-300/20 bg-[#061E36]/95 p-6 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-cyan-300">
                <Droplets className="h-4 w-4" aria-hidden="true" />
                <span>Toggle Coastal Entry Routes</span>
              </div>
              <p className="mt-2 text-sm text-cyan-100/80">
                Turn pollution sources on or off to see how multiple pathways
                combine inside coastal bays.
              </p>

              <div className="mt-4 space-y-2.5">
                {[
                  {
                    key: "foam" as const,
                    title: "Firefighting Foam Runoff",
                    desc: "+32 ng/L · Groundwater plumes from coastal airfields",
                  },
                  {
                    key: "runoff" as const,
                    title: "Industrial & River Discharge",
                    desc: "+18 ng/L · Upstream manufacturing & landfill leachate",
                  },
                  {
                    key: "wastewater" as const,
                    title: "Wastewater Effluent",
                    desc: "+14 ng/L · Conventional treatment cannot filter PFAS",
                  },
                  {
                    key: "rain" as const,
                    title: "Atmospheric Rain Deposition",
                    desc: "+6 ng/L · Airborne PFAS falling even over open ocean",
                  },
                ].map((item) => {
                  const enabled = pathwaysActive[item.key];
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() =>
                        setPathwaysActive((prev) => ({
                          ...prev,
                          [item.key]: !prev[item.key],
                        }))
                      }
                      className={`cursor-pointer flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
                        enabled
                          ? "border-cyan-300/50 bg-[#0B2D4E] text-white"
                          : "border-cyan-300/15 bg-[#041526]/60 text-cyan-100/60"
                      }`}
                    >
                      <div className="pr-3">
                        <p className="text-sm font-semibold">{item.title}</p>
                        <p className="text-xs text-cyan-100/70 font-mono-tabular">
                          {item.desc}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-md px-2.5 py-1 text-xs font-semibold ${
                          enabled
                            ? "bg-[#22D3EE] text-[#041526]"
                            : "bg-slate-800 text-slate-300"
                        }`}
                      >
                        {enabled ? "Active" : "Off"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setPathwaysActive({
                  runoff: false,
                  wastewater: false,
                  rain: false,
                  foam: false,
                })
              }
              className="cursor-pointer mt-5 w-full rounded-lg border border-cyan-300/30 py-2.5 text-sm font-semibold text-cyan-200 hover:bg-[#0B2D4E] transition-colors"
            >
              Clear All Routes (Clean Estuary Baseline)
            </button>
          </div>
        </div>
      )}

      {/* Stage 3: Bioaccumulation & Protein Binding */}
      {activeStage === "foodweb" && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-cyan-300/20 bg-[#061E36]/95 p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-xl font-semibold text-white">
                Food-Web Biomagnification Simulator
              </h3>
              <span className="font-mono-tabular text-xs font-semibold text-cyan-300">
                Exposure Duration: {estuaryYears} Years
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {[
                {
                  tier: "1. Coastal Seawater",
                  amount: "2–40 ng/L",
                  pct: 12,
                  color: "#38BDF8",
                  note: "Dissolved molecules drift through coastal marshes.",
                },
                {
                  tier: "2. Plankton & Shrimp",
                  amount: `${planktonPpb} ng/g`,
                  pct: Math.min(35, 16 + estuaryYears * 0.5),
                  color: "#2DD4BF",
                  note: "Microscopic grazers absorb PFAS from water & sediment.",
                },
                {
                  tier: "3. Mullet & Pinfish",
                  amount: `${fishPpb} ng/g`,
                  pct: Math.min(62, 24 + estuaryYears * 1.1),
                  color: "#A78BFA",
                  note: "Prey fish eat hundreds of shrimp, storing PFAS in organs.",
                },
                {
                  tier: "4. Bottlenose Dolphin (Blood & Liver)",
                  amount: `${dolphinPlasmaNgG.toLocaleString()} ng/g`,
                  pct: Math.min(100, 35 + estuaryYears * 2.1),
                  color: "#FB7185",
                  note: "Apex predators consume 15–30 lbs of fish daily for decades.",
                },
              ].map((row) => (
                <div
                  key={row.tier}
                  className="rounded-xl border border-cyan-300/15 bg-[#041526]/75 p-4"
                >
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="font-semibold text-white">{row.tier}</span>
                    <span className="font-mono-tabular font-bold" style={{ color: row.color }}>
                      {row.amount}
                    </span>
                  </div>
                  <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-900">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${row.pct}%`,
                        backgroundColor: row.color,
                      }}
                    />
                  </div>
                  <p className="mt-1.5 text-xs text-cyan-100/70">{row.note}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-cyan-300/15 bg-[#041526]/70 p-4">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="years-slider" className="font-medium text-white flex items-center gap-2">
                  <Fish className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  Dolphin Residence Time in Polluted Bay
                </label>
                <span className="font-mono-tabular font-semibold text-cyan-300">
                  {estuaryYears} Years
                </span>
              </div>
              <input
                id="years-slider"
                type="range"
                min={1}
                max={30}
                step={1}
                value={estuaryYears}
                onChange={(e) => setEstuaryYears(Number(e.target.value))}
                className="mt-3 w-full accent-[#22D3EE] cursor-pointer"
              />
            </div>
          </div>

          {/* Right column: Protein vs Blubber comparison */}
          <div className="flex flex-col justify-between rounded-2xl border border-cyan-300/20 bg-[#061E36]/95 p-6 lg:col-span-5">
            <div>
              <h4 className="font-display text-lg font-semibold text-white">
                Where Do Dolphins Store PFAS?
              </h4>
              <p className="mt-2 text-sm text-cyan-100/80">
                Compare how PFAS behaves inside a dolphin compared to older
                fat-soluble chemicals like PCBs.
              </p>

              <div className="mt-4 flex gap-2 rounded-lg bg-[#041526] p-1">
                <button
                  type="button"
                  onClick={() => setTissueFocus("blood")}
                  className={`cursor-pointer flex-1 rounded-md py-2 text-xs font-semibold transition-colors ${
                    tissueFocus === "blood"
                      ? "bg-[#22D3EE] text-[#041526]"
                      : "text-cyan-100/75 hover:text-white"
                  }`}
                >
                  Blood &amp; Liver Proteins
                </button>
                <button
                  type="button"
                  onClick={() => setTissueFocus("blubber")}
                  className={`cursor-pointer flex-1 rounded-md py-2 text-xs font-semibold transition-colors ${
                    tissueFocus === "blubber"
                      ? "bg-[#22D3EE] text-[#041526]"
                      : "text-cyan-100/75 hover:text-white"
                  }`}
                >
                  Blubber Fat Layer
                </button>
              </div>

              <div className="mt-5 rounded-xl border border-cyan-300/20 bg-[#041526]/80 p-5">
                {tissueFocus === "blood" ? (
                  <>
                    <p className="text-xs font-semibold text-rose-300">
                      PRIMARY PFAS TARGET · HIGH CONCENTRATION
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-cyan-50/90">
                      PFAS chemically mimics natural fatty acids, locking onto{" "}
                      <strong className="text-white">serum albumin</strong> in
                      blood plasma and binding proteins in the liver and kidneys.
                      Because it circulates directly in blood, it reaches immune
                      cells and organs immediately.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-xs font-semibold text-teal-300">
                      LOW PFAS STORAGE · TRADITIONAL PCB ZONE
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-cyan-50/90">
                      Older ocean pollutants like DDT and PCBs hide inside
                      blubber fat. PFAS is{" "}
                      <strong className="text-white">proteinophilic</strong>{" "}
                      (protein-loving) instead—meaning blubber tests alone miss
                      most of a dolphin&apos;s PFAS burden!
                    </p>
                  </>
                )}
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-violet-300/20 bg-[#0A2240] p-4">
              <p className="text-xs font-semibold text-violet-200">
                Maternal Transfer to Calves
              </p>
              <p className="mt-1 text-sm text-cyan-50/85">
                During pregnancy and nursing, mothers pass protein-bound PFAS to
                newborn calves via milk—giving firstborn calves a head start on
                exposure before they ever catch a fish.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Stage 4: Accelerated Biological Aging */}
      {activeStage === "aging" && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Anatomy Diagram + Clock */}
          <div className="rounded-2xl border border-cyan-300/20 bg-[#061E36]/95 p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-xl font-semibold text-white">
                  Interactive Dolphin Anatomy &amp; Epigenetic Clock
                </h3>
                <p className="text-xs text-cyan-100/75">
                  Click any glowing organ marker to inspect how PFAS accelerates
                  cellular wear.
                </p>
              </div>
            </div>

            {/* Interactive SVG Dolphin Diagram with clickable hotspots */}
            <div className="relative mt-4 overflow-hidden rounded-xl border border-cyan-300/20 bg-[#041526] p-4">
              <div className="relative mx-auto max-w-xl">
                <svg viewBox="0 0 420 200" className="w-full h-auto">
                  <defs>
                    <linearGradient id="anatomyDolphin" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#0E7490" stopOpacity="0.65" />
                      <stop offset="50%" stopColor="#14B8A6" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.7" />
                    </linearGradient>
                  </defs>
                  {/* Subtle coordinate grid lines */}
                  <line x1="0" y1="50" x2="420" y2="50" stroke="#22D3EE" strokeOpacity="0.08" />
                  <line x1="0" y1="100" x2="420" y2="100" stroke="#22D3EE" strokeOpacity="0.08" />
                  <line x1="0" y1="150" x2="420" y2="150" stroke="#22D3EE" strokeOpacity="0.08" />

                  {/* Dolphin outline */}
                  <path
                    d="M42,126 C90,76 165,48 248,63 C286,70 322,87 356,98 C374,104 386,109 380,117 C371,123 346,121 322,121 C292,121 262,130 230,141 C188,155 130,151 86,140 L38,166 L52,130 L20,115 Z"
                    fill="url(#anatomyDolphin)"
                    stroke="#67E8F9"
                    strokeWidth="2"
                  />
                  {/* Dorsal fin */}
                  <path
                    d="M196,61 C207,26 234,15 243,23 C235,39 231,52 236,62 Z"
                    fill="url(#anatomyDolphin)"
                    stroke="#67E8F9"
                    strokeWidth="2"
                  />
                  {/* Pectoral fin */}
                  <path
                    d="M258,122 C248,150 223,166 216,161 C223,146 234,130 241,123 Z"
                    fill="url(#anatomyDolphin)"
                    stroke="#67E8F9"
                    strokeWidth="2"
                  />
                  {/* Eye */}
                  <circle cx="320" cy="99" r="3.5" fill="#ECFEFF" />
                </svg>

                {/* Clickable Hotspot Buttons */}
                {DOLPHIN_ANATOMY_HOTSPOTS.map((spot) => {
                  const selected = spot.id === activeHotspotId;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspotId(spot.id)}
                      aria-label={`Inspect ${spot.organ}`}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      className={`cursor-pointer absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border-2 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                        selected
                          ? "scale-115 border-white bg-[#FB7185] text-white shadow-[0_0_16px_rgba(251,113,133,0.7)]"
                          : "border-cyan-200 bg-[#083344]/90 text-cyan-200 hover:scale-110"
                      }`}
                    >
                      <Info className="h-4 w-4" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>

              {/* Selected Organ Details */}
              <div className="mt-4 rounded-xl border border-cyan-300/20 bg-[#072139] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-display text-base font-bold text-white">
                    {activeHotspot.organ}
                  </h4>
                  <span className="font-mono-tabular text-xs text-rose-300">
                    {activeHotspot.biomarker}
                  </span>
                </div>
                <p className="mt-2 text-sm text-cyan-100/85">
                  <strong className="text-cyan-200">How PFAS Hits:</strong>{" "}
                  {activeHotspot.pfasTarget}
                </p>
                <p className="mt-1.5 text-sm text-cyan-100/85">
                  <strong className="text-violet-200">Aging Effect:</strong>{" "}
                  {activeHotspot.agingImpact}
                </p>
              </div>
            </div>
          </div>

          {/* Right column: Epigenetic Clock Sliders + Visual */}
          <div className="flex flex-col justify-between rounded-2xl border border-cyan-300/20 bg-[#061E36]/95 p-6 lg:col-span-5">
            <div>
              <div className="relative mb-5 h-40 overflow-hidden rounded-xl border border-cyan-300/15 bg-[#041526]">
                {!agingImgError ? (
                  <img
                    src={ASSETS.agingScience}
                    alt="Scientific illustration of dolphin DNA methylation helix"
                    referrerPolicy="no-referrer"
                    onError={() => setAgingImgError(true)}
                    className="h-full w-full object-cover object-center scale-110"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-cyan-200">
                    DNA Epigenetic Clock
                  </div>
                )}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041526] via-[#041526]/25 to-transparent"
                  aria-hidden="true"
                />
                <p className="absolute bottom-2.5 left-3.5 text-xs font-medium text-cyan-200">
                  Epigenetic DNA Methylation Model
                </p>
              </div>

              {/* Live Readout Box */}
              <div className="rounded-xl border border-cyan-300/20 bg-[#041526]/85 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-cyan-100/75">
                    Biological Cell Age Estimate
                  </span>
                  <span className={`inline-flex items-center gap-1.5 text-xs font-bold ${agingState.color}`}>
                    <agingState.icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {agingState.label}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-cyan-100/65">Calendar Age</p>
                    <p className="font-display text-2xl font-bold text-white font-mono-tabular">
                      {calendarAge} yrs
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-cyan-100/65">Biological Age</p>
                    <p className="font-display text-2xl font-bold text-rose-300 font-mono-tabular">
                      {biologicalAge} yrs{" "}
                      <span className="text-xs font-normal text-rose-200">
                        (+{agingAcceleration})
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Labeled Sliders */}
              <div className="mt-5 space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-medium text-white">
                    <label htmlFor="calendar-age-slider">Dolphin Calendar Age</label>
                    <span className="font-mono-tabular text-cyan-300">{calendarAge} Years</span>
                  </div>
                  <input
                    id="calendar-age-slider"
                    type="range"
                    min={5}
                    max={35}
                    value={calendarAge}
                    onChange={(e) => setCalendarAge(Number(e.target.value))}
                    className="mt-2 w-full accent-[#22D3EE] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium text-white">
                    <label htmlFor="pfas-load-slider">Estuary Plasma PFAS Load</label>
                    <span className="font-mono-tabular text-rose-300">{pfasLoad} ng/g</span>
                  </div>
                  <input
                    id="pfas-load-slider"
                    type="range"
                    min={100}
                    max={3000}
                    step={50}
                    value={pfasLoad}
                    onChange={(e) => setPfasLoad(Number(e.target.value))}
                    className="mt-2 w-full accent-[#FB7185] cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-cyan-100/70">
              Note: Model illustrates peer-reviewed mechanisms—chronic PFAS
              exposure promotes oxidative stress, immune senescence, and DNA
              methylation shifts rather than instant aging.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
