import { useCallback, useEffect, useState } from "react";

export interface ExplorerProgress {
  points: number;
  unlockedBadges: string[];
  stagesViewed: string[];
  factsPopped: number;
  milestonesExplored: string[];
  pledgedActions: string[];
  quizCasesSolved: number;
  highScoreCatcher: number;
}

const STORAGE_KEY = "dolphin_deep_dive_progress_v1";

const DEFAULT_PROGRESS: ExplorerProgress = {
  points: 0,
  unlockedBadges: [],
  stagesViewed: ["bond"],
  factsPopped: 0,
  milestonesExplored: ["1938"],
  pledgedActions: [],
  quizCasesSolved: 0,
  highScoreCatcher: 0,
};

function evaluateBadges(next: ExplorerProgress): string[] {
  const badges = new Set(next.unlockedBadges);
  if (next.factsPopped >= 3) badges.add("bubble_explorer");
  if (next.stagesViewed.length >= 4) badges.add("bond_analyst");
  if (next.highScoreCatcher >= 100) badges.add("reef_sweeper");
  if (next.quizCasesSolved >= 3) badges.add("pfas_detective");
  if (next.milestonesExplored.length >= 4) badges.add("timeline_navigator");
  if (next.pledgedActions.length >= 3) badges.add("ocean_guardian");
  return Array.from(badges);
}

export function useExplorerProgress() {
  const [progress, setProgress] = useState<ExplorerProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_PROGRESS, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_PROGRESS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage errors
    }
  }, [progress]);

  const addPoints = useCallback((delta: number) => {
    setProgress((prev) => {
      const updated = { ...prev, points: Math.max(0, prev.points + delta) };
      updated.unlockedBadges = evaluateBadges(updated);
      return updated;
    });
  }, []);

  const markStageViewed = useCallback((stageId: string) => {
    setProgress((prev) => {
      if (prev.stagesViewed.includes(stageId)) return prev;
      const updated = {
        ...prev,
        points: prev.points + 15,
        stagesViewed: [...prev.stagesViewed, stageId],
      };
      updated.unlockedBadges = evaluateBadges(updated);
      return updated;
    });
  }, []);

  const recordFactPopped = useCallback(() => {
    setProgress((prev) => {
      const updated = {
        ...prev,
        points: prev.points + 10,
        factsPopped: prev.factsPopped + 1,
      };
      updated.unlockedBadges = evaluateBadges(updated);
      return updated;
    });
  }, []);

  const markMilestoneExplored = useCallback((year: string) => {
    setProgress((prev) => {
      if (prev.milestonesExplored.includes(year)) return prev;
      const updated = {
        ...prev,
        points: prev.points + 10,
        milestonesExplored: [...prev.milestonesExplored, year],
      };
      updated.unlockedBadges = evaluateBadges(updated);
      return updated;
    });
  }, []);

  const togglePledge = useCallback((actionId: string, pointsValue: number) => {
    setProgress((prev) => {
      const exists = prev.pledgedActions.includes(actionId);
      const pledgedActions = exists
        ? prev.pledgedActions.filter((id) => id !== actionId)
        : [...prev.pledgedActions, actionId];
      const points = Math.max(
        0,
        prev.points + (exists ? -pointsValue : pointsValue)
      );
      const updated = { ...prev, pledgedActions, points };
      updated.unlockedBadges = evaluateBadges(updated);
      return updated;
    });
  }, []);

  const recordQuizSolved = useCallback((bonusPoints: number) => {
    setProgress((prev) => {
      const updated = {
        ...prev,
        points: prev.points + bonusPoints,
        quizCasesSolved: prev.quizCasesSolved + 1,
      };
      updated.unlockedBadges = evaluateBadges(updated);
      return updated;
    });
  }, []);

  const recordCatcherScore = useCallback((score: number) => {
    setProgress((prev) => {
      const isNewHigh = score > prev.highScoreCatcher;
      const updated = {
        ...prev,
        points: prev.points + Math.round(score / 4),
        highScoreCatcher: isNewHigh ? score : prev.highScoreCatcher,
      };
      updated.unlockedBadges = evaluateBadges(updated);
      return updated;
    });
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  return {
    progress,
    addPoints,
    markStageViewed,
    recordFactPopped,
    markMilestoneExplored,
    togglePledge,
    recordQuizSolved,
    recordCatcherScore,
    resetProgress,
  };
}
