"use client";

export default function TrainerPortal() {
  const members = [
    { id: 1, name: "David Johnson", goal: "Muscle Gain", color: "bg-somred", border: "border-somred" },
    { id: 2, name: "Maria Garcia", goal: "Weight Loss", color: "bg-somblue", border: "border-somblue" },
    { id: 3, name: "Robert Chen", goal: "Maintenance", color: "bg-somgreen", border: "border-somgreen" },
  ];

  return (
    <div className="min-h-screen bg-somdark text-white p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-extrabold tracking-tighter shadow-sm text-transparent bg-clip-text bg-gradient-to-r from-somgreen to-emerald-300">
          THE ARCHITECT (TRAINER)
        </h1>
        <p className="text-zinc-400 mt-2 font-medium">Design routines & track member goals.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <h2 className="text-xl font-bold text-white uppercase tracking-widest mb-6 border-b border-white/10 pb-2">Assigned Members</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {members.map((member) => (
              <div key={member.id} className={`relative p-6 bg-somcard border rounded-2xl hover:bg-white/5 transition-all outline-hidden ${member.border}/50 hover:${member.border}`}>
                <div className={`absolute left-0 top-0 bottom-0 w-2 rounded-l-2xl ${member.color}`} />
                <h3 className="text-lg font-bold text-white mb-1">{member.name}</h3>
                <span className={`text-xs font-bold uppercase px-2 py-1 rounded bg-white/5 text-white border ${member.border}/20`}>
                  {member.goal}
                </span>
                
                <div className="mt-4 flex gap-2">
                  <button className="text-xs font-bold bg-white/10 hover:bg-white/20 px-3 py-2 rounded-lg transition-colors w-full">
                    View Plan
                  </button>
                  <button className="text-xs font-bold bg-somblue/10 text-somblue hover:bg-somblue/20 px-3 py-2 rounded-lg transition-colors flex items-center justify-center">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="p-6 bg-somcard rounded-2xl border border-white/5 shadow-xl h-full flex flex-col">
            <h2 className="text-xl font-bold text-white uppercase tracking-widest mb-4">Routine Builder</h2>
            <p className="text-sm text-zinc-400 mb-6 flex-grow">
              Select predefined templates to create a new routine and assign it instantly to a member's profile.
            </p>
            <button className="w-full font-bold bg-white text-black hover:bg-zinc-200 px-4 py-3 rounded-xl transition-colors mt-auto flex items-center justify-center gap-2">
              <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              Build New Routine
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
