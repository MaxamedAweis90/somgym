"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import Image from "next/image";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/store/authStore";
import { databases, subscribeToCollection, account } from "@/lib/appwrite";
import { Query, ID } from "appwrite";
import { QRCodeCanvas } from "qrcode.react";
import { 
  Home, 
  PlaySquare, 
  CalendarDays, 
  ListTodo, 
  User, 
  Settings, 
  Shield, // Added Shield
  MessageCircleQuestion, 
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Activity,
  CreditCard,
  Target,
  LogOut
} from "lucide-react";

export default function Dashboard() {
  return (
    <Suspense fallback={
      <div className="flex h-screen w-full bg-[#050505] items-center justify-center">
        <div className="w-10 h-10 border-4 border-zinc-800 border-t-zinc-300 rounded-full animate-spin" />
      </div>
    }>
      <DashboardContent />
    </Suspense>
  );
}

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  
  const user = useAuthStore((state) => state.user);
  const role = useAuthStore((state) => state.role);
  const loading = useAuthStore((state) => state.loading);
  const logout = useAuthStore((state) => state.logout);
  
  const activeTab = searchParams.get("tab") || "Home";
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const updateParams = (newParams: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(newParams).forEach(([key, value]) => {
      params.set(key, value);
    });
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleTabChange = (tabId: string) => {
    updateParams({ tab: tabId });
  };

  // Route Guard
  useEffect(() => {
    if (!loading && !user) {
      router.push("/");
    }
  }, [user, loading, router]);

  // Loading State
  if (loading || !user) {
    return (
      <div className="flex h-screen w-full bg-[#050505] items-center justify-center font-[family-name:var(--font-geist-sans)]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-zinc-800 border-t-zinc-300 rounded-full animate-spin" />
          <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs">Verifying Identity...</p>
        </div>
      </div>
    );
  }

  // Define sidebar items per role

  // Define sidebar items per role
  const getSidebarItems = (currentRole: string | null) => {
    const baseItems = [
      { id: "Home", icon: Home, label: "Dashboard" },
      { id: "Calendar", icon: CalendarDays, label: "Schedule" },
    ];

    if (currentRole === "MAIN_ADMIN") {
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
      
      {/* Top right actions (Logout, etc) */}
      <div className="absolute top-4 right-4 flex gap-2 z-50">
        <button 
          onClick={logout}
          className="bg-white border text-red-500 border-zinc-200 text-sm font-bold px-4 py-2 rounded-lg shadow cursor-pointer outline-hidden hover:bg-red-50 flex items-center gap-2 transition"
        >
          <LogOut size={16} /> Sign Out
        </button>
      </div>

      {/* Sidebar */}
      <aside 
        className={`bg-somdark text-white flex flex-col transition-all duration-300 ease-in-out relative shrink-0
          ${isSidebarOpen ? "w-64" : "w-20"}
        `}
      >
        {/* Logo Area */}
        <div className="h-24 flex items-center justify-center relative border-b border-white/5 px-4">
          <div className="flex items-center gap-3">
            <Image
              src="/somgym.png"
              alt="SOMGYM"
              width={40}
              height={40}
              className="object-contain rounded-xl shrink-0"
              priority
            />
            {isSidebarOpen && (
              <span className="font-extrabold text-lg tracking-widest text-[#c6f14b] whitespace-nowrap">
                SOMGYM
              </span>
            )}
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
                  onClick={() => handleTabChange(item.id)}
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
                  {role === "MAIN_ADMIN" ? "The Pulse Command Center" : 
                   role === "DESK" ? "Operational Flow" : 
                   role === "TRAINER" ? "Client Architect" : "Good Morning, Welcome Back!"}
                </h1>
                <p className="text-somtext-muted mt-1 text-sm font-medium">
                  {role === "MAIN_ADMIN" ? "Real-time revenue and gym occupancy." : 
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
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-zinc-800 border-2 border-zinc-200 shadow-sm shrink-0 flex items-center justify-center text-white font-bold text-lg">
                    {user?.name ? user.name.charAt(0).toUpperCase() : <User size={20} />}
                  </div>
                  <div className="hidden lg:block">
                    <p className="font-extrabold text-sm whitespace-nowrap">{user?.name || user?.phone || user?.email || "Athlete"}</p>
                    <p className="text-xs text-zinc-500 font-medium">{role || "MEMBER"} Access</p>
                  </div>
                </div>
              </div>
            </header>

            {/* Sub-Views Logic */}
            {activeTab === "Home" && <HomeDashboard role={role} />}
            {activeTab === "Analytics" && <PulseDashboard />}
            {activeTab === "Operations" && <DeskDashboard updateParams={updateParams} searchParams={searchParams} />}
            {activeTab === "Clients" && <TrainerDashboard />}
            {activeTab === "Settings" && <SettingsView />}

          </div>
        </main>
    </div>
  );
}

// --- Specific Role Sub-Components Below ---

function HomeDashboard({ role }: { role: string | null }) {
  if (role === "MEMBER") return <MemberDashboard />;
  
  const canManageStaff = role === "MAIN_ADMIN" || role === "ADMIN";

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
      
      {canManageStaff ? (
        <StaffManager role={role} />
      ) : (
        <div className="mt-8 flex items-center justify-center h-64 border-2 border-dashed border-zinc-200 rounded-3xl text-zinc-400 font-bold tracking-widest uppercase">
          Use Sidebar to Navigate to Role-Specific Tools.
        </div>
      )}
    </div>
  );
}

function StaffManager({ role }: { role: string | null }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    targetRole: "DESK"
  });

  const availableRoles = role === "MAIN_ADMIN" 
    ? ["ADMIN", "DESK", "TRAINER"]
    : ["DESK", "TRAINER"];

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(null);
    setError(null);

    try {
      // Create user via server action or client ID creation if permitted.
      // Usually, creating users requires Server SDK. 
      // We will create a Next.js Server Action in the next step to handle this safely.
      const res = await fetch("/api/admin/create-staff", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, requesterRole: role })
      });

      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || "Failed to create staff member");

      setSuccess(`Successfully created ${formData.targetRole} account for ${formData.name}`);
      setFormData({ name: "", email: "", phone: "", password: "", targetRole: "DESK" });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border border-zinc-100 p-6 sm:p-8 rounded-[1.5rem] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] mt-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-8 gap-4">
         <div>
            <h2 className="text-xl font-extrabold text-somtext-dark flex items-center gap-2">
               <Shield size={20} className="text-somaccent" /> Team Management
            </h2>
            <p className="text-sm text-zinc-500 font-medium mt-1">
               Provision new {availableRoles.join(", ")} accounts.
            </p>
         </div>
      </div>

      <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Full Name</label>
          <input 
            type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
            className="w-full bg-zinc-50 border border-zinc-200 text-somtext-dark rounded-xl px-4 py-3 focus:outline-none focus:border-somaccent focus:ring-1 focus:ring-somaccent transition"
            placeholder="Sarah Jenkins"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Email Address</label>
          <input 
            type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
            className="w-full bg-zinc-50 border border-zinc-200 text-somtext-dark rounded-xl px-4 py-3 focus:outline-none focus:border-somaccent focus:ring-1 focus:ring-somaccent transition"
            placeholder="sarah@somgym.com"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Phone Number</label>
          <input 
            type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
            className="w-full bg-zinc-50 border border-zinc-200 text-somtext-dark rounded-xl px-4 py-3 focus:outline-none focus:border-somaccent focus:ring-1 focus:ring-somaccent transition"
            placeholder="+1234567890"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Assign Role</label>
          <select 
            value={formData.targetRole} onChange={e => setFormData({...formData, targetRole: e.target.value})}
            className="w-full bg-zinc-50 border border-zinc-200 text-somtext-dark rounded-xl px-4 py-3 focus:outline-none focus:border-somaccent focus:ring-1 focus:ring-somaccent transition appearance-none"
          >
            {availableRoles.map(r => (
               <option key={r} value={r}>{r} Access</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2 md:col-span-2">
          <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Initial Password</label>
          <input 
            type="password" required minLength={8} value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})}
            className="w-full bg-zinc-50 border border-zinc-200 text-somtext-dark rounded-xl px-4 py-3 focus:outline-none focus:border-somaccent focus:ring-1 focus:ring-somaccent transition"
            placeholder="Min 8 characters"
          />
        </div>

        {error && <div className="md:col-span-2 text-sm text-red-500 font-bold bg-red-50 p-4 rounded-xl border border-red-100">{error}</div>}
        {success && <div className="md:col-span-2 text-sm text-green-600 font-bold bg-green-50 p-4 rounded-xl border border-green-200">{success}</div>}

        <div className="md:col-span-2 flex justify-end mt-4">
           <button 
             type="submit" 
             disabled={loading}
             className="bg-somdark text-white font-extrabold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
           >
             {loading ? <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span> : "Create Staff Account"}
           </button>
        </div>
      </form>
    </div>
  );
}

