export interface BadgeDef {
  id: string;
  title: string;
  criteria: string;
  accent: string;
}

export interface TimelineMilestone {
  year: string;
  era: "Discovery" | "Industrial Boom" | "Dolphin Science" | "Action";
  title: string;
  summary: string;
  scientificNote: string;
  metricLabel: string;
}

export interface SurpriseFact {
  id: string;
  category: string;
  headline: string;
  detail: string;
  source: string;
}

export interface AnatomyHotspot {
  id: string;
  organ: string;
  x: number;
  y: number;
  pfasTarget: string;
  agingImpact: string;
  biomarker: string;
}

export interface OceanActionItem {
  id: string;
  category: "Home" | "Water & Food" | "Community" | "Policy";
  title: string;
  impact: string;
  points: number;
}

export const ASSETS = {
  heroDolphin: "/src/assets/images/hero_dolphin_ocean_1797039067722.jpg",
  pfasPathway: "/src/assets/images/diagram_pfas_pathway_1797039067994.jpg",
  finnAvatar: "/src/assets/images/avatar_finn_dolphin_1797039069143.jpg",
  coralSanctuary: "/src/assets/images/coral_reef_sanctuary_1797039069530.jpg",
  agingScience: "/src/assets/images/dolphin_aging_science_1797039070024.jpg",
};

export const BADGES: BadgeDef[] = [
  {
    id: "bubble_explorer",
    title: "Bubble Explorer",
    criteria: "Pop 3 surprise ocean discovery bubbles",
    accent: "#22D3EE",
  },
  {
    id: "bond_analyst",
    title: "Chemistry Decoder",
    criteria: "Inspect all 4 interactive PFAS deep-dive stages",
    accent: "#14B8A6",
  },
  {
    id: "reef_sweeper",
    title: "Reef Sweeper",
    criteria: "Score 100+ points in Ocean Clean-Up Catcher",
    accent: "#A78BFA",
  },
  {
    id: "pfas_detective",
    title: "PFAS Detective",
    criteria: "Solve 3 cases in the PFAS Detective Quiz",
    accent: "#FB7185",
  },
  {
    id: "timeline_navigator",
    title: "Timeline Navigator",
    criteria: "Explore 4 milestones on the PFAS Research Timeline",
    accent: "#38BDF8",
  },
  {
    id: "ocean_guardian",
    title: "Ocean Guardian",
    criteria: "Complete 3 pledges in the Save Our Dolphins hub",
    accent: "#2DD4BF",
  },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: "1938",
    era: "Discovery",
    title: "Accidental Creation of Fluoropolymer Chemistry",
    summary:
      "Chemists accidentally synthesize polytetrafluoroethylene (PTFE), revealing how tightly fluorine atoms grip carbon.",
    scientificNote:
      "The carbon-fluorine (C-F) bond has a bond dissociation energy near 485 kJ/mol, making it one of the strongest single bonds in organic chemistry.",
    metricLabel: "C-F Bond Strength: ~485 kJ/mol",
  },
  {
    year: "1950s–1970s",
    era: "Industrial Boom",
    title: "Global Spread in Cookware, Stain Guards & Firefighting Foam",
    summary:
      "PFOA and PFOS enter mass production for non-stick surfaces, water-repellent fabrics, food wrappers, and aqueous film-forming foam (AFFF).",
    scientificNote:
      "Rainwater runoff, industrial discharge, and coastal fire-training sites carry persistent dissolved PFAS straight into estuaries.",
    metricLabel: "4,700+ PFAS Compounds Cataloged",
  },
  {
    year: "2000–2002",
    era: "Industrial Boom",
    title: "PFOS Phase-Out Begins After Global Wildlife Detection",
    summary:
      "Tests reveal PFOS accumulating in polar bears, seals, and human blood worldwide, prompting major manufacturers to phase out long-chain PFOS.",
    scientificNote:
      "Even after production stops, legacy PFAS remains trapped in coastal sediments and cycles through marine food webs for decades.",
    metricLabel: "Half-Life in Marine Mammals: Years",
  },
  {
    year: "2004–2009",
    era: "Dolphin Science",
    title: "Record PFOS Levels Found in Atlantic Bottlenose Dolphins",
    summary:
      "NOAA and Medical University of South Carolina researchers measure extraordinary PFAS concentrations in Charleston Harbor dolphins.",
    scientificNote:
      "Unlike DDT or PCBs that hide in blubber fat, PFAS binds to blood plasma proteins and accumulates heavily in the liver and kidneys.",
    metricLabel: "Charleston Plasma: >1,000–3,000 ng/g",
  },
  {
    year: "2015–2019",
    era: "Dolphin Science",
    title: "Immune Stress & Mother-to-Calf Transfer Documented",
    summary:
      "Health assessments in Sarasota Bay and coastal Atlantic estuaries link PFAS exposure to altered immune responses, liver enzymes, and nursing transfer.",
    scientificNote:
      "Dolphin mothers offload a portion of their chemical burden to calves via protein-rich milk during a critical window of early development.",
    metricLabel: "Multi-Generational Exposure Pathway",
  },
  {
    year: "2020–2024",
    era: "Dolphin Science",
    title: "Epigenetic Clocks Reveal Accelerated Biological Aging",
    summary:
      "DNA methylation epigenetic clocks developed for bottlenose dolphins show how chronic pollutant and PFAS stress can push biological age ahead of calendar age.",
    scientificNote:
      "Oxidative stress, chronic inflammation, and disrupted cellular repair leave measurable chemical marks on dolphin DNA.",
    metricLabel: "DNA Methylation Drift: +3 to +8 Years",
  },
  {
    year: "2024–2026",
    era: "Action",
    title: "Strict Water Limits & Essential-Use Phase-Outs Expand",
    summary:
      "Governments enforce first-ever enforceable PFAS drinking water standards, ban PFAS firefighting foams, and expand coastal bio-monitoring.",
    scientificNote:
      "Replacing non-essential PFAS coatings with safer alternatives directly reduces future coastal runoff into dolphin nurseries.",
    metricLabel: "Global Transition Underway",
  },
];

