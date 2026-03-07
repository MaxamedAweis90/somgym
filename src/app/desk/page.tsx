"use client";

export default function DeskPortal() {
  return (
    <div className="min-h-screen bg-somdark text-white p-8">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tighter shadow-sm text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-yellow-300">
            OPERATIONAL FLOW (DESK)
          </h1>
          <p className="text-zinc-400 mt-2 font-medium">Live activity feed & fast actions.</p>
        </div>
        <button className="bg-white text-black font-bold py-3 px-6 rounded-xl shadow-lg hover:bg-zinc-200 transition">
          + Quick Register
        </button>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-6 bg-somcard rounded-2xl border border-white/5 shadow-xl">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-white uppercase tracking-widest">Live Activity Feed</h2>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-red-500 rounded-full animate-ping"></span>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-gradient-to-r from-somblue/10 to-transparent border border-somblue/20 flex justify-between items-center">
              <div>
                <p className="text-white font-bold">John Doe</p>
                <p className="text-xs text-zinc-400">Payment Processed - $50 - 2 mins ago</p>
              </div>
              <span className="text-xs font-bold text-somblue bg-somblue/10 px-2 py-1 rounded">PAYMENT</span>
            </div>

            <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 to-transparent border border-emerald-500/20 flex justify-between items-center">
              <div>
                <p className="text-white font-bold">Sarah Smith</p>
                <p className="text-xs text-zinc-400">Checked In - Session #12 - Just now</p>
              </div>
              <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded">CHECK-IN</span>
            </div>
          </div>
        </div>

        <div className="p-6 bg-somcard rounded-2xl border border-white/5 shadow-xl">
          <h2 className="text-xl font-bold text-white uppercase tracking-widest mb-6">Fast Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <button className="h-32 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex flex-col items-center justify-center gap-2 transition">
              <svg className="w-8 h-8 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              <span className="font-bold">Manual Check-In</span>
            </button>
            <button className="h-32 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex flex-col items-center justify-center gap-2 transition">
              <svg className="w-8 h-8 text-somblue" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
              <span className="font-bold">Collect Payment</span>
            </button>
            <button className="h-32 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex flex-col items-center justify-center gap-2 transition col-span-2">
              <svg className="w-8 h-8 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              <span className="font-bold">Member Lookup</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