function SettingsView() {
  const user = useAuthStore((state) => state.user);
  const checkSession = useAuthStore((state) => state.checkSession);
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(null);
    try {
      // 1. Update account name
      await account.updateName(name);
      
      // 2. Update user profile in database
      const userRes = await databases.listDocuments(
        'somgym_db', 
        'users',
        [Query.equal('userId', user?.$id || "")]
      );
      
      if (userRes.documents.length > 0) {
        await databases.updateDocument(
          'somgym_db', 
          'users', 
          userRes.documents[0].$id, 
          { name, phone }
        );
      }

      await checkSession();
      setSuccess("Profile updated successfully!");
    } catch (e: any) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-10">
      <h2 className="text-2xl font-black text-somtext-dark mb-8">Personal Settings</h2>
      <form onSubmit={handleUpdate} className="bg-white p-8 rounded-[2rem] border border-zinc-100 shadow-xl space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Full Name</label>
          <input 
            type="text" value={name} onChange={e => setName(e.target.value)}
            className="w-full bg-zinc-50 border border-zinc-200 text-somtext-dark rounded-xl px-4 py-3 focus:outline-none focus:border-somaccent transition"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Personal Phone</label>
          <input 
            type="tel" value={phone} onChange={e => setPhone(e.target.value)}
            className="w-full bg-zinc-50 border border-zinc-200 text-somtext-dark rounded-xl px-4 py-3 focus:outline-none focus:border-somaccent transition"
          />
        </div>
        {success && <div className="p-4 bg-green-50 text-green-600 font-bold rounded-xl border border-green-100">{success}</div>}
        <button 
          disabled={loading}
          className="w-full bg-somdark text-white font-extrabold py-4 rounded-xl hover:bg-black transition-all shadow-lg active:scale-95"
        >
          {loading ? "Saving..." : "Update Changes"}
        </button>
      </form>
    </div>
  );
}

