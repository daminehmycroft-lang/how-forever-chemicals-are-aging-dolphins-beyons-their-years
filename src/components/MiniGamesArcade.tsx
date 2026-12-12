import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Gamepad2,
  Heart,
  HelpCircle,
  Puzzle,
  RotateCcw,
  Search,
  Trophy,
  XCircle,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { QUIZ_CASES, TRIVIA_QUESTIONS } from "../data/oceanData";

type GameTab = "catcher" | "detective" | "trivia" | "puzzle";

interface MiniGamesArcadeProps {
  highScoreCatcher: number;
  onCatcherFinish: (score: number) => void;
  onQuizSolved: (points: number) => void;
  onAwardPoints: (points: number) => void;
}

interface Entity {
  id: number;
  x: number;
  y: number;
  speed: number;
  kind: "fish" | "pearl" | "pfas";
  radius: number;
}

const PUZZLE_ITEMS = [
  { id: "p1", name: "AFFF Firefighting Foam", isRisk: true, tip: "Major historical PFAS source near airfields & coasts." },
  { id: "p2", name: "Cast Iron Skillet", isRisk: false, tip: "Naturally non-stick when seasoned with cooking oil—zero PFAS." },
  { id: "p3", name: "Stain-Guard Carpet Spray", isRisk: true, tip: "Traditional stain repellents rely on fluorinated chains." },
  { id: "p4", name: "Stainless Steel Bottle", isRisk: false, tip: "Durable and free from fluoropolymer coatings." },
  { id: "p5", name: "Greaseproof Popcorn Bag", isRisk: true, tip: "Old oil-resistant paper wrappers leached PFAS into landfills." },
  { id: "p6", name: "Organic Cotton Towel", isRisk: false, tip: "Untreated natural textiles keep wash water cleaner." },
];

