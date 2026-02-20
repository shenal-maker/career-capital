import TreeCanvas from '@/components/tree/TreeCanvas';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f5f6f7]">
      {/* Header */}
      <header className="bg-[#32373c] text-white px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-md">
        <div>
          <h1 className="text-lg font-bold tracking-tight leading-none">
            Opportunity Tracker
          </h1>
          <p className="text-xs text-gray-400 mt-0.5">
            Strategic career planning canvas · 80,000 Hours methodology
          </p>
        </div>

        {/* Teal accent dot — cosmetic */}
        <div className="w-2.5 h-2.5 rounded-full bg-[#2ebdd1]" />
      </header>

      {/* Main canvas */}
      <TreeCanvas />
    </main>
  );
}