function DeskDashboard({ updateParams, searchParams }: { updateParams: (p: Record<string, string>) => void, searchParams: URLSearchParams }) {
  const view = (searchParams.get("view") as 'FEED' | 'QR' | 'PENDING') || 'FEED';
  const setView = (v: string) => updateParams({ view: v });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [pendingMembers, setPendingMembers] = useState<any[]>([]);
  const [visits, setVisits] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isCheckingIn, setIsCheckingIn] = useState<string | null>(null);

  // Payment capture state
  const [activatingMember, setActivatingMember] = useState<any | null>(null);
  const [paymentForm, setPaymentForm] = useState({ amount: '', method: 'CASH', membershipType: 'MONTHLY', months: '1' });

  // Fetch initial data and subscribe
  useEffect(() => {
    fetchVisits();
    fetchPending();
    
    const unsubVisits = subscribeToCollection('somgym_db', 'visits', () => fetchVisits());
    const unsubMembers = subscribeToCollection('somgym_db', 'members', () => fetchPending());

    return () => {
      unsubVisits();
      unsubMembers();
    };
  }, []);

  const fetchPending = async () => {
    try {
      const res = await databases.listDocuments(
        'somgym_db', 
        'members',
        [Query.equal('membershipStatus', 'PENDING')]
      );
      
      const enhanced = await Promise.all(res.documents.map(async (m: any) => {
        try {
          const u = await databases.getDocument('somgym_db', 'users', m.userId);
          return { ...m, user: u };
        } catch {
          return { ...m, user: { name: "Unknown" } };
        }
      }));
      setPendingMembers(enhanced);
    } catch (e) {
      console.error(e);
    }
  };

  const handleVerifyPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activatingMember) return;
    try {
      setLoading(true);
      const now = new Date();
      const months = parseInt(paymentForm.months) || 1;
      const endDate = new Date(now);
      endDate.setMonth(endDate.getMonth() + months);

      // 1. Record payment
      await databases.createDocument('somgym_db', 'payments', ID.unique(), {
        memberId: activatingMember.$id,
        amount: parseFloat(paymentForm.amount),
        method: paymentForm.method,
        paidAt: now.toISOString(),
        note: `${paymentForm.membershipType} — ${months} month(s)`,
      });

      // 2. Activate member with dates
      await databases.updateDocument('somgym_db', 'members', activatingMember.$id, {
        membershipStatus: 'ACTIVE',
        membershipType: paymentForm.membershipType,
        startDate: now.toISOString(),
        endDate: endDate.toISOString(),
      });

      // 3. WhatsApp welcome
      const text = encodeURIComponent(
        `Welcome to SOMGYM, ${activatingMember.user.name}! 🏋️\n\nYour account is now *ACTIVE*.\nMembership: ${paymentForm.membershipType}\nExpires: ${endDate.toLocaleDateString('en', { day:'numeric', month:'short', year:'numeric' })}\n\nLogin at: ${window.location.origin}/member/login\nPhone: ${activatingMember.user.phone}\nPassword: somgym123 (change after first login)`
      );
      window.open(`https://wa.me/${activatingMember.user.phone.replace(/\D/g, '')}?text=${text}`, '_blank');

      setSuccess(`${activatingMember.user.name} activated. Membership valid until ${endDate.toLocaleDateString()}.`);
      setActivatingMember(null);
      setPaymentForm({ amount: '', method: 'CASH', membershipType: 'MONTHLY', months: '1' });
      fetchPending();
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchVisits = async () => {
    try {
      const res = await databases.listDocuments(
        'somgym_db', 
        'visits',
        [Query.orderDesc('timestamp'), Query.limit(10)]
      );

      const enhancedVisits = await Promise.all(res.documents.map(async (visit: any) => {
        try {
          const userDoc = await databases.getDocument('somgym_db', 'users', visit.memberId);
          return { ...visit, user: userDoc };
        } catch (e) {
          return { ...visit, user: { name: "Unknown Member" } };
        }
      }));

      setVisits(enhancedVisits);
    } catch (e) {
      console.error("Failed to fetch visits:", e);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    setSearchResults([]);
    
    try {
      const res = await databases.listDocuments(
        'somgym_db', 
        'users',
        [
          Query.or([
            Query.contains('name', searchQuery),
            Query.contains('phone', searchQuery)
          ]),
          Query.equal('role', 'MEMBER')
        ]
      );
      setSearchResults(res.documents);
      if (res.documents.length === 0) {
        setError("No matching members found.");
      }
    } catch (e: any) {
      setError("Search failed: " + e.message);
    } finally {
      setIsSearching(false);
    }
  };

  const handleManualCheckIn = async (memberId: string) => {
    setIsCheckingIn(memberId);
    setError(null);
    setSuccess(null);
    
    try {
      await databases.createDocument(
        'somgym_db', 
        'visits', 
        ID.unique(),
        {
          memberId: memberId,
          timestamp: new Date().toISOString(),
          status: 'CHECK_IN'
        }
      );
      setSuccess("Check-in successful!");
      setSearchResults([]); // clear search after check-in
      setSearchQuery("");
    } catch (e: any) {
      setError("Check-in failed: " + e.message);
    } finally {
      setIsCheckingIn(null);
    }
  };

  const registrationUrl = typeof window !== 'undefined' ? `${window.location.origin}/register` : '';

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center mb-8">
        <div className="flex bg-zinc-100 p-1 rounded-2xl">
          <button 
            onClick={() => setView('FEED')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${view === 'FEED' ? 'bg-white shadow-sm text-somdark' : 'text-zinc-500 hover:text-somdark'}`}
          >
            Live Activity
          </button>
          <button 
            onClick={() => setView('PENDING')}
            className={`relative px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${view === 'PENDING' ? 'bg-white shadow-sm text-somdark' : 'text-zinc-500 hover:text-somdark'}`}
          >
            Verify Payments
            {pendingMembers.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full border-2 border-white animate-bounce">
                {pendingMembers.length}
              </span>
            )}
          </button>
          <button 
            onClick={() => setView('QR')}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${view === 'QR' ? 'bg-white shadow-sm text-somdark' : 'text-zinc-500 hover:text-somdark'}`}
          >
            Registration QR
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {/* Dynamic Left Content Panel */}
        <div className="lg:col-span-2">
          {view === 'FEED' && (
            <div className="bg-white p-6 sm:p-8 rounded-[2rem] border border-zinc-100 shadow-[0_4px_30px_-4px_rgba(0,0,0,0.05)]">
              <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-6">Live Activity Feed</h2>
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                {visits.length === 0 ? (
                  <div className="py-20 text-center text-zinc-300 font-bold uppercase tracking-widest">No recent traffic</div>
                ) : (
                  visits.map((visit) => (
                    <div key={visit.$id} className="p-5 rounded-2xl bg-zinc-50 border border-zinc-100 flex justify-between items-center group hover:bg-zinc-100/50 transition duration-300">
                      <div className="flex gap-5 items-center">
                        <div className="w-12 h-12 rounded-full bg-somaccent/20 text-somdark flex justify-center items-center font-black text-lg border border-somaccent/30 shadow-sm">
                          {visit.user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-extrabold text-somtext-dark text-lg">{visit.user.name}</p>
                          <p className="text-xs text-zinc-400 font-bold uppercase tracking-tighter">
                            {visit.status} • {new Date(visit.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                      <span className={`text-[10px] font-black tracking-widest ${visit.status === 'CHECK_IN' ? 'text-emerald-600 bg-emerald-50 border-emerald-100' : 'text-blue-600 bg-blue-50 border-blue-100'} px-3 py-1.5 rounded-lg border`}>
                        {visit.status === 'CHECK_IN' ? 'AUTHENTICATED' : 'CHECK-OUT'}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {view === 'PENDING' && (
            <div className="bg-white border border-zinc-200 animate-in fade-in">
              <div className="p-6 border-b border-zinc-100">
                <h2 className="text-xs font-black uppercase tracking-widest text-zinc-400">Unverified Registrations</h2>
              </div>
              {error && <div className="mx-6 mt-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-bold">{error}</div>}
              {success && <div className="mx-6 mt-4 p-3 bg-green-50 border border-green-200 text-green-700 text-xs font-bold">{success}</div>}
              <div className="divide-y divide-zinc-100">
                {pendingMembers.length === 0 ? (
                  <div className="py-20 text-center text-zinc-300 font-black uppercase tracking-widest text-xs">All caught up!</div>
                ) : (
                  pendingMembers.map((member) => (
                    <div key={member.$id}>
                      <div className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                          <p className="font-black text-lg text-zinc-900">{member.user.name}</p>
                          <p className="text-sm font-bold text-zinc-400 mt-0.5">{member.user.phone}</p>
                          <p className="text-xs font-medium text-zinc-300 mt-1 uppercase tracking-wider">
                            Registered {new Date(member.$createdAt).toLocaleDateString('en', { day:'numeric', month:'short', year:'numeric' })}
                          </p>
                        </div>
                        <button
                          onClick={() => setActivatingMember(activatingMember?.$id === member.$id ? null : member)}
                          className={`text-xs font-black uppercase tracking-widest px-5 py-2.5 transition ${
                            activatingMember?.$id === member.$id
                              ? 'bg-zinc-200 text-zinc-600'
                              : 'bg-zinc-900 text-white hover:bg-zinc-700'
                          }`}
                        >
                          {activatingMember?.$id === member.$id ? 'Cancel' : 'Collect Payment →'}
                        </button>
                      </div>

                      {/* Inline Payment Form */}
                      {activatingMember?.$id === member.$id && (
                        <form onSubmit={handleVerifyPayment} className="mx-6 mb-6 p-5 bg-zinc-50 border border-zinc-200">
                          <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-4">Payment Details for {member.user.name}</p>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            <div className="flex flex-col gap-1">
                              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Amount *</label>
                              <input
                                type="number" step="0.01" required
                                placeholder="0.00"
                                value={paymentForm.amount}
                                onChange={e => setPaymentForm({...paymentForm, amount: e.target.value})}
                                className="bg-white border border-zinc-300 text-zinc-900 px-3 py-2 text-sm font-bold focus:outline-none focus:border-zinc-600 transition"
                              />
                            </div>
                            <div className="flex flex-col gap-1">
                              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Method</label>
                              <select
                                value={paymentForm.method}
                                onChange={e => setPaymentForm({...paymentForm, method: e.target.value})}
                                className="bg-white border border-zinc-300 text-zinc-900 px-3 py-2 text-sm font-bold focus:outline-none focus:border-zinc-600 transition appearance-none"
                              >
                                {['CASH','CARD','TRANSFER'].map(m => <option key={m}>{m}</option>)}
                              </select>
                            </div>
                            <div className="flex flex-col gap-1">
                              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Plan</label>
                              <select
                                value={paymentForm.membershipType}
                                onChange={e => setPaymentForm({...paymentForm, membershipType: e.target.value})}
                                className="bg-white border border-zinc-300 text-zinc-900 px-3 py-2 text-sm font-bold focus:outline-none focus:border-zinc-600 transition appearance-none"
                              >
                                {['MONTHLY','QUARTERLY','ANNUAL'].map(t => <option key={t}>{t}</option>)}
                              </select>
                            </div>
                            <div className="flex flex-col gap-1">
                              <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Months</label>
                              <input
                                type="number" min="1" max="12"
                                value={paymentForm.months}
                                onChange={e => setPaymentForm({...paymentForm, months: e.target.value})}
                                className="bg-white border border-zinc-300 text-zinc-900 px-3 py-2 text-sm font-bold focus:outline-none focus:border-zinc-600 transition"
                              />
                            </div>
                          </div>
                          <button
                            type="submit" disabled={loading}
                            className="mt-4 bg-zinc-900 text-white text-xs font-black uppercase tracking-widest px-6 py-3 hover:bg-black transition disabled:opacity-50"
                          >
                            {loading ? 'Processing...' : 'Activate & Send WhatsApp'}
                          </button>
                        </form>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {view === 'QR' && (
            <div className="bg-white p-10 rounded-[2rem] border border-zinc-100 shadow-[0_4px_30px_-4px_rgba(0,0,0,0.05)] animate-in zoom-in-95 flex flex-col items-center text-center">
              <div className="bg-zinc-50 p-8 rounded-3xl border-2 border-dashed border-zinc-200 mb-8">
                 <QRCodeCanvas value={registrationUrl} size={250} level="H" includeMargin />
              </div>
              <h2 className="text-2xl font-black text-somdark mb-2">Member Registration QR</h2>
              <p className="text-zinc-500 font-medium mb-8 max-w-sm">Have new athletes scan this to register their profile instantly from their own device.</p>
              
              <div className="flex gap-4">
                <button 
                  onClick={() => window.print()} 
                  className="bg-somdark text-white font-bold px-8 py-3 rounded-xl hover:bg-black transition flex items-center gap-2"
                >
                  Download PDF
                </button>
                <Link href="/register" target="_blank" className="bg-zinc-100 text-zinc-600 font-bold px-8 py-3 rounded-xl hover:bg-zinc-200 transition">
                  Preview Flow
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <div className="flex flex-col gap-8">
          <div className="bg-white p-6 rounded-3xl border border-zinc-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]">
            <h2 className="text-lg font-bold text-somtext-dark uppercase tracking-widest mb-6 border-b border-zinc-50 pb-4">Member Lookup</h2>
            
            <form onSubmit={handleSearch} className="flex gap-2 mb-6">
              <input 
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-zinc-50 border border-zinc-200 text-somtext-dark rounded-xl px-4 py-3 focus:outline-none focus:border-somaccent transition text-sm"
              />
              <button 
                type="submit"
                disabled={isSearching}
                className="bg-somdark text-white p-3 rounded-xl hover:bg-black transition disabled:opacity-50"
              >
                {isSearching ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <Target size={20} />}
              </button>
            </form>

            <div className="space-y-3">
              {searchResults.map((member) => (
                <div key={member.$id} className="p-4 rounded-xl border border-zinc-100 bg-zinc-50/50 flex justify-between items-center group">
                   <div>
                      <p className="font-black text-somtext-dark">{member.name}</p>
                      <p className="text-[10px] font-bold text-zinc-400 tracking-tighter">{member.phone}</p>
                   </div>
                   <button 
                     onClick={() => handleManualCheckIn(member.userId)}
                     disabled={isCheckingIn === member.userId}
                     className="bg-somaccent/80 text-somdark text-[10px] font-black px-3 py-2 rounded-lg hover:bg-somaccent transition active:scale-95 disabled:opacity-50"
                   >
                     {isCheckingIn === member.userId ? "..." : "CHECK-IN"}
                   </button>
                </div>
              ))}
              {searchResults.length === 0 && searchQuery && !isSearching && !error && (
                <div className="text-center py-4 text-xs font-bold text-zinc-300">NO ATHLETES FOUND</div>
              )}
            </div>
          </div>

          <div className="bg-somdark text-white p-8 rounded-[2rem] shadow-xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-somaccent/10 rounded-full blur-[60px]" />
             <h2 className="text-lg font-black text-somaccent mb-2 uppercase italic">Center Notice</h2>
             <p className="text-xs font-medium text-zinc-400 mb-6 leading-relaxed">Ensure all unverified payments are collected before granting access to the gym floor.</p>
             <button className="text-xs font-black border border-white/10 hover:bg-white hover:text-somdark px-4 py-2 rounded-lg transition-all duration-300">View Policy</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PulseDashboard() {
  const [occupancy, setOccupancy] = useState(0);
  const [staffActivities, setStaffActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPulseData();
    const unsubscribe = subscribeToCollection('somgym_db', 'visits', () => fetchPulseData());
    return () => unsubscribe();
  }, []);

  const fetchPulseData = async () => {
    try {
      setLoading(true);
      const twoHoursAgo = new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString();
      const liveRes = await databases.listDocuments(
        'somgym_db', 
        'visits',
        [Query.greaterThan('timestamp', twoHoursAgo), Query.equal('status', 'CHECK_IN')]
      );
      setOccupancy(liveRes.total);

      const activityRes = await databases.listDocuments(
        'somgym_db', 
        'visits',
        [Query.orderDesc('timestamp'), Query.limit(5)]
      );

      const enhancedActivities = await Promise.all(activityRes.documents.map(async (v: any) => {
        try {
          const u = await databases.getDocument('somgym_db', 'users', v.memberId);
          return { ...v, userName: u.name };
        } catch {
          return { ...v, userName: "Member" };
        }
      }));
      setStaffActivities(enhancedActivities);

    } catch (e) {
      console.error("Pulse fetch error:", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white border border-zinc-100 rounded-3xl shadow-[0_8px_30px_-4px_rgba(0,0,0,0.05)] md:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-somtext-dark">Live Gym Occupancy</h2>
            <span className="bg-red-50 text-red-500 px-3 py-1 rounded-full text-xs font-extrabold animate-pulse uppercase tracking-wider">Live</span>
          </div>
          <div className="h-64 w-full bg-gradient-to-br from-somaccent/20 to-zinc-50 rounded-2xl flex flex-col items-center justify-center border border-zinc-100 relative overflow-hidden">
            <svg className="absolute w-full h-full opacity-60" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0,50 Q25,20 50,50 T100,50 V100 H0 Z" fill="#c6f14b" />
            </svg>
            <div className="z-10 text-center">
              <span className="text-6xl font-black text-somtext-dark block mb-2">{occupancy}</span>
              <span className="text-sm font-bold text-somdark uppercase tracking-widest opacity-60">Athletes In-Club</span>
            </div>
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
          <div className="bg-white border border-zinc-100 p-6 rounded-[1.5rem] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] h-full">
            <h2 className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-4">Activity Timeline</h2>
             <ul className="space-y-4">
              {staffActivities.map((act) => (
                <li key={act.$id} className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${act.status === 'CHECK_IN' ? 'bg-somaccent' : 'bg-somblue'}`}></div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-somtext-dark">{act.userName}</span>
                    <span className="text-[10px] font-medium text-zinc-400 capitalize">{act.status.toLowerCase()} • {new Date(act.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                  </div>
                </li>
              ))}
              {staffActivities.length === 0 && (
                <li className="text-xs font-bold text-zinc-300 uppercase italic">Waiting for pulse...</li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrainerDashboard() {
  const user = useAuthStore((state) => state.user);
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedMember, setExpandedMember] = useState<string | null>(null);
  const [memberSchedules, setMemberSchedules] = useState<Record<string, any[]>>({});
  const [addingFor, setAddingFor] = useState<string | null>(null);
  const [scheduleForm, setScheduleForm] = useState({
    dayOfWeek: 'MON', startTime: '09:00', exerciseName: '', sets: '', reps: '', durationMin: '', note: ''
  });
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  const DAYS = ['MON','TUE','WED','THU','FRI','SAT','SUN'];

  useEffect(() => {
    if (user?.$id) fetchAssignedMembers();
  }, [user?.$id]);

  const fetchAssignedMembers = async () => {
    try {
      setLoading(true);
      if (!user?.$id) return;
      const res = await databases.listDocuments('somgym_db', 'members', [Query.equal('trainerId', user.$id)]);
      const enhanced = await Promise.all(res.documents.map(async (member: any) => {
        try {
          const userDoc = await databases.getDocument('somgym_db', 'users', member.userId);
          return { ...member, user: userDoc };
        } catch {
          return { ...member, user: { name: 'Unknown Member' } };
        }
      }));
      setMembers(enhanced);
    } catch (e) {
      console.error('Failed to fetch assigned members:', e);
    } finally {
      setLoading(false);
    }
  };

  const fetchScheduleFor = async (memberId: string) => {
    try {
      const res = await databases.listDocuments('somgym_db', 'schedules', [
        Query.equal('memberId', memberId),
        Query.orderAsc('dayOfWeek'),
      ]);
      setMemberSchedules(prev => ({ ...prev, [memberId]: res.documents }));
    } catch (e) {
      console.error('Failed to fetch schedule:', e);
    }
  };

  const toggleExpand = (memberId: string) => {
    if (expandedMember === memberId) {
      setExpandedMember(null);
    } else {
      setExpandedMember(memberId);
      if (!memberSchedules[memberId]) fetchScheduleFor(memberId);
    }
  };

  const handleAddExercise = async (e: React.FormEvent, memberId: string) => {
    e.preventDefault();
    if (!scheduleForm.exerciseName) return;
    setSaving(true);
    try {
      await databases.createDocument('somgym_db', 'schedules', ID.unique(), {
        memberId,
        trainerId: user!.$id,
        dayOfWeek: scheduleForm.dayOfWeek,
        startTime: scheduleForm.startTime,
        exerciseName: scheduleForm.exerciseName,
        sets: scheduleForm.sets ? parseInt(scheduleForm.sets) : null,
        reps: scheduleForm.reps ? parseInt(scheduleForm.reps) : null,
        durationMin: scheduleForm.durationMin ? parseInt(scheduleForm.durationMin) : null,
        note: scheduleForm.note || null,
      });
      setScheduleForm({ dayOfWeek: 'MON', startTime: '09:00', exerciseName: '', sets: '', reps: '', durationMin: '', note: '' });
      setAddingFor(null);
      setSuccess('Exercise added.');
      fetchScheduleFor(memberId);
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const getGoalLabel = (goal: string) => {
    if (goal === 'MUSCLE_GAIN') return { label: 'Muscle Gain', cls: 'text-red-500' };
    if (goal === 'WEIGHT_LOSS') return { label: 'Weight Loss', cls: 'text-blue-500' };
    return { label: 'Maintenance', cls: 'text-green-500' };
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">Trainer Panel</p>
          <h2 className="text-2xl font-black text-zinc-900">Assigned Clients</h2>
        </div>
        {success && <div className="text-xs font-black text-green-700 bg-green-50 border border-green-200 px-4 py-2">{success}</div>}
      </div>

      {loading ? (
        <div className="h-48 flex items-center justify-center border-2 border-dashed border-zinc-100">
          <div className="w-6 h-6 border-2 border-zinc-300 border-t-zinc-800 rounded-full animate-spin" />
        </div>
      ) : members.length === 0 ? (
        <div className="h-48 flex items-center justify-center border-2 border-dashed border-zinc-100">
          <p className="text-zinc-400 font-black text-xs uppercase tracking-widest">No clients assigned yet</p>
        </div>
      ) : (
        <div className="border border-zinc-200 divide-y divide-zinc-100">
          {members.map((member) => {
            const { label, cls } = getGoalLabel(member.goal);
            const isExpanded = expandedMember === member.$id;
            const schedule = memberSchedules[member.$id] || [];
            const scheduleByDay = DAYS.reduce((acc, d) => {
              acc[d] = schedule.filter((s: any) => s.dayOfWeek === d);
              return acc;
            }, {} as Record<string, any[]>);

            return (
              <div key={member.$id}>
                {/* Member Row */}
                <div
                  className="flex items-center justify-between p-5 cursor-pointer hover:bg-zinc-50 transition"
                  onClick={() => toggleExpand(member.$id)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-zinc-900 text-white flex items-center justify-center font-black text-sm shrink-0">
                      {member.user.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-black text-zinc-900">{member.user.name}</p>
                      <p className={`text-xs font-bold ${cls}`}>{label}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 ${member.membershipStatus === 'ACTIVE' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-600'}`}>
                      {member.membershipStatus}
                    </span>
                    <span className="text-zinc-400 text-lg font-black">{isExpanded ? '−' : '+'}</span>
                  </div>
                </div>

                {/* Expanded Schedule View */}
                {isExpanded && (
                  <div className="bg-zinc-50 border-t border-zinc-100 p-5">
                    {/* Week Grid */}
                    <div className="grid grid-cols-7 gap-1 mb-4">
                      {DAYS.map(day => (
                        <div key={day} className="text-center">
                          <p className="text-[10px] font-black text-zinc-400 uppercase mb-1">{day}</p>
                          <div className={`text-center py-2 text-xs font-black ${scheduleByDay[day].length > 0 ? 'bg-zinc-900 text-white' : 'bg-white border border-zinc-200 text-zinc-300'}`}>
                            {scheduleByDay[day].length > 0 ? scheduleByDay[day].length : '—'}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Exercise List */}
                    {schedule.length > 0 && (
                      <div className="space-y-1 mb-4">
                        {schedule.map((ex: any) => (
                          <div key={ex.$id} className="flex items-center gap-3 bg-white border border-zinc-100 px-4 py-3 text-sm">
                            <span className="text-[10px] font-black text-white bg-zinc-900 px-2 py-0.5">{ex.dayOfWeek}</span>
                            <span className="font-black text-zinc-900 flex-1">{ex.exerciseName}</span>
                            {ex.sets && <span className="text-xs font-bold text-zinc-400">{ex.sets}×{ex.reps}</span>}
                            {ex.durationMin && <span className="text-xs font-bold text-zinc-400">{ex.durationMin}min</span>}
                            <span className="text-[10px] text-zinc-300 font-bold tabular-nums">{ex.startTime}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Add Exercise Form */}
                    {addingFor === member.$id ? (
                      <form onSubmit={(e) => handleAddExercise(e, member.$id)} className="bg-white border border-zinc-200 p-4 space-y-3">
                        <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Add Exercise</p>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          <div className="flex flex-col gap-1">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Day</label>
                            <select value={scheduleForm.dayOfWeek} onChange={e => setScheduleForm({...scheduleForm, dayOfWeek: e.target.value})}
                              className="bg-zinc-50 border border-zinc-300 text-zinc-900 px-2 py-2 text-xs font-bold focus:outline-none appearance-none">
                              {DAYS.map(d => <option key={d}>{d}</option>)}
                            </select>
                          </div>
                          <div className="flex flex-col gap-1">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Time</label>
                            <input type="time" value={scheduleForm.startTime} onChange={e => setScheduleForm({...scheduleForm, startTime: e.target.value})}
                              className="bg-zinc-50 border border-zinc-300 text-zinc-900 px-2 py-2 text-xs font-bold focus:outline-none" />
                          </div>
                          <div className="flex flex-col gap-1 sm:col-span-2">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Exercise Name *</label>
                            <input type="text" required placeholder="e.g. Bench Press" value={scheduleForm.exerciseName} onChange={e => setScheduleForm({...scheduleForm, exerciseName: e.target.value})}
                              className="bg-zinc-50 border border-zinc-300 text-zinc-900 px-2 py-2 text-xs font-bold focus:outline-none placeholder:text-zinc-400" />
                          </div>
                          <div className="flex flex-col gap-1">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Sets</label>
                            <input type="number" min="1" placeholder="3" value={scheduleForm.sets} onChange={e => setScheduleForm({...scheduleForm, sets: e.target.value})}
                              className="bg-zinc-50 border border-zinc-300 text-zinc-900 px-2 py-2 text-xs font-bold focus:outline-none" />
                          </div>
                          <div className="flex flex-col gap-1">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Reps</label>
                            <input type="number" min="1" placeholder="10" value={scheduleForm.reps} onChange={e => setScheduleForm({...scheduleForm, reps: e.target.value})}
                              className="bg-zinc-50 border border-zinc-300 text-zinc-900 px-2 py-2 text-xs font-bold focus:outline-none" />
                          </div>
                          <div className="flex flex-col gap-1">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Min</label>
                            <input type="number" min="1" placeholder="30" value={scheduleForm.durationMin} onChange={e => setScheduleForm({...scheduleForm, durationMin: e.target.value})}
                              className="bg-zinc-50 border border-zinc-300 text-zinc-900 px-2 py-2 text-xs font-bold focus:outline-none" />
                          </div>
                          <div className="flex flex-col gap-1">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Note</label>
                            <input type="text" placeholder="Optional" value={scheduleForm.note} onChange={e => setScheduleForm({...scheduleForm, note: e.target.value})}
                              className="bg-zinc-50 border border-zinc-300 text-zinc-900 px-2 py-2 text-xs font-bold focus:outline-none" />
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button type="submit" disabled={saving}
                            className="bg-zinc-900 text-white text-xs font-black uppercase tracking-widest px-5 py-2.5 hover:bg-black transition disabled:opacity-50">
                            {saving ? 'Saving...' : 'Add Exercise'}
                          </button>
                          <button type="button" onClick={() => setAddingFor(null)}
                            className="text-xs font-black text-zinc-400 hover:text-zinc-700 transition px-3">
                            Cancel
                          </button>
                        </div>
                      </form>
                    ) : (
                      <button
                        onClick={() => setAddingFor(member.$id)}
                        className="text-xs font-black uppercase tracking-widest text-zinc-400 hover:text-zinc-900 border border-dashed border-zinc-300 hover:border-zinc-600 px-4 py-2 transition w-full"
                      >
                        + Add Exercise to Schedule
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function MemberDashboard() {
  const user = useAuthStore((state) => state.user);
  const [membership, setMembership] = useState<any>(null);
  const [todaySchedule, setTodaySchedule] = useState<any[]>([]);
  const [milestones, setMilestones] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showMilestoneForm, setShowMilestoneForm] = useState(false);
  const [milestoneForm, setMilestoneForm] = useState({ weightKg: '', bodyFatPct: '', note: '' });
  const [savingMilestone, setSavingMilestone] = useState(false);

  const TODAY_KEYS: Record<number, string> = { 1:'MON', 2:'TUE', 3:'WED', 4:'THU', 5:'FRI', 6:'SAT', 0:'SUN' };
  const todayKey = TODAY_KEYS[new Date().getDay()];

  useEffect(() => { if (user?.$id) fetchAllData(); }, [user?.$id]);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const memRes = await databases.listDocuments('somgym_db', 'members', [Query.equal('userId', user!.$id)]);
      if (memRes.documents.length > 0) setMembership(memRes.documents[0]);
      const schRes = await databases.listDocuments('somgym_db', 'schedules', [Query.equal('memberId', user!.$id), Query.equal('dayOfWeek', todayKey)]);
      setTodaySchedule(schRes.documents);
      const msRes = await databases.listDocuments('somgym_db', 'milestones', [Query.equal('memberId', user!.$id), Query.orderAsc('recordedAt'), Query.limit(12)]);
      setMilestones(msRes.documents);
    } catch (e) { console.error('Member fetch error', e); }
    finally { setLoading(false); }
  };

  const saveMilestone = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!milestoneForm.weightKg) return;
    setSavingMilestone(true);
    try {
      await databases.createDocument('somgym_db', 'milestones', ID.unique(), {
        memberId: user!.$id,
        weightKg: parseFloat(milestoneForm.weightKg),
        bodyFatPct: milestoneForm.bodyFatPct ? parseFloat(milestoneForm.bodyFatPct) : null,
        note: milestoneForm.note || null,
        recordedAt: new Date().toISOString(),
      });
      setMilestoneForm({ weightKg: '', bodyFatPct: '', note: '' });
      setShowMilestoneForm(false);
      fetchAllData();
    } catch (err) { console.error(err); }
    finally { setSavingMilestone(false); }
  };

  const isActive  = membership?.membershipStatus === 'ACTIVE';
  const isPending = membership?.membershipStatus === 'PENDING';
  const isExpired = membership?.membershipStatus === 'EXPIRED';
  const daysLeft  = membership?.endDate ? Math.max(0, Math.ceil((new Date(membership.endDate).getTime() - Date.now()) / 86400000)) : null;
  const chartData = milestones.map((m) => ({ date: new Date(m.recordedAt).toLocaleDateString('en', { month:'short', day:'numeric' }), weight: m.weightKg, fat: m.bodyFatPct }));
  const firstWeight = chartData[0]?.weight ?? null;
  const lastWeight  = chartData[chartData.length - 1]?.weight ?? null;
  const weightDelta = firstWeight && lastWeight ? +(lastWeight - firstWeight).toFixed(1) : null;

  if (loading) return <div className="min-h-[60vh] flex items-center justify-center"><div className="w-8 h-8 border-2 border-zinc-200 border-t-zinc-800 rounded-full animate-spin" /></div>;

  return (
    <div className="space-y-6">
      {isPending && <div className="flex items-center gap-4 bg-amber-50 border border-amber-200 text-amber-800 px-6 py-4 text-sm font-semibold"><span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />Your account is <strong>pending activation</strong>. Visit the front desk to pay.</div>}
      {isExpired && <div className="flex items-center gap-4 bg-red-50 border border-red-200 text-red-800 px-6 py-4 text-sm font-semibold"><span className="w-2 h-2 rounded-full bg-red-500 shrink-0" />Your membership has <strong>expired</strong>. Visit the front desk to renew.</div>}

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Membership Card */}
        <div className={`lg:col-span-2 relative overflow-hidden border p-8 flex flex-col justify-between min-h-[180px] ${isActive ? 'bg-zinc-950 border-zinc-800' : isPending ? 'bg-amber-950/30 border-amber-800/30' : 'bg-zinc-100 border-zinc-200'}`}>
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rotate-12 translate-x-12 -translate-y-12 pointer-events-none" />
          <div>
            <p className={`text-[10px] font-black uppercase tracking-[0.2em] mb-3 ${isActive ? 'text-zinc-400' : 'text-zinc-500'}`}>Membership</p>
            <h2 className={`text-3xl font-black tracking-tight ${isActive ? 'text-white' : 'text-zinc-800'}`}>{membership?.membershipType ?? 'STANDARD'}</h2>
            <p className={`text-sm font-medium mt-1 ${isActive ? 'text-zinc-400' : 'text-zinc-500'}`}>{membership?.goal?.replace('_', ' ') ?? 'General Fitness'}</p>
          </div>
          <div className="flex items-end justify-between mt-6">
            <div>
              {isActive && daysLeft !== null && <><span className="text-5xl font-black text-white tabular-nums">{daysLeft}</span><span className="text-zinc-400 text-sm font-bold ml-2">days left</span></>}
              {(isPending || isExpired) && <span className={`text-xs font-black uppercase tracking-widest px-3 py-1 ${isPending ? 'bg-amber-400/20 text-amber-300' : 'bg-red-400/20 text-red-400'}`}>{membership?.membershipStatus}</span>}
            </div>
            {isActive && <div className="text-right"><p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Expires</p><p className="text-zinc-300 font-bold text-sm">{membership?.endDate ? new Date(membership.endDate).toLocaleDateString('en', { day:'numeric', month:'short', year:'numeric' }) : '—'}</p></div>}
          </div>
        </div>

        {/* Today's Plan */}
        <div className="lg:col-span-3 bg-white border border-zinc-200 p-6 flex flex-col">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">Today's Plan</p>
              <h3 className="text-xl font-black text-zinc-900 mt-0.5">{new Date().toLocaleDateString('en', { weekday:'long', month:'long', day:'numeric' })}</h3>
            </div>
            <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 ${todaySchedule.length > 0 ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-400'}`}>{todaySchedule.length > 0 ? `${todaySchedule.length} Exercise${todaySchedule.length > 1 ? 's' : ''}` : 'Rest'}</span>
          </div>
          {todaySchedule.length === 0 ? (
            <div className="flex-1 flex items-center justify-center border-2 border-dashed border-zinc-100 min-h-[100px]"><p className="text-zinc-400 font-bold text-sm uppercase tracking-widest">No exercises scheduled — Recovery Day 🌟</p></div>
          ) : (
            <div className="space-y-2 flex-1">
              {todaySchedule.map((ex, i) => (
                <div key={ex.$id} className="flex items-center gap-4 p-4 border border-zinc-100 hover:bg-zinc-50 transition">
                  <span className="text-xs font-black text-zinc-300 w-6 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <div className="flex-1">
                    <p className="font-black text-zinc-900 text-sm">{ex.exerciseName}</p>
                    {(ex.sets || ex.reps || ex.durationMin) && <p className="text-xs font-bold text-zinc-400 mt-0.5">{ex.sets && `${ex.sets} sets`}{ex.reps && ` × ${ex.reps} reps`}{ex.durationMin && ` · ${ex.durationMin} min`}</p>}
                  </div>
                  <span className="text-[10px] font-black text-zinc-400 tabular-nums">{ex.startTime}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Weight Journey */}
      <div className="bg-white border border-zinc-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">Weight Journey</p>
            <h3 className="text-xl font-black text-zinc-900 mt-0.5">Body Composition Tracker</h3>
          </div>
          <div className="flex items-center gap-4">
            {weightDelta !== null && (
              <div className={`flex items-center gap-2 px-4 py-2 text-sm font-black ${weightDelta < 0 ? 'bg-green-50 text-green-700 border border-green-200' : weightDelta > 0 ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-zinc-50 text-zinc-600 border border-zinc-200'}`}>
                {weightDelta < 0 ? '▼' : weightDelta > 0 ? '▲' : '—'} {Math.abs(weightDelta)} kg since start
              </div>
            )}
            <button onClick={() => setShowMilestoneForm(!showMilestoneForm)} className="bg-zinc-900 text-white text-xs font-black uppercase tracking-widest px-5 py-2.5 hover:bg-zinc-700 transition">+ Record</button>
          </div>
        </div>

        {showMilestoneForm && (
          <form onSubmit={saveMilestone} className="mb-6 p-4 bg-zinc-50 border border-zinc-200 flex flex-wrap gap-3 items-end">
            <div className="flex flex-col gap-1"><label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Weight (kg) *</label><input type="number" step="0.1" required value={milestoneForm.weightKg} onChange={e => setMilestoneForm({...milestoneForm, weightKg: e.target.value})} className="w-28 bg-white border border-zinc-300 text-zinc-900 px-3 py-2 text-sm font-bold focus:outline-none focus:border-zinc-600 transition" /></div>
            <div className="flex flex-col gap-1"><label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Body Fat %</label><input type="number" step="0.1" value={milestoneForm.bodyFatPct} onChange={e => setMilestoneForm({...milestoneForm, bodyFatPct: e.target.value})} className="w-24 bg-white border border-zinc-300 text-zinc-900 px-3 py-2 text-sm font-bold focus:outline-none focus:border-zinc-600 transition" /></div>
            <div className="flex flex-col gap-1 flex-1"><label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Note</label><input type="text" placeholder="How are you feeling?" value={milestoneForm.note} onChange={e => setMilestoneForm({...milestoneForm, note: e.target.value})} className="w-full bg-white border border-zinc-300 text-zinc-900 px-3 py-2 text-sm font-bold focus:outline-none focus:border-zinc-600 transition" /></div>
            <button type="submit" disabled={savingMilestone} className="bg-zinc-900 text-white text-xs font-black uppercase tracking-widest px-5 py-2.5 hover:bg-zinc-700 transition disabled:opacity-50">{savingMilestone ? 'Saving...' : 'Save Entry'}</button>
            <button type="button" onClick={() => setShowMilestoneForm(false)} className="text-xs font-black text-zinc-400 hover:text-zinc-700 px-3 py-2.5 transition">Cancel</button>
          </form>
        )}

        {chartData.length === 0 ? (
          <div className="h-48 flex flex-col items-center justify-center border-2 border-dashed border-zinc-100"><p className="text-zinc-400 font-bold text-sm mb-2">No data yet</p><p className="text-zinc-300 text-xs font-medium">Click &quot;+ Record&quot; to log your first weigh-in</p></div>
        ) : (
          <MilestoneChart data={chartData} />
        )}

        {milestones.length > 0 && (
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-px bg-zinc-100">
            {[...milestones].reverse().slice(0, 4).map((m) => (
              <div key={m.$id} className="bg-white p-4">
                <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">{new Date(m.recordedAt).toLocaleDateString('en', { day:'numeric', month:'short' })}</p>
                <p className="text-2xl font-black text-zinc-900 tabular-nums mt-1">{m.weightKg}<span className="text-sm font-bold text-zinc-400"> kg</span></p>
                {m.bodyFatPct && <p className="text-xs font-bold text-zinc-400 mt-0.5">{m.bodyFatPct}% fat</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


// Recharts milestone chart — isolated to avoid SSR issues
function MilestoneChart({ data }: { data: Array<{ date: string; weight: number; fat?: number }> }) {
  const { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } = require('recharts');

  const minW = Math.floor(Math.min(...data.map(d => d.weight)) - 2);
  const maxW = Math.ceil(Math.max(...data.map(d => d.weight)) + 2);

  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
        <XAxis dataKey="date" tick={{ fontSize: 11, fontWeight: 700, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
        <YAxis domain={[minW, maxW]} tick={{ fontSize: 11, fontWeight: 700, fill: '#94a3b8' }} tickLine={false} axisLine={false} tickFormatter={(v: number) => `${v}`} />
        <Tooltip
          contentStyle={{ background: '#0a0a0a', border: 'none', borderRadius: 0, padding: '8px 12px' }}
          labelStyle={{ color: '#94a3b8', fontWeight: 700, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em' }}
          itemStyle={{ color: '#fff', fontWeight: 900, fontSize: 14 }}
          formatter={(v: number) => [`${v} kg`, 'Weight']}
        />
        <Line
          type="monotone" dataKey="weight"
          stroke="#111827" strokeWidth={2.5}
          dot={{ fill: '#111827', r: 4, strokeWidth: 0 }}
          activeDot={{ fill: '#111827', r: 6, strokeWidth: 0 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