export function MiniGamesArcade({
  highScoreCatcher,
  onCatcherFinish,
  onQuizSolved,
  onAwardPoints,
}: MiniGamesArcadeProps) {
  const [activeTab, setActiveTab] = useState<GameTab>("catcher");

  // --- Game 1: Ocean Clean-Up Catcher (Canvas) ---
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [gameStatus, setGameStatus] = useState<"idle" | "playing" | "over">("idle");
  const [liveScore, setLiveScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [timeLeft, setTimeLeft] = useState(40);
  const stateRef = useRef({
    dolphinY: 160,
    targetY: 160,
    score: 0,
    lives: 3,
    timeLeft: 40,
    entities: [] as Entity[],
    nextId: 1,
    lastSpawn: 0,
    keys: { up: false, down: false },
  });

  useEffect(() => {
    if (gameStatus !== "playing") return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
        e.preventDefault();
        stateRef.current.keys.up = true;
      }
      if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
        e.preventDefault();
        stateRef.current.keys.down = true;
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
        stateRef.current.keys.up = false;
      }
      if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
        stateRef.current.keys.down = false;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    let rafId = 0;
    let lastTime = performance.now();
    let secondAccum = 0;

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const st = stateRef.current;

      // Countdown timer
      secondAccum += dt;
      if (secondAccum >= 1) {
        secondAccum -= 1;
        st.timeLeft -= 1;
        setTimeLeft(st.timeLeft);
        if (st.timeLeft <= 0) {
          setGameStatus("over");
          onCatcherFinish(st.score);
          return;
        }
      }

      // Dolphin movement
      if (st.keys.up) st.targetY -= 260 * dt;
      if (st.keys.down) st.targetY += 260 * dt;
      st.targetY = Math.max(36, Math.min(284, st.targetY));
      st.dolphinY += (st.targetY - st.dolphinY) * Math.min(1, dt * 12);

      // Spawn entities
      if (now - st.lastSpawn > 680) {
        st.lastSpawn = now;
        const r = Math.random();
        const kind: Entity["kind"] = r < 0.48 ? "fish" : r < 0.86 ? "pfas" : "pearl";
        st.entities.push({
          id: st.nextId++,
          x: 720,
          y: 35 + Math.random() * 250,
          speed: 145 + Math.random() * 95 + (40 - st.timeLeft) * 2.5,
          kind,
          radius: kind === "pfas" ? 17 : 15,
        });
      }

      // Update & collide
      const dolphinX = 92;
      const remaining: Entity[] = [];
      for (const ent of st.entities) {
        ent.x -= ent.speed * dt;
        const dx = ent.x - dolphinX;
        const dy = ent.y - st.dolphinY;
        const hit = Math.hypot(dx, dy) < ent.radius + 24;

        if (hit) {
          if (ent.kind === "fish") {
            st.score += 15;
            setLiveScore(st.score);
          } else if (ent.kind === "pearl") {
            st.score += 30;
            setLiveScore(st.score);
            // Filter pearl clears active PFAS plumes!
            st.entities = st.entities.filter((e) => e.kind !== "pfas");
          } else if (ent.kind === "pfas") {
            st.lives -= 1;
            setLives(st.lives);
            if (st.lives <= 0) {
              setGameStatus("over");
              onCatcherFinish(st.score);
              return;
            }
          }
          continue;
        }
        if (ent.x > -40) {
          remaining.push(ent);
        }
      }
      st.entities = remaining;

      // Render canvas
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (canvas && ctx) {
        const w = canvas.width;
        const h = canvas.height;
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, "#083344");
        grad.addColorStop(1, "#041526");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Subtle current lines
        ctx.strokeStyle = "rgba(34, 211, 238, 0.12)";
        ctx.lineWidth = 1.5;
        for (let i = 0; i < 4; i++) {
          const yLine = 60 + i * 65;
          ctx.beginPath();
          ctx.moveTo(0, yLine);
          ctx.lineTo(w, yLine);
          ctx.stroke();
        }

        // Draw entities
        for (const ent of st.entities) {
          if (ent.kind === "fish") {
            ctx.fillStyle = "#5EEAD4";
            ctx.beginPath();
            ctx.ellipse(ent.x, ent.y, 14, 8, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(ent.x + 12, ent.y);
            ctx.lineTo(ent.x + 21, ent.y - 7);
            ctx.lineTo(ent.x + 21, ent.y + 7);
            ctx.closePath();
            ctx.fill();
          } else if (ent.kind === "pearl") {
            ctx.fillStyle = "#A78BFA";
            ctx.beginPath();
            ctx.arc(ent.x, ent.y, 13, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = "#EDE9FE";
            ctx.lineWidth = 2;
            ctx.stroke();
          } else {
            ctx.fillStyle = "rgba(251, 113, 133, 0.25)";
            ctx.beginPath();
            ctx.arc(ent.x, ent.y, 20, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#FB7185";
            ctx.beginPath();
            ctx.arc(ent.x, ent.y, 12, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#FFF1F2";
            ctx.font = "bold 9px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("PFAS", ent.x, ent.y + 3);
          }
        }

        // Draw player dolphin
        const dy = st.dolphinY;
        ctx.fillStyle = "#22D3EE";
        ctx.beginPath();
        ctx.ellipse(dolphinX, dy, 30, 14, 0, 0, Math.PI * 2);
        ctx.fill();
        // Snout
        ctx.beginPath();
        ctx.ellipse(dolphinX + 28, dy + 2, 11, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        // Dorsal fin
        ctx.beginPath();
        ctx.moveTo(dolphinX - 6, dy - 12);
        ctx.lineTo(dolphinX - 18, dy - 27);
        ctx.lineTo(dolphinX + 6, dy - 12);
        ctx.closePath();
        ctx.fill();
        // Tail fluke
        ctx.beginPath();
        ctx.moveTo(dolphinX - 28, dy);
        ctx.lineTo(dolphinX - 42, dy - 12);
        ctx.lineTo(dolphinX - 42, dy + 12);
        ctx.closePath();
        ctx.fill();
        // Eye
        ctx.fillStyle = "#041526";
        ctx.beginPath();
        ctx.arc(dolphinX + 18, dy - 3, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [gameStatus, onCatcherFinish]);

  const startCatcherGame = () => {
    stateRef.current = {
      dolphinY: 160,
      targetY: 160,
      score: 0,
      lives: 3,
      timeLeft: 40,
      entities: [],
      nextId: 1,
      lastSpawn: 0,
      keys: { up: false, down: false },
    };
    setLiveScore(0);
    setLives(3);
    setTimeLeft(40);
    setGameStatus("playing");
  };

  const handleCanvasPointer = (clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || gameStatus !== "playing") return;
    const rect = canvas.getBoundingClientRect();
    const relY = ((clientY - rect.top) / rect.height) * canvas.height;
    stateRef.current.targetY = Math.max(36, Math.min(284, relY));
  };

  // --- Game 2: PFAS Detective Quiz ---
  const [caseIdx, setCaseIdx] = useState(0);
  const [selectedCaseOpt, setSelectedCaseOpt] = useState<number | null>(null);
  const currentCase = QUIZ_CASES[caseIdx];

  const handleCaseAnswer = (optIdx: number) => {
    if (selectedCaseOpt !== null) return;
    setSelectedCaseOpt(optIdx);
    if (optIdx === currentCase.correctIndex) {
      onQuizSolved(25);
    }
  };

  // --- Game 3: Dolphin Trivia ---
  const [triviaIdx, setTriviaIdx] = useState(0);
  const [selectedTriviaOpt, setSelectedTriviaOpt] = useState<number | null>(null);
  const [triviaScore, setTriviaScore] = useState(0);
  const currentTrivia = TRIVIA_QUESTIONS[triviaIdx];

  const handleTriviaAnswer = (optIdx: number) => {
    if (selectedTriviaOpt !== null) return;
    setSelectedTriviaOpt(optIdx);
    if (optIdx === currentTrivia.correctIndex) {
      setTriviaScore((s) => s + 1);
      onAwardPoints(20);
    }
  };

  // --- Game 4: Product Sorter Puzzle ---
  const [puzzleAnswers, setPuzzleAnswers] = useState<Record<string, boolean>>({});
  const handlePuzzleChoice = (itemId: string, guessedRisk: boolean, actualRisk: boolean) => {
    if (itemId in puzzleAnswers) return;
    const correct = guessedRisk === actualRisk;
    setPuzzleAnswers((prev) => ({ ...prev, [itemId]: correct }));
    if (correct) onAwardPoints(15);
  };

  return (
    <section
      id="games"
      className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-cyan-300">
            Play &amp; Earn Ocean Points · Clean-Up High Score:{" "}
            <span className="font-mono-tabular text-white">{highScoreCatcher}</span>
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
            Ocean Science Mini-Games &amp; Challenges
          </h2>
        </div>

        {/* Game Selector Tabs */}
        <div
          role="tablist"
          aria-label="Choose a mini-game"
          className="flex flex-wrap gap-1.5 rounded-xl border border-cyan-300/15 bg-[#061D33]/90 p-1"
        >
          {[
            { id: "catcher" as const, label: "Clean-Up Catcher", icon: Gamepad2 },
            { id: "detective" as const, label: "PFAS Detective", icon: Search },
            { id: "trivia" as const, label: "Dolphin Trivia", icon: HelpCircle },
            { id: "puzzle" as const, label: "Source Puzzle", icon: Puzzle },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? "bg-[#22D3EE] text-[#041526]"
                    : "text-cyan-100/80 hover:text-white"
                }`}
              >
                <tab.icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Panel 1: Ocean Clean-Up Catcher */}
      {activeTab === "catcher" && (
        <div className="mt-6 rounded-2xl border border-cyan-300/20 bg-[#061E36]/95 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-cyan-300/15 pb-4">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                Ocean Clean-Up Catcher
              </h3>
              <p className="text-xs text-cyan-100/75">
                Eat teal fish (+15 pts), grab lavender Filter Pearls (+30 pts &amp;
                neutralize PFAS), and dodge coral PFAS plumes!
              </p>
            </div>

            <div className="flex items-center gap-5 font-mono-tabular text-sm">
              <span className="text-cyan-200">
                Score: <strong className="text-white">{liveScore}</strong>
              </span>
              <span className="text-violet-200">
                Time: <strong className="text-white">{timeLeft}s</strong>
              </span>
              <span className="inline-flex items-center gap-1 text-rose-300">
                <Heart className="h-4 w-4 fill-rose-400" aria-hidden="true" />
                <strong>{lives}</strong>
              </span>
            </div>
          </div>

          <div className="relative mt-5 overflow-hidden rounded-xl border border-cyan-300/25 bg-[#041526]">
            <canvas
              ref={canvasRef}
              width={700}
              height={320}
              onMouseMove={(e) => handleCanvasPointer(e.clientY)}
              onTouchMove={(e) => {
                if (e.touches[0]) handleCanvasPointer(e.touches[0].clientY);
              }}
              className="block w-full h-auto cursor-crosshair touch-none"
            />

            {gameStatus !== "playing" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#041526]/80 p-6 text-center backdrop-blur-xs">
                {gameStatus === "over" ? (
                  <>
                    <Trophy className="h-10 w-10 text-cyan-300" aria-hidden="true" />
                    <h4 className="mt-2 font-display text-2xl font-bold text-white">
                      Swim Complete! Score: {liveScore}
                    </h4>
                    <p className="mt-1 text-sm text-cyan-100/80">
                      {liveScore >= 100
                        ? "Awesome steering! You unlocked the Reef Sweeper badge!"
                        : "Reach 100 points in one swim to unlock the Reef Sweeper badge."}
                    </p>
                  </>
                ) : (
                  <>
                    <h4 className="font-display text-2xl font-bold text-white">
                      Ready to Guide the Dolphin?
                    </h4>
                    <p className="mt-1.5 max-w-md text-sm text-cyan-100/80">
                      Move your mouse/finger over the water, or press Arrow Up /
                      Down keys to swim.
                    </p>
                  </>
                )}

                <button
                  type="button"
                  onClick={startCatcherGame}
                  className="cursor-pointer mt-5 rounded-lg bg-[#22D3EE] px-6 py-2.5 text-sm font-bold text-[#041526] hover:bg-cyan-300 transition-colors"
                >
                  {gameStatus === "over" ? "Play Again" : "Start Game"}
                </button>
              </div>
            )}
          </div>

          {/* Mobile / accessible swim buttons */}
          <div className="mt-4 flex items-center justify-between gap-4">
            <p className="text-xs text-cyan-100/70">
              Controls: Mouse / Touch Drag or Up / Down Arrow Keys
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  stateRef.current.targetY = Math.max(36, stateRef.current.targetY - 36);
                }}
                aria-label="Swim Up"
                className="cursor-pointer rounded-lg border border-cyan-300/30 bg-[#041526] px-3 py-2 text-cyan-200 hover:bg-[#0B2D4E]"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  stateRef.current.targetY = Math.min(284, stateRef.current.targetY + 36);
                }}
                aria-label="Swim Down"
                className="cursor-pointer rounded-lg border border-cyan-300/30 bg-[#041526] px-3 py-2 text-cyan-200 hover:bg-[#0B2D4E]"
              >
                <ArrowDown className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Panel 2: PFAS Detective Quiz */}
      {activeTab === "detective" && (
        <div className="mt-6 rounded-2xl border border-cyan-300/20 bg-[#061E36]/95 p-6">
          <div className="flex items-center justify-between border-b border-cyan-300/15 pb-4">
            <h3 className="font-display text-xl font-bold text-white">
              PFAS Marine Detective · Case {caseIdx + 1} of {QUIZ_CASES.length}
            </h3>
            <span className="font-mono-tabular text-xs text-cyan-300">
              +25 Ocean Points per Case
            </span>
          </div>

          <div className="mt-5 rounded-xl border border-violet-300/25 bg-[#082240] p-4">
            <p className="text-xs font-semibold text-violet-200">Field Clue</p>
            <p className="mt-1 text-sm text-cyan-50/90">{currentCase.clue}</p>
          </div>

          <h4 className="mt-5 font-display text-lg font-semibold text-white">
            {currentCase.question}
          </h4>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {currentCase.options.map((opt, idx) => {
              const chosen = selectedCaseOpt === idx;
              const isCorrect = idx === currentCase.correctIndex;
              let style =
                "border-cyan-300/20 bg-[#041526]/75 text-cyan-100 hover:border-cyan-300/50";
              if (selectedCaseOpt !== null) {
                if (isCorrect) {
                  style = "border-teal-400 bg-teal-950/60 text-teal-200";
                } else if (chosen) {
                  style = "border-rose-400 bg-rose-950/60 text-rose-200";
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleCaseAnswer(idx)}
                  className={`cursor-pointer flex items-center justify-between rounded-xl border p-4 text-left text-sm font-medium transition-colors ${style}`}
                >
                  <span>{opt}</span>
                  {selectedCaseOpt !== null && isCorrect && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-300" />
                  )}
                  {selectedCaseOpt !== null && chosen && !isCorrect && (
                    <XCircle className="h-4 w-4 shrink-0 text-rose-300" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedCaseOpt !== null && (
            <div className="mt-5 flex flex-col gap-4 rounded-xl border border-cyan-300/20 bg-[#041526]/85 p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-cyan-100/90">{currentCase.explanation}</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCaseOpt(null);
                  setCaseIdx((prev) => (prev + 1) % QUIZ_CASES.length);
                }}
                className="cursor-pointer shrink-0 rounded-lg bg-[#22D3EE] px-4 py-2 text-xs font-bold text-[#041526] hover:bg-cyan-300"
              >
                Next Case
              </button>
            </div>
          )}
        </div>
      )}

      {/* Panel 3: Dolphin Trivia */}
      {activeTab === "trivia" && (
        <div className="mt-6 rounded-2xl border border-cyan-300/20 bg-[#061E36]/95 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-300/15 pb-4">
            <h3 className="font-display text-xl font-bold text-white">
              Dolphin &amp; Ocean Science Trivia · Question {triviaIdx + 1} /{" "}
              {TRIVIA_QUESTIONS.length}
            </h3>
            <span className="font-mono-tabular text-xs font-semibold text-cyan-300">
              Correct: {triviaScore} · +20 pts each
            </span>
          </div>

          <h4 className="mt-5 font-display text-lg font-semibold text-white">
            {currentTrivia.question}
          </h4>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {currentTrivia.options.map((opt, idx) => {
              const chosen = selectedTriviaOpt === idx;
              const isCorrect = idx === currentTrivia.correctIndex;
              let style =
                "border-cyan-300/20 bg-[#041526]/75 text-cyan-100 hover:border-cyan-300/50";
              if (selectedTriviaOpt !== null) {
                if (isCorrect) {
                  style = "border-teal-400 bg-teal-950/60 text-teal-200";
                } else if (chosen) {
                  style = "border-rose-400 bg-rose-950/60 text-rose-200";
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleTriviaAnswer(idx)}
                  className={`cursor-pointer rounded-xl border p-4 text-left text-sm font-medium transition-colors ${style}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {selectedTriviaOpt !== null && (
            <div className="mt-5 flex flex-col gap-4 rounded-xl border border-cyan-300/20 bg-[#041526]/85 p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-cyan-100/90">
                {currentTrivia.explanation}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedTriviaOpt(null);
                  setTriviaIdx((prev) => (prev + 1) % TRIVIA_QUESTIONS.length);
                }}
                className="cursor-pointer shrink-0 rounded-lg bg-[#22D3EE] px-4 py-2 text-xs font-bold text-[#041526] hover:bg-cyan-300"
              >
                Next Question
              </button>
            </div>
          )}
        </div>
      )}

      {/* Panel 4: Product Source Puzzle */}
      {activeTab === "puzzle" && (
        <div className="mt-6 rounded-2xl border border-cyan-300/20 bg-[#061E36]/95 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-300/15 pb-4">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                PFAS Source Sorter Puzzle
              </h3>
              <p className="text-xs text-cyan-100/75">
                Sort each item into &ldquo;PFAS Risk&rdquo; or &ldquo;Ocean-Safe
                Choice&rdquo; to earn +15 points per correct match.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPuzzleAnswers({})}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-cyan-300/25 px-3 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-[#0B2D4E]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Puzzle</span>
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PUZZLE_ITEMS.map((item) => {
              const answered = item.id in puzzleAnswers;
              const wasCorrect = puzzleAnswers[item.id];
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-cyan-300/15 bg-[#041526]/80 p-4"
                >
                  <div>
                    <p className="font-display text-base font-bold text-white">
                      {item.name}
                    </p>
                    {answered ? (
                      <p
                        className={`mt-2 text-xs font-medium ${
                          wasCorrect ? "text-teal-300" : "text-rose-300"
                        }`}
                      >
                        {wasCorrect ? "Correct Match! " : "Good try! "}
                        {item.tip}
                      </p>
                    ) : (
                      <p className="mt-1 text-xs text-cyan-100/65">
                        Classify this household or industrial item:
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      disabled={answered}
                      onClick={() => handlePuzzleChoice(item.id, true, item.isRisk)}
                      className="cursor-pointer flex-1 rounded-lg border border-rose-400/35 bg-rose-950/30 py-2 text-xs font-semibold text-rose-200 hover:bg-rose-900/40 disabled:opacity-50"
                    >
                      PFAS Risk
                    </button>
                    <button
                      type="button"
                      disabled={answered}
                      onClick={() => handlePuzzleChoice(item.id, false, item.isRisk)}
                      className="cursor-pointer flex-1 rounded-lg border border-teal-400/35 bg-teal-950/30 py-2 text-xs font-semibold text-teal-200 hover:bg-teal-900/40 disabled:opacity-50"
                    >
                      Ocean-Safe
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
