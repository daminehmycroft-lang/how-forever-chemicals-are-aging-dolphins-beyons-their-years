import { RotateCcw } from "lucide-react";
import { DeepDiveLearning } from "./components/DeepDiveLearning";
import { DiscoveriesAndBadges } from "./components/DiscoveriesAndBadges";
import { FinnVoiceChat } from "./components/FinnVoiceChat";
import { HeroSection } from "./components/HeroSection";
import { InteractiveTimeline } from "./components/InteractiveTimeline";
import { MiniGamesArcade } from "./components/MiniGamesArcade";
import { Navbar } from "./components/Navbar";
import { OceanBackdrop } from "./components/OceanBackdrop";
import { OceanProtectionHub } from "./components/OceanProtectionHub";
import { useExplorerProgress } from "./hooks/useExplorerProgress";

export default function App() {
  const {
    progress,
    addPoints,
    markStageViewed,
    recordFactPopped,
    markMilestoneExplored,
    togglePledge,
    recordQuizSolved,
    recordCatcherScore,
    resetProgress,
  } = useExplorerProgress();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#041526] text-[#ECFEFF]">
      <OceanBackdrop />

      <Navbar onDiveIn={() => scrollToSection("learn")} />

      <main className="relative z-10">
        <HeroSection
          onDiveIn={() => scrollToSection("learn")}
          onTalkToFinn={() => scrollToSection("finn")}
          points={progress.points}
          badgeCount={progress.unlockedBadges.length}
        />

        <DeepDiveLearning
          stagesViewed={progress.stagesViewed}
          onStageSelect={(stageId) => markStageViewed(stageId)}
        />

        <DiscoveriesAndBadges
          unlockedBadges={progress.unlockedBadges}
          factsPopped={progress.factsPopped}
          points={progress.points}
          onPopFact={recordFactPopped}
        />

        <InteractiveTimeline
          exploredYears={progress.milestonesExplored}
          onExploreMilestone={markMilestoneExplored}
        />

        <MiniGamesArcade
          highScoreCatcher={progress.highScoreCatcher}
          onCatcherFinish={recordCatcherScore}
          onQuizSolved={recordQuizSolved}
          onAwardPoints={addPoints}
        />

        <FinnVoiceChat onChatReward={() => addPoints(15)} />

        <OceanProtectionHub
          pledgedIds={progress.pledgedActions}
          onTogglePledge={togglePledge}
        />
      </main>

      <footer className="relative z-10 border-t border-cyan-300/15 bg-[#03101D]/90 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
          <div>
            <p className="font-display text-base font-bold text-white">
              Dolphin Deep Dive
            </p>
            <p className="mt-0.5 text-sm text-cyan-200/80">
              Dive Deeper. Discover More. Save Our Dolphins!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-cyan-100/70">
            <a href="#learn" className="hover:text-cyan-200">
              PFAS Science
            </a>
            <a href="#timeline" className="hover:text-cyan-200">
              Timeline
            </a>
            <a href="#games" className="hover:text-cyan-200">
              Mini-Games
            </a>
            <a href="#finn" className="hover:text-cyan-200">
              Ask Finn
            </a>
            <a href="#protect" className="hover:text-cyan-200">
              Protect
            </a>
            <button
              type="button"
              onClick={resetProgress}
              className="cursor-pointer inline-flex items-center gap-1 rounded border border-cyan-300/20 px-2.5 py-1 text-xs text-cyan-200/80 hover:border-cyan-300/45 hover:text-white"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Reset Progress</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
