export function Navbar({ onDiveIn }: { onDiveIn: () => void }) {
  return (
    <header className="sticky top-0 z-40 border-b border-cyan-300/15 bg-[#041526]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 rounded"
        >
          Dolphin Deep Dive
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-cyan-100/80"
        >
          <a
            href="#learn"
            className="hover:text-cyan-200 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Learn
          </a>
          <a
            href="#timeline"
            className="hover:text-cyan-200 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Timeline
          </a>
          <a
            href="#games"
            className="hover:text-cyan-200 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Mini-Games
          </a>
          <a
            href="#finn"
            className="hover:text-cyan-200 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Ask Finn
          </a>
          <a
            href="#protect"
            className="hover:text-cyan-200 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Protect
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onDiveIn}
            className="cursor-pointer rounded-lg bg-[#22D3EE] px-4 py-2 text-sm font-semibold text-[#041526] hover:bg-cyan-300 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Dive In!
          </button>
        </div>
      </div>
    </header>
  );
}
