"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight, QrCode, Shield, Users, LogOut } from "lucide-react";
import { useAuthStore } from "@/store/authStore";

export default function AccessSystem() {
  const user = useAuthStore((state) => state.user);
  const loading = useAuthStore((state) => state.loading);
  const logout = useAuthStore((state) => state.logout);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#050505] overflow-hidden relative font-[family-name:var(--font-geist-sans)] px-4 py-12 sm:px-6 lg:px-8">
      
      {/* Background Glow Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-400 to-transparent blur-3xl opacity-30" />
      </div>

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* Main Container */}
      <main className="z-10 w-full max-w-4xl flex flex-col items-center">
        
        {/* Header Section */}
        <div className="text-center flex flex-col items-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/50 border border-zinc-800 text-zinc-400 text-xs font-semibold uppercase tracking-[0.2em] mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-zinc-400 animate-pulse" />
            System Active
          </div>
          
          <Image
            src="/somgym.png"
            alt="SOMGYM"
            width={52}
            height={52}
            className="object-contain rounded-xl mb-3"
            priority
          />
          <h1 className="text-6xl sm:text-7xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-200 to-zinc-600 drop-shadow-sm mb-4">
            SOMGYM
          </h1>
          <p className="text-zinc-500 font-medium md:text-lg max-w-lg mx-auto">
            The intelligent operating system for modern fitness centers. {user ? "You are currently logged in." : "Select your access portal to continue."}
          </p>
        </div>

        {/* Dynamic State Grid */}
        {loading ? (
           <div className="flex flex-col items-center justify-center py-12">
             <div className="w-8 h-8 border-2 border-zinc-800 border-t-zinc-400 rounded-full animate-spin mb-4" />
             <p className="text-zinc-500 text-sm font-bold tracking-widest uppercase">Connecting to Appwrite...</p>
           </div>
        ) : user ? (
           <div className="w-full max-w-md flex flex-col gap-4">
              <Link 
                href="/dashboard"
                className="group relative flex flex-col items-center justify-center p-8 bg-zinc-900/80 backdrop-blur-xl border border-zinc-700 hover:border-zinc-400 rounded-[2rem] transition-all duration-500 hover:bg-zinc-800 shadow-2xl hover:-translate-y-1 overflow-hidden"
              >
                <div className="w-16 h-16 rounded-full bg-zinc-800 border border-zinc-600 flex items-center justify-center mb-4 text-white font-black text-xl shadow-inner group-hover:bg-zinc-200 group-hover:text-black transition-colors">
                  {user.name ? user.name.charAt(0).toUpperCase() : <Users />}
                </div>
                <h2 className="text-2xl font-bold text-white mb-2 text-center">
                  Access System, {user.name?.split(' ')[0] || user.phone || "User"}
                </h2>
                <div className="mt-4 flex items-center gap-2 text-zinc-400 text-sm font-bold uppercase tracking-wider group-hover:text-white transition-colors">
                  Go to Dashboard <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
              
              <button 
                onClick={logout}
                className="w-full p-4 flex items-center justify-center gap-2 text-red-500 hover:bg-red-500/10 rounded-2xl font-bold transition-colors text-sm border border-transparent hover:border-red-500/20"
              >
                <LogOut size={16} /> Secure Sign Out
              </button>
           </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
            {/* Staff Portal Card */}
            <Link 
              href="/login"
              className="group relative flex flex-col p-8 bg-zinc-900/40 backdrop-blur-xl border border-zinc-800 hover:border-zinc-500 rounded-[2rem] transition-all duration-500 hover:bg-zinc-800/50 shadow-2xl hover:shadow-[0_0_40px_-15px_rgba(255,255,255,0.1)] hover:-translate-y-1 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-zinc-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="w-14 h-14 rounded-2xl bg-zinc-800/80 border border-zinc-700 flex items-center justify-center mb-6 text-zinc-300 group-hover:scale-110 group-hover:bg-zinc-200 group-hover:text-black transition-all duration-500 shadow-inner">
                <Shield size={24} strokeWidth={2} />
              </div>

              <h2 className="text-2xl font-bold text-white mb-2">Staff Portal</h2>
              <p className="text-zinc-500 text-sm leading-relaxed font-medium mb-8">
                Secure access for Gym Owners, Desk Staff, and Personal Trainers to manage operations.
              </p>

              <div className="mt-auto flex items-center gap-2 text-zinc-400 text-sm font-bold uppercase tracking-wider group-hover:text-white transition-colors">
                Access System <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* Member Portal Card */}
            <Link 
              href="/member/login"
              className="group relative flex flex-col p-8 bg-zinc-900/40 backdrop-blur-xl border border-zinc-800 hover:border-zinc-500 rounded-[2rem] transition-all duration-500 hover:bg-zinc-800/50 shadow-2xl hover:shadow-[0_0_40px_-15px_rgba(255,255,255,0.1)] hover:-translate-y-1 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-zinc-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="w-14 h-14 rounded-2xl bg-zinc-800/80 border border-zinc-700 flex items-center justify-center mb-6 text-zinc-300 group-hover:scale-110 group-hover:bg-zinc-200 group-hover:text-black transition-all duration-500 shadow-inner">
                <Users size={24} strokeWidth={2} />
              </div>

              <h2 className="text-2xl font-bold text-white mb-2">Member Portal</h2>
              <p className="text-zinc-500 text-sm leading-relaxed font-medium mb-8">
                Personalized dashboard for athletes to view routines, payments, and progress tracking.
              </p>

              <div className="mt-auto flex items-center gap-2 text-zinc-400 text-sm font-bold uppercase tracking-wider group-hover:text-white transition-colors">
                Access System <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        )}
        
        {/* QR Code Action Box */}
        <div className="mt-16 sm:mt-24 w-full max-w-md">
           <Link 
            href="/onboarding"
            className="w-full flex items-center justify-center gap-3 bg-transparent hover:bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-600 backdrop-blur-md px-6 py-4 rounded-2xl transition-all duration-300 group shadow-lg"
          >
            <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center group-hover:bg-zinc-700 transition-colors">
              <QrCode size={16} />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-sm font-bold text-white group-hover:-translate-y-0.5 transition-transform">Simulate QR Registration</span>
              <span className="text-xs opacity-70">Test the frictionless onboarding flow.</span>
            </div>
          </Link>
        </div>

      </main>
    </div>
  );
}