export const SURPRISE_FACTS: SurpriseFact[] = [
  {
    id: "f1",
    category: "Chemistry",
    headline: "Why PFAS Ignore Blubber",
    detail:
      "Most ocean pollutants dissolve in fat, so scientists look in dolphin blubber. PFAS are protein-loving instead, clinging tightly to albumin in dolphin blood and liver tissue.",
    source: "NOAA Marine Mammal Health Studies",
  },
  {
    id: "f2",
    category: "Biology",
    headline: "Firstborn Calves Absorb the Biggest Wave",
    detail:
      "Female dolphins transfer part of their PFAS load through milk. Because older mothers have accumulated chemicals for years, firstborn calves often receive higher concentrations.",
    source: "Sarasota Dolphin Research Program",
  },
  {
    id: "f3",
    category: "Aging Science",
    headline: "What Is an Epigenetic Clock?",
    detail:
      "Scientists read tiny methyl tags attached to dolphin DNA from skin or blood samples. Chronic chemical stress speeds up how those tags shift, making cells look older than the dolphin's true age.",
    source: "Marine Epigenetic Aging Research",
  },
  {
    id: "f4",
    category: "Ecology",
    headline: "Apex Predators Magnify the Signal",
    detail:
      "A single Atlantic bottlenose dolphin eats 15 to 30 pounds of fish daily. Each prey fish passes along its lifetime PFAS dose, concentrating it up the coastal food web.",
    source: "Estuarine Food-Web Biomagnification Data",
  },
  {
    id: "f5",
    category: "Dolphin Trivia",
    headline: "Signature Whistles Are Unique Names",
    detail:
      "Every bottlenose dolphin develops a custom signature whistle within its first months of life—functioning much like a personal name to reunite pods across murky waters.",
    source: "Marine Bioacoustics Research",
  },
  {
    id: "f6",
    category: "Hope & Recovery",
    headline: "When Rivers Clean Up, Dolphins Respond",
    detail:
      "Long-term estuary monitoring shows that phasing out specific industrial fluorochemicals leads to measurable drops in coastal fish levels over subsequent decades.",
    source: "Coastal Estuary Recovery Tracking",
  },
];

