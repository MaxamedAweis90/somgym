"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Mail, ChevronRight, ArrowLeft } from "lucide-react";
import { account } from "@/lib/appwrite";
import { useAuthStore } from "@/store/authStore";

export default function StaffLogin() {
  const router = useRouter();
  const checkSession = useAuthStore((state) => state.checkSession);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    
    try {
      await account.createEmailPasswordSession(email, password);
      await checkSession(); // Wait for Zustand to fetch the DB profile
      
      const currentRole = useAuthStore.getState().role;
      
      // Strict Portal Segregation
      if (currentRole === "MEMBER") {
         await account.deleteSession("current");
         useAuthStore.getState().logout(); // sync local state
         throw new Error("Access Denied: Members must use the Athlete Portal at /member/login.");
      }
      
      if (!currentRole) {
         await account.deleteSession("current");
         useAuthStore.getState().logout();
         throw new Error("Account exists, but no staff role is assigned in the database.");
      }

      router.push("/dashboard");
    } catch (error: any) {
      setErrorMsg(error.message || "Invalid credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050505] overflow-hidden relative font-[family-name:var(--font-geist-sans)] px-4 py-12 sm:px-6 lg:px-8">
      {/* Background Glow Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-400 to-transparent blur-3xl opacity-30" />
      </div>

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <main className="z-10 w-full max-w-md flex flex-col items-center">
        
        <Link 
          href="/"
          className="self-start text-zinc-500 hover:text-white transition uppercase text-xs font-bold tracking-widest flex items-center gap-2 mb-8 group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to System Portal
        </Link>

        <div className="w-full bg-zinc-900/40 backdrop-blur-xl border border-zinc-800 p-8 sm:p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
          {/* Top Edge Highlight */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-zinc-400 to-transparent opacity-50" />
          
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-zinc-900 border border-zinc-700 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
              <Lock size={28} className="text-zinc-300" strokeWidth={1.5} />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight">
              Staff Access
            </h1>
            <p className="text-zinc-500 text-sm mt-3 font-medium text-center">
              Enter your credentials to access the management dashboard.
            </p>
          </div>

          {errorMsg && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm font-bold text-center">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleLogin} className="flex flex-col gap-5">
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-zinc-300 transition-colors">
                <Mail size={20} strokeWidth={2} />
              </div>
              <input 
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="w-full bg-zinc-950/50 border border-zinc-800 text-white px-12 py-4 rounded-2xl focus:outline-none focus:border-zinc-500 focus:bg-zinc-900/80 transition-all font-medium placeholder:text-zinc-600"
              />
            </div>

            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-zinc-300 transition-colors">
                <Lock size={20} strokeWidth={2} />
              </div>
              <input 
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full bg-zinc-950/50 border border-zinc-800 text-white px-12 py-4 rounded-2xl focus:outline-none focus:border-zinc-500 focus:bg-zinc-900/80 transition-all font-medium placeholder:text-zinc-600"
              />
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="mt-6 group relative flex items-center justify-center gap-2 bg-zinc-100 hover:bg-white text-zinc-900 font-bold uppercase tracking-widest px-8 py-4 rounded-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_-5px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_-5px_rgba(255,255,255,0.5)]"
            >
              {loading ? (
                <span className="animate-pulse">Authenticating...</span>
              ) : (
                <>
                  Enter System
                  <ChevronRight size={18} strokeWidth={3} className="text-zinc-500 group-hover:text-zinc-900 group-hover:translate-x-1 transition-all" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 flex items-center justify-center gap-2 text-zinc-600 text-xs font-semibold">
            <Lock size={12} /> Secure Appwrite Connection
          </div>
        </div>
      </main>
    </div>
  );
}
