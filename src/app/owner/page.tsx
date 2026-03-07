"use client";

export default function OwnerPortal() {
  return (
    <div className="min-h-screen bg-somdark text-white p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-extrabold tracking-tighter shadow-sm text-transparent bg-clip-text bg-gradient-to-r from-somred to-orange-500">
          THE PULSE (OWNER)
        </h1>
        <p className="text-zinc-400 mt-2 font-medium">Real-time command center & revenue momentum.</p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-somcard rounded-2xl border border-white/5 shadow-xl hover:border-somred/50 transition-all col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-white">Live Gym Occupancy</h2>
            <span className="bg-red-500/10 text-red-500 px-3 py-1 rounded-full text-xs font-bold animate-pulse">LIVE</span>
          </div>
          <div className="h-64 w-full bg-gradient-to-br from-somred/20 to-[#1a1c22] rounded-xl flex items-center justify-center border border-somred/10">
            <span className="text-somred/60 font-medium">Heatmap Rendering...</span>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="p-6 bg-somcard rounded-2xl border border-white/5 shadow-xl">
            <h2 className="text-md font-bold text-zinc-400 uppercase tracking-widest">Revenue Momentum</h2>
            <div className="text-4xl font-bold text-white mt-2">$12,450</div>
            <p className="text-sm text-emerald-500 mt-1 flex items-center gap-1 font-medium">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
              +14% this week
            </p>
          </div>
          
          <div className="p-6 bg-somcard rounded-2xl border border-white/5 shadow-xl flex-grow">
            <h2 className="text-md font-bold text-zinc-400 uppercase tracking-widest">Staff Activity</h2>
            <ul className="mt-4 space-y-3">
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <span className="text-sm text-zinc-300">Desk Check-in: Sarah (2 mins ago)</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-somblue"></div>
                <span className="text-sm text-zinc-300">Trainer Assig: Mark (15 mins ago)</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
