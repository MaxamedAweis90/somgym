"use client";

import { useState } from "react";
import { 
  Home, 
  PlaySquare, 
  CalendarDays, 
  ListTodo, 
  User, 
  Settings, 
  MessageCircleQuestion, 
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Activity,
  CreditCard,
  Target
} from "lucide-react";

// Mock roles
type Role = "OWNER" | "DESK" | "TRAINER" | "MEMBER";

export default function Dashboard() {
  const [role, setRole] = useState<Role>("OWNER");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Home");

  // Define sidebar items per role
  const getSidebarItems = (currentRole: Role) => {
    const baseItems = [
      { id: "Home", icon: Home, label: "Dashboard" },
      { id: "Calendar", icon: CalendarDays, label: "Schedule" },
    ];

    if (currentRole === "OWNER") {
      baseItems.push({ id: "Analytics", icon: TrendingUp, label: "The Pulse" });
    }
    if (currentRole === "DESK") {
      baseItems.push({ id: "Operations", icon: ListTodo, label: "Fast Actions" });
    }
    if (currentRole === "TRAINER") {
      baseItems.push({ id: "Clients", icon: User, label: "Clients Builder" });
    }

    return [
      ...baseItems,
      { id: "Settings", icon: Settings, label: "Settings" }
    ];
  };

  const navItems = getSidebarItems(role);

  return (
    <div className="flex h-screen w-full bg-somlight font-[family-name:var(--font-geist-sans)] overflow-hidden">
      
      {/* Role Switcher (For Demo Purposes only) */}
      <div className="absolute top-4 right-4 flex gap-2 z-50">
        <select 
          value={role} 
          onChange={(e) => {
            setRole(e.target.value as Role);
            setActiveTab("Home");
          }}
          className="bg-white border border-zinc-200 text-sm font-bold px-3 py-2 rounded-lg shadow cursor-pointer outline-hidden"
        >
          <option value="OWNER">Owner View</option>
          <option value="DESK">Desk View</option>
          <option value="TRAINER">Trainer View</option>
          <option value="MEMBER">Member View</option>
        </select>
      </div>

      {/* Sidebar */}
      <aside 
        className={`bg-somdark text-white flex flex-col transition-all duration-300 ease-in-out relative shrink-0
          ${isSidebarOpen ? "w-64" : "w-20"}
        `}
      >
        {/* Logo Area */}
        <div className="h-24 flex items-center justify-center relative border-b border-white/5">
          <div className="flex items-center justify-center gap-3">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 22H22L12 2Z" stroke="#c6f14b" strokeWidth="2" strokeLinejoin="round"/>
              <circle cx="12" cy="14" r="3" fill="#c6f14b"/>
            </svg>
            {isSidebarOpen && <span className="font-extrabold text-xl tracking-widest text-[#c6f14b]">SOMA</span>}
          </div>
          {/* Collapse Toggle */}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="absolute -right-4 top-1/2 -transform-y-1/2 bg-somaccent text-somdark p-1 rounded-full shadow-md hover:scale-110 transition cursor-pointer z-50"
          >
            {isSidebarOpen ? <ChevronLeft size={16} strokeWidth={3} /> : <ChevronRight size={16} strokeWidth={3} />}
          </button>
        </div>

          {/* Navigation Items */}
          <nav className="flex-1 py-8 px-4 flex flex-col gap-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-4 px-3 py-3 rounded-2xl transition-all group relative cursor-pointer
                    ${isActive ? "bg-somaccent text-somdark shadow-lg shadow-somaccent/20" : "text-zinc-500 hover:text-white hover:bg-white/5"}
                  `}
                  title={item.label}
                >
                  <Icon size={22} className={`shrink-0 ${isActive ? "stroke-[2.5px]" : "stroke-2"}`} />
                  {isSidebarOpen && (
                    <span className="font-semibold whitespace-nowrap">{item.label}</span>
                  )}
                  {/* Tooltip for collapsed state */}
                  {!isSidebarOpen && (
                    <div className="absolute left-full ml-4 px-2 py-1 bg-somdark border border-white/10 text-white text-xs font-bold rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
                      {item.label}
                    </div>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Bottom Action (Help) */}
          <div className="p-4 border-t border-white/5 mb-4">
            <button className="flex items-center gap-4 px-3 py-3 rounded-2xl transition-all text-zinc-500 hover:text-white w-full cursor-pointer hover:bg-white/5 group relative">
              <MessageCircleQuestion size={22} />
              {isSidebarOpen && <span className="font-semibold whitespace-nowrap">Support</span>}
              {!isSidebarOpen && (
                <div className="absolute left-full ml-4 px-2 py-1 bg-somdark border border-white/10 text-white text-xs font-bold rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
                  Support
                </div>
              )}
            </button>
          </div>
        </aside>

        {/* Dynamic Main Content Area */}
        <main className="flex-1 h-full overflow-y-auto bg-[#f8fafc] text-somtext-dark rounded-xl sm:rounded-[2rem] sm:my-2 sm:mr-2 sm:p-2 border border-black/5 shadow-inner">
          <div className="bg-white rounded-xl sm:rounded-3xl w-full h-full p-6 sm:p-10 shadow-xs overflow-y-auto relative">
            
            {/* Contextual Header based on Role */}
            <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-somtext-dark">
                  {role === "OWNER" ? "The Pulse Command Center" : 
                   role === "DESK" ? "Operational Flow" : 
                   role === "TRAINER" ? "Client Architect" : "Good Morning, Welcome Back!"}
                </h1>
                <p className="text-somtext-muted mt-1 text-sm font-medium">
                  {role === "OWNER" ? "Real-time revenue and gym occupancy." : 
                   role === "DESK" ? "Manage live traffic and fast actions." : 
                   role === "TRAINER" ? "Design routines and review Client goals." : "Let's do some workout today..."}
                </p>
              </div>

              {/* Profile area from Image */}
              <div className="flex items-center gap-6">
                <div className="hidden sm:flex items-center bg-zinc-100 rounded-full py-2 px-4 gap-2">
                  <span className="font-bold text-sm">Weekly</span>
                  <ChevronRight size={14} className="text-zinc-400 rotate-90" />
                </div>
                <div className="flex items-center gap-4 border-l border-zinc-200 pl-6">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-zinc-200 border-2 border-white shadow-sm shrink-0">
                    <img src="https://i.pravatar.cc/150?img=47" alt="Profile" className="w-full h-full object-cover" />
                  </div>
                  <div className="hidden lg:block">
                    <p className="font-extrabold text-sm whitespace-nowrap">Tracy F. Cortez</p>
                    <p className="text-xs text-zinc-500 font-medium">{role} Access</p>
                  </div>
                </div>
              </div>
            </header>

            {/* Sub-Views Logic */}
            {activeTab === "Home" && <HomeDashboard role={role} />}
            {activeTab === "Analytics" && <PulseDashboard />}
            {activeTab === "Operations" && <DeskDashboard />}
            {activeTab === "Clients" && <TrainerDashboard />}

          </div>
        </main>
    </div>
  );
}

// --- Specific Role Sub-Components Below ---

function HomeDashboard({ role }: { role: Role }) {
  if (role === "MEMBER") return <MemberDashboard />;
  // For Staff roles returning home, show a summary
  return (
    <div className="grid gap-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Active Members", val: "1.2k", icon: "💧" },
          { label: "Daily Revenue", val: "$2.54k", icon: "🔥" },
          { label: "Current Occupancy", val: "124", icon: "❤️" },
          { label: "Staff on Shift", val: "13", icon: "🌙" },
        ].map((stat, i) => (
          <div key={i} className="bg-white border border-zinc-100 p-6 rounded-[1.5rem] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <span className="text-3xl font-extrabold text-somtext-dark">{stat.val}</span>
              <span className="text-2xl opacity-80">{stat.icon}</span>
            </div>
            <span className="text-sm font-semibold text-zinc-400">{stat.label}</span>
          </div>
        ))}
      </div>
      <div className="mt-8 flex items-center justify-center h-64 border-2 border-dashed border-zinc-200 rounded-3xl text-zinc-400 font-bold tracking-widest uppercase">
        Use Sidebar to Navigate to Role-Specific Tools.
      </div>
    </div>
  );
}

function PulseDashboard() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white border border-zinc-100 rounded-3xl shadow-[0_8px_30px_-4px_rgba(0,0,0,0.05)] md:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-somtext-dark">Live Gym Occupancy</h2>
            <span className="bg-red-50 text-red-500 px-3 py-1 rounded-full text-xs font-extrabold animate-pulse uppercase tracking-wider">Live</span>
          </div>
          <div className="h-64 w-full bg-gradient-to-br from-somaccent/20 to-zinc-50 rounded-2xl flex items-center justify-center border border-zinc-100 relative overflow-hidden">
            {/* Simulated Heatmap SVG */}
            <svg className="absolute w-full h-full opacity-60" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0,50 Q25,20 50,50 T100,50 V100 H0 Z" fill="#c6f14b" />
            </svg>
            <span className="text-somtext-dark font-extrabold z-10 text-xl tracking-widest drop-shadow-md">HEATMAP ACTIVE</span>
          </div>
        </div>
        
        <div className="flex flex-col gap-6">
          <div className="p-6 bg-somtext-dark text-white rounded-3xl shadow-xl flex flex-col">
            <h2 className="text-sm font-bold opacity-70 uppercase tracking-widest">Revenue Momentum</h2>
            <div className="text-5xl font-extrabold mt-4 mb-2">$12.4k</div>
            <div className="text-sm text-somaccent font-bold flex items-center gap-1 mt-auto">
              <TrendingUp size={16} /> +14% this week
            </div>
          </div>
          <div className="bg-white border border-zinc-100 p-6 rounded-[1.5rem] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
            <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-4">Staff Timeline</h2>
             <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-somaccent"></div>
                <span className="text-sm font-medium">Front Desk: Sarah (2m ago)</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-somblue"></div>
                <span className="text-sm font-medium">Trainer Assig: Mark (15m)</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function DeskDashboard() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-end mb-6">
        <button className="bg-somdark text-somaccent font-extrabold py-3 px-6 rounded-xl shadow-lg hover:scale-105 transition active:scale-95 cursor-pointer">
          + Quick Register
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-3xl border border-zinc-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
          <h2 className="text-lg font-bold text-somtext-dark uppercase tracking-widest mb-6">Live Activity Feed</h2>
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-100 flex justify-between items-center group cursor-pointer hover:bg-zinc-100 transition">
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex justify-center items-center font-bold">JD</div>
                <div>
                  <p className="font-extrabold text-somtext-dark">John Doe</p>
                  <p className="text-xs text-zinc-500 font-medium">Processed - $50 - 2m ago</p>
                </div>
              </div>
              <span className="text-xs font-bold text-blue-600 bg-blue-100 px-3 py-1.5 rounded-lg">PAYMENT</span>
            </div>
            
            <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-100 flex justify-between items-center group cursor-pointer hover:bg-zinc-100 transition">
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex justify-center items-center font-bold">SS</div>
                <div>
                  <p className="font-extrabold text-somtext-dark">Sarah Smith</p>
                  <p className="text-xs text-zinc-500 font-medium">Session #12 - Just now</p>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-100 px-3 py-1.5 rounded-lg">CHECK-IN</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-zinc-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
          <h2 className="text-lg font-bold text-somtext-dark uppercase tracking-widest mb-6">Fast Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <button className="h-32 rounded-2xl bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 flex flex-col items-center justify-center gap-3 transition hover:-translate-y-1 shadow-sm hover:shadow-md cursor-pointer">
              <ListTodo size={32} className="text-somtext-dark" />
              <span className="font-extrabold text-sm text-somtext-dark">Manual Check-In</span>
            </button>
            <button className="h-32 rounded-2xl bg-somaccent/20 hover:bg-somaccent/40 border border-somaccent/50 flex flex-col items-center justify-center gap-3 transition hover:-translate-y-1 shadow-sm hover:shadow-md cursor-pointer">
              <CreditCard size={32} className="text-somdark" />
              <span className="font-extrabold text-sm text-somtext-dark">Collect Payment</span>
            </button>
            <button className="h-32 col-span-2 rounded-2xl bg-somdark text-white hover:bg-black border border-somdark flex flex-col items-center justify-center gap-3 transition shadow-md hover:shadow-lg cursor-pointer">
              <Target size={32} className="text-somaccent" />
              <span className="font-extrabold text-sm">Member Lookup</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrainerDashboard() {
  const members = [
    { id: 1, name: "David Johnson", goal: "Muscle Gain", color: "bg-somred", text: "text-somred" },
    { id: 2, name: "Maria Garcia", goal: "Weight Loss", color: "bg-somblue", text: "text-somblue" },
    { id: 3, name: "Robert Chen", goal: "Maintenance", color: "bg-somgreen", text: "text-somgreen" },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-2">
        <h2 className="text-lg font-bold text-somtext-dark uppercase tracking-widest mb-6 px-2">Assigned Members</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {members.map((member) => (
            <div key={member.id} className="relative p-6 bg-white border border-zinc-100 rounded-3xl shadow-[0_8px_30px_-4px_rgba(0,0,0,0.04)] hover:shadow-lg transition-all group overflow-hidden">
              <div className={`absolute left-0 top-0 bottom-0 w-2 ${member.color}`} />
              <h3 className="text-xl font-extrabold text-somtext-dark mb-1 ml-2">{member.name}</h3>
              <p className={`text-xs font-bold uppercase tracking-wider ml-2 ${member.text}`}>{member.goal}</p>
              
              <div className="mt-6 flex gap-2 ml-2">
                <button className="flex-1 text-xs font-bold bg-zinc-100 text-somtext-dark py-2.5 rounded-lg hover:bg-zinc-200 transition cursor-pointer">
                  View Plan
                </button>
                <button className="w-10 flex items-center justify-center bg-somdark text-white py-2.5 rounded-lg hover:bg-black transition cursor-pointer">
                  <Activity size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="bg-somdark text-white rounded-[2rem] p-8 h-full flex flex-col shadow-2xl relative overflow-hidden">
          <div className="absolute -right-6 -top-6 w-32 h-32 bg-somaccent/20 rounded-full blur-2xl"></div>
          <h2 className="text-xl font-extrabold text-somaccent tracking-tight mb-2">Routine Builder</h2>
          <p className="text-sm font-medium text-zinc-400 mb-8 z-10">Select predefined templates to create a new routine instantly for a client.</p>
          
          <div className="flex-grow"></div>
          
          <button className="w-full bg-somaccent text-somdark font-extrabold py-4 rounded-xl shadow-lg shadow-somaccent/20 hover:scale-105 transition active:scale-95 cursor-pointer flex justify-center items-center gap-2">
            <Activity size={20} /> Build New
          </button>
        </div>
      </div>
    </div>
  );
}

// Exactly like the right/middle columns in the image
function MemberDashboard() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { val: "1.2", sub: "Water liters", icon: "💧" },
          { val: "2.54", sub: "Kilo Calories", icon: "🔥" },
          { val: "124", sub: "Beats/min", icon: "❤️" },
          { val: "13", sub: "Hours Sleep", icon: "🌙" },
        ].map((stat, i) => (
          <div key={i} className="bg-white border border-zinc-100 p-6 rounded-3xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] flex flex-col justify-between hover:-translate-y-1 transition duration-300">
            <div className="flex justify-between items-start mb-4">
              <span className="text-3xl font-extrabold text-somtext-dark">{stat.val}</span>
              <span className="text-2xl opacity-80 bg-zinc-50 p-2 rounded-full shadow-inner">{stat.icon}</span>
            </div>
            <span className="text-sm font-bold text-zinc-400 tracking-wide">{stat.sub}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Main Chart Card */}
          <div className="bg-white border border-zinc-100 p-8 rounded-3xl shadow-[0_8px_30px_-4px_rgba(0,0,0,0.05)]">
            <div className="flex justify-between items-center mb-6">
               <h2 className="font-extrabold tracking-wide text-lg">Workout Activity</h2>
               <div className="flex gap-4 text-xs font-bold uppercase">
                  <span className="flex items-center gap-1 text-somtext-dark"><div className="w-2 h-2 rounded-full bg-somtext-dark"></div> Online</span>
                  <span className="flex items-center gap-1 text-zinc-400"><div className="w-2 h-2 rounded-full bg-somaccent"></div> Offline</span>
               </div>
            </div>
            
            <div className="w-full h-48 bg-zinc-50 rounded-xl flex items-center justify-center border-dashed border-2 border-zinc-200 text-zinc-400 font-bold overflow-hidden relative">
               <div className="w-full h-full opacity-50 relative top-10">
                 {/* Fake Chart Lines */}
                 <svg viewBox="0 0 100 50" className="w-full h-full stroke-somtext-dark" fill="none" strokeWidth="1">
                   <path d="M0,25 Q10,10 20,25 T40,25 T60,25 T80,25 T100,5" />
                 </svg>
                 <svg viewBox="0 0 100 50" className="absolute top-0 w-full h-full stroke-somaccent" fill="none" strokeWidth="1">
                   <path d="M0,45 Q15,40 25,20 T50,30 T75,10 T100,40" />
                 </svg>
               </div>
               <span className="absolute z-10 tracking-widest bg-white p-2 text-xs shadow-md rounded-md text-somtext-dark border-b-2 border-somaccent">Graphic Rendered</span>
            </div>
          </div>

          {/* Lower Grid (Subscription/Payment etc) */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-somaccent/10 border border-somaccent/20 p-6 rounded-3xl flex flex-col items-center text-center">
              <span className="font-extrabold text-sm uppercase tracking-widest text-somtext-dark mb-1">Subscription</span>
              <span className="text-somtext-dark/80 text-xs font-bold mb-4">Standard - Monthly</span>
              <div className="mt-auto">
                <button className="bg-somaccent text-somdark font-extrabold px-6 py-2 rounded-xl shadow-[0_4px_15px_-3px_rgba(198,241,75,0.6)] hover:scale-105 transition cursor-pointer">Upgrade to Pro</button>
              </div>
            </div>
            <div className="bg-white border border-zinc-100 p-6 rounded-3xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
              <span className="font-extrabold text-sm uppercase tracking-widest text-somtext-dark mb-4 block">Payment</span>
              <p className="text-xs font-bold text-zinc-500 mb-1">Renew by</p>
              <div className="flex justify-between items-center mb-4">
                <span className="font-extrabold text-sm text-somtext-dark">22 Dec 2026</span>
                <span className="bg-somaccent/30 text-somdark font-bold text-xs px-3 py-1 rounded-full">Pay Now</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar logic from image (Progress/Offline Exercises) */}
        <div className="space-y-6">
          <div className="bg-white border border-zinc-100 p-6 rounded-3xl shadow-[0_8px_30px_-4px_rgba(0,0,0,0.05)] text-center relative overflow-hidden">
             <div className="absolute right-0 top-0 w-24 h-full bg-somaccent/20 skew-x-12 -mr-6"></div>
             <h3 className="font-extrabold text-left mb-6 relative z-10">Progress</h3>
             <div className="text-left space-y-4 relative z-10">
               <div>
                 <div className="font-extrabold text-xl">56 kms</div>
                 <div className="text-xs font-bold text-zinc-400">Weekly distance</div>
               </div>
               <div>
                 <div className="font-extrabold text-xl">236 kms</div>
                 <div className="text-xs font-bold text-zinc-400">Total distance covered</div>
               </div>
             </div>
          </div>
          
          <div className="bg-white border border-zinc-100 p-6 rounded-3xl shadow-[0_8px_30px_-4px_rgba(0,0,0,0.05)]">
            <h3 className="font-extrabold mb-4">Offline Exercises</h3>
            <div className="space-y-3">
              <div className="flex gap-3 items-center group cursor-pointer p-2 hover:bg-zinc-50 rounded-xl transition">
                <div className="w-16 h-12 bg-somdark rounded-lg flex items-center justify-center relative overflow-hidden">
                   <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=100&q=80')] bg-cover opacity-50"></div>
                   <PlaySquare size={16} className="text-white absolute z-10" />
                </div>
                <div>
                   <span className="font-extrabold text-sm block group-hover:text-somblue transition">Cardio Exercises</span>
                   <span className="text-xs text-zinc-400 font-medium leading-none block">Boost your energy</span>
                </div>
              </div>

               <div className="flex gap-3 items-center group cursor-pointer p-2 hover:bg-zinc-50 rounded-xl transition">
                <div className="w-16 h-12 bg-somdark rounded-lg flex items-center justify-center relative overflow-hidden">
                   <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=100&q=80')] bg-cover opacity-50"></div>
                   <PlaySquare size={16} className="text-white absolute z-10" />
                </div>
                <div>
                   <span className="font-extrabold text-sm block group-hover:text-somblue transition">Power Lifts</span>
                   <span className="text-xs text-zinc-400 font-medium leading-none block">Morning Routine</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