export const DOLPHIN_ANATOMY_HOTSPOTS: AnatomyHotspot[] = [
  {
    id: "liver",
    organ: "Liver & Blood Plasma",
    x: 49,
    y: 52,
    pfasTarget:
      "PFAS molecules mimic fatty acids and bind strongly to blood serum albumin and liver fatty-acid binding proteins.",
    agingImpact:
      "Triggers elevated liver enzymes, lipid metabolism disruption, and persistent oxidative stress that strains tissue renewal.",
    biomarker: "Highest PFAS tissue concentration (up to 10x muscle levels)",
  },
  {
    id: "immune",
    organ: "Immune System & Spleen",
    x: 41,
    y: 44,
    pfasTarget:
      "Chronic PFAS mixtures alter T-cell and B-cell lymphocyte signaling in circulating dolphin immune cells.",
    agingImpact:
      "Drives 'inflammaging'—a state of constant low-grade immune activation that wears down cellular defenses prematurely.",
    biomarker: "Altered cytokine & lymphocyte proliferation markers",
  },
  {
    id: "thyroid",
    organ: "Thyroid & Brain Axis",
    x: 68,
    y: 41,
    pfasTarget:
      "PFAS competes with natural thyroid hormones (T4) for transport proteins, altering metabolic rate signaling.",
    agingImpact:
      "Disrupted metabolic and cellular repair rhythms accelerate mitochondrial fatigue and biological clock drift.",
    biomarker: "Modified thyroid hormone transport ratios",
  },
  {
    id: "dna",
    organ: "Cellular DNA & Epigenome",
    x: 31,
    y: 54,
    pfasTarget:
      "Long-term oxidative stress from forever chemicals leaves lasting changes on DNA methylation patterns.",
    agingImpact:
      "Epigenetic clocks tick faster—meaning a 14-year-old dolphin in a high-PFAS estuary can show cellular aging of a 20+ year old.",
    biomarker: "Accelerated DNA methylation age residual",
  },
];

export const OCEAN_ACTIONS: OceanActionItem[] = [
  {
    id: "cookware",
    category: "Home",
    title: "Choose PFAS-free cast iron, stainless steel, or ceramic cookware",
    impact: "Cuts demand for fluoropolymer coatings whose factory waste enters waterways.",
    points: 30,
  },
  {
    id: "textiles",
    category: "Home",
    title: "Skip stain-resistant sprays and look for 'PFAS-Free' rain gear",
    impact: "Prevents fluorinated micro-fibers from washing down household drains during laundry.",
    points: 30,
  },
  {
    id: "packaging",
    category: "Water & Food",
    title: "Use reusable containers instead of greaseproof fast-food wrappers",
    impact: "Reduces landfill leachate carrying food-contact PFAS into coastal groundwater.",
    points: 25,
  },
  {
    id: "filter",
    category: "Water & Food",
    title: "Filter tap water with certified activated carbon or reverse osmosis",
    impact: "Protects household health and highlights local water quality data.",
    points: 25,
  },
  {
    id: "cleanup",
    category: "Community",
    title: "Join a local watershed or beach cleanup crew",
    impact: "Removes plastic & chemical-coated litter before tides sweep it into coastal nurseries.",
    points: 35,
  },
  {
    id: "policy",
    category: "Policy",
    title: "Support local bans on PFAS firefighting foams and estuary monitoring",
    impact: "Directly protects coastal bottlenose dolphin habitats like bays and river mouths.",
    points: 40,
  },
];

