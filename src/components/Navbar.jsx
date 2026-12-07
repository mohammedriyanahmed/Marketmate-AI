import { Sparkles } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-[#FAF9F6]/85 text-[#121316] backdrop-blur-md transition-colors duration-300 dark:border-white/10 dark:bg-[#121316]/95 dark:text-white">
      <div className="mx-auto flex max-w-7xl items-center px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#121316] shadow-sm dark:border-white/15">
            <Sparkles className="h-5 w-5 text-[#BAE6FD]" />
          </div>
          <h1 className="text-lg font-extrabold tracking-tight text-[#121316] dark:text-white sm:text-xl">
            MarketMate AI
          </h1>
        </div>
      </div>
    </header>
  );
}