export const QUIZ_CASES = [
  {
    id: "case-1",
    clue: "Lab Report: Coastal estuary samples show sharp spikes of PFOS near an old coastal airfield where emergency drills took place for 30 years.",
    question: "What was the most likely primary source of this PFAS plume?",
    options: [
      "Aqueous Film-Forming Firefighting Foam (AFFF)",
      "Natural sea salt evaporation",
      "Coral reef photosynthesis",
      "Solar panel reflections",
    ],
    correctIndex: 0,
    explanation:
      "Legacy Class-B firefighting foams (AFFF) contained high levels of PFOS and PFOA that leached directly into coastal groundwater and bays.",
  },
  {
    id: "case-2",
    clue: "Biopsy Puzzle: Scientists test a dolphin's blubber and find modest PFAS, then test blood plasma and liver and find levels 15 times higher.",
    question: "Why does PFAS concentrate in blood and liver instead of fat?",
    options: [
      "PFAS evaporates out of dolphin skin",
      "PFAS binds tightly to proteins like serum albumin",
      "Dolphins digest PFAS into oxygen",
      "PFAS only stays inside dolphin teeth",
    ],
    correctIndex: 1,
    explanation:
      "Unlike fat-loving pollutants (PCBs), PFAS molecules mimic fatty acids and bind strongly to proteins in blood plasma, liver, and kidneys.",
  },
  {
    id: "case-3",
    clue: "Aging Mystery: Two dolphins are both 16 calendar years old by tooth-ring analysis, yet Dolphin B lives in a heavily polluted harbor and shows cells matching age 23.",
    question: "Which tool helps scientists measure this hidden biological age gap?",
    options: [
      "Underwater sonar depth gauge",
      "Epigenetic DNA methylation clock",
      "Counting dorsal fin notches",
      "Measuring tail fluke width",
    ],
    correctIndex: 1,
    explanation:
      "Epigenetic clocks analyze chemical methyl tags along dolphin DNA that shift predictably with age—and accelerate under chronic chemical and immune stress.",
  },
  {
    id: "case-4",
    clue: "Food Web Check: A small shrimp contains 4 parts per billion (ppb) of PFAS. A mullet eats hundreds of shrimp, and a dolphin eats thousands of mullets.",
    question: "What is this upward concentration effect called?",
    options: [
      "Photosynthesis",
      "Echolocation",
      "Biomagnification",
      "Desalination",
    ],
    correctIndex: 2,
    explanation:
      "Biomagnification occurs when persistent chemicals that cannot be broken down become increasingly concentrated at higher trophic levels of the food web.",
  },
];

export const TRIVIA_QUESTIONS = [
  {
    id: "t1",
    question: "Why are PFAS nicknamed 'forever chemicals'?",
    options: [
      "They glow forever in the dark",
      "Their carbon-fluorine bonds resist natural breakdown for centuries",
      "They only exist at the bottom of the Mariana Trench",
      "They freeze ocean water permanently",
    ],
    correctIndex: 1,
    explanation:
      "The bond between carbon and fluorine is one of the strongest in chemistry, preventing microbes, sunlight, or digestion from easily breaking PFAS apart.",
  },
  {
    id: "t2",
    question: "Roughly how much fish does an adult bottlenose dolphin eat every day?",
    options: [
      "1 to 2 pounds",
      "15 to 30 pounds",
      "120 pounds",
      "Only microscopic algae",
    ],
    correctIndex: 1,
    explanation:
      "Adult bottlenose dolphins eat roughly 4% to 6% of their body weight daily—about 15 to 30 pounds of fish and squid—absorbing any persistent PFAS inside their prey.",
  },
  {
    id: "t3",
    question: "How can newborn dolphin calves inherit PFAS before eating solid fish?",
    options: [
      "Through nursing mother's protein-rich milk",
      "By breathing ocean mist",
      "From coral reef sand",
      "From moonlight reflection",
    ],
    correctIndex: 0,
    explanation:
      "Mother dolphins transfer a portion of their accumulated PFAS burden across the placenta and through protein-rich milk during nursing.",
  },
  {
    id: "t4",
    question: "Which body system shows early warning signs of accelerated aging from PFAS?",
    options: [
      "Only the outer dorsal fin",
      "Immune system, liver metabolism, and DNA methylation patterns",
      "Blowhole cartilage only",
      "Tail fluke swimming muscles only",
    ],
    correctIndex: 1,
    explanation:
      "Studies connect elevated PFAS in bottlenose dolphins with chronic immune activation ('inflammaging'), liver stress, and accelerated epigenetic aging.",
  },
  {
    id: "t5",
    question: "Which U.S. coastal estuary famously revealed some of the highest wild dolphin PFOS levels?",
    options: [
      "Charleston Harbor, South Carolina",
      "Arctic Glacier Bay",
      "Great Salt Lake",
      "Lake Tahoe",
    ],
    correctIndex: 0,
    explanation:
      "Landmark NOAA and MUSC studies in Charleston Harbor measured PFOS concentrations exceeding 1,000–3,000 ng/g in resident bottlenose dolphins.",
  },
  {
    id: "t6",
    question: "What everyday kitchen choice helps lower global PFAS demand?",
    options: [
      "Using stainless steel, cast iron, or ceramic cookware instead of old PTFE non-stick",
      "Washing plastic forks in ocean water",
      "Turning up the refrigerator",
      "Boiling seawater daily",
    ],
    correctIndex: 0,
    explanation:
      "Choosing naturally non-stick cast iron, stainless steel, or PFAS-free ceramic reduces fluoropolymer manufacturing waste near rivers and coasts.",
  },
];
