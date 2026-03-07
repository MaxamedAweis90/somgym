"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Phone, QrCode, ChevronRight, ArrowLeft, ChevronDown } from "lucide-react";
import { account, databases } from "@/lib/appwrite";
import { useAuthStore } from "@/store/authStore";
import { ID, OAuthProvider, Query } from "appwrite";

import Input from "react-phone-number-input/input";
import { isValidPhoneNumber, getCountries, getCountryCallingCode, Country } from "react-phone-number-input";
// @ts-ignore
import en from "react-phone-number-input/locale/en";

export default function MemberLogin() {
  const router = useRouter();
  const checkSession = useAuthStore((state) => state.checkSession);
  const [loading, setLoading] = useState(false);
  const [method, setMethod] = useState<"PHONE" | "GOOGLE" | null>(null);
  
  // Phone Auth State
  const [country, setCountry] = useState<Country>("SO");
  const [phone, setPhone] = useState<string | undefined>();
  const [otp, setOtp] = useState("");
  const [userId, setUserId] = useState("");
  const [step, setStep] = useState<"IDLE" | "OTP_SENT">("IDLE");
  const [errorMsg, setErrorMsg] = useState("");

  // Custom Dropdown State
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isDropdownOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 10);
    } else {
      setCountrySearch("");
    }
  }, [isDropdownOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handlePhoneRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || !isValidPhoneNumber(phone)) {
      setErrorMsg("Please enter a valid phone number for the selected country.");
      return;
    }
    
    setLoading(true);
    setErrorMsg("");
    
    try {
      // Pre-flight check: Does the user exist in the DB?
      const userCheck = await databases.listDocuments(
         'somgym_db', 
         'users',
         [Query.equal('phone', phone)] // strict E.164 format match expected
      );

      if (userCheck.documents.length === 0) {
         throw new Error("User does not exist. Please check your credentials or visit the front desk to register.");
      }

      if (userCheck.documents[0].role !== "MEMBER") {
         throw new Error("Staff accounts cannot use the Athlete Portal. Please use the Staff App.");
      }

      const token = await account.createPhoneToken(ID.unique(), phone);
      setUserId(token.userId);
      setStep("OTP_SENT");
    } catch (error: any) {
      setErrorMsg(error.message || "Failed to send SMS.");
    } finally {
      setLoading(false);
    }
  };

  const handleOtpVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      await account.createSession(userId, otp);
      await checkSession();
      
      const currentRole = useAuthStore.getState().role;
      if (currentRole !== "MEMBER") {
         await account.deleteSession("current");
         useAuthStore.getState().logout();
         throw new Error("Staff accounts cannot use the Athlete Portal. Please use the Staff App.");
      }

      router.push("/dashboard");
    } catch (error: any) {
      setErrorMsg(error.message || "Invalid Code.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = (e: React.MouseEvent) => {
    e.preventDefault();
    account.createOAuth2Session(
      OAuthProvider.Google, 
      'http://localhost:3000/dashboard', // Success
      'http://localhost:3000/member/login' // Failure
    );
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
          
          <div className="flex flex-col items-center mb-10">
            <div className="w-16 h-16 bg-zinc-900 border border-zinc-700 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 22H22L12 2Z" stroke="#cbd5e1" strokeWidth="2" strokeLinejoin="round"/>
                <circle cx="12" cy="14" r="3" fill="#cbd5e1"/>
              </svg>
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight">
              Athlete Portal
            </h1>
            <p className="text-zinc-500 text-sm mt-3 font-medium text-center">
              Welcome back to SOMGYM. Sign in to view your progress.
            </p>
          </div>

          {errorMsg && (
            <div className="mt-6 mb-2 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm font-bold text-center">
              {errorMsg}
            </div>
          )}

          <div className="flex flex-col gap-5">
            <button 
              onClick={handleGoogleAuth}
              className="group relative flex items-center justify-center gap-3 bg-zinc-900/50 hover:bg-zinc-800 text-white border border-zinc-700 font-bold tracking-widest px-8 py-4 rounded-2xl transition-all duration-300 w-full"
            >
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#cbd5e1" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#94a3b8" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#64748b" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Sign In with Google
            </button>

            <div className="flex items-center justify-center my-2">
               <span className="h-px w-full bg-zinc-800"></span>
               <span className="px-4 text-xs font-bold text-zinc-500 uppercase tracking-widest">OR</span>
               <span className="h-px w-full bg-zinc-800"></span>
            </div>

            {step === "IDLE" ? (
              <form onSubmit={handlePhoneRequest} className="flex flex-col gap-5">
                <div className="flex gap-4 w-full relative z-20">
                  {/* Country Code Box */}
                  <div className="relative w-[130px] shrink-0" ref={dropdownRef}>
                    {/* Visual box showing +252 when collapsed */}
                    <button
                      type="button"
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className={`w-full h-[56px] border rounded-2xl flex items-center justify-center text-white font-medium transition-all focus:outline-none focus:border-zinc-500
                        ${isDropdownOpen ? 'bg-zinc-900/80 border-zinc-500' : 'bg-zinc-950/50 border-zinc-800 hover:bg-zinc-900/80'}
                      `}
                    >
                      {country && <span className="tracking-wider">+ {getCountryCallingCode(country)}</span>}
                      <ChevronDown size={14} className={`ml-2 text-zinc-500 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>
                    
                    {/* Custom Dropdown Menu */}
                    {isDropdownOpen && (
                      <div className="absolute top-[64px] left-0 w-[280px] bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl z-50 flex flex-col p-2">
                        <div className="p-2 border-b border-zinc-800 mb-1 sticky top-0 bg-zinc-950 z-10">
                          <input
                            ref={searchInputRef}
                            type="text"
                            placeholder="Search country..."
                            value={countrySearch}
                            onChange={(e) => setCountrySearch(e.target.value)}
                            className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-zinc-500 transition-all font-medium placeholder:text-zinc-600"
                          />
                        </div>
                        <div className="max-h-[250px] overflow-y-auto custom-scrollbar flex flex-col">
                          <style jsx>{`
                            .custom-scrollbar::-webkit-scrollbar {
                              width: 5px;
                            }
                            .custom-scrollbar::-webkit-scrollbar-track {
                              background: transparent;
                              margin: 8px 0;
                            }
                            .custom-scrollbar::-webkit-scrollbar-thumb {
                              background: #3f3f46;
                              border-radius: 20px;
                            }
                            .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                              background: #52525b;
                            }
                          `}</style>
                          {getCountries()
                            .filter(c => {
                              const name = en[c].toLowerCase();
                              const code = getCountryCallingCode(c);
                              const search = countrySearch.toLowerCase();
                              return name.includes(search) || code.includes(search);
                            })
                            .map((c) => {
                              // Simple cross-platform emoji computation
                              const flag = typeof String.fromCodePoint !== 'undefined' 
                                 ? String.fromCodePoint(...c.toUpperCase().split('').map((char: string) => 127397 + char.charCodeAt(0)))
                                 : c;
                                 
                              return (
                                <button
                                  key={c}
                                  type="button"
                                  onClick={() => {
                                    setCountry(c as Country);
                                    setPhone(undefined); // Clear invalid formatting on switch
                                    setIsDropdownOpen(false);
                                  }}
                                  className={`flex items-center gap-3 w-full text-left px-3 py-3 rounded-xl hover:bg-zinc-800 transition-colors text-sm font-medium ${country === c ? 'bg-zinc-800 text-white' : 'text-zinc-300'}`}
                                >
                                  <span className="text-xl shadow-sm leading-none flex items-center font-['Segoe_UI_Emoji','Apple_Color_Emoji']">{flag}</span>
                                  <span className="text-zinc-400 truncate flex-1">{en[c]}</span>
                                  <span className="text-white shrink-0 shadow-sm leading-none flex items-center">+{getCountryCallingCode(c)}</span>
                                </button>
                              );
                            })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Number Box */}
                  <div className="flex-1 relative group isolate">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-zinc-300 transition-colors z-10 pointer-events-none">
                      <Phone size={20} strokeWidth={2} />
                    </div>
                    {/* Headless input component handles E.164 conversion dynamically */}
                    <Input
                      country={country}
                      value={phone}
                      onChange={setPhone}
                      placeholder="Enter mobile number"
                      className="w-full h-[56px] pl-12 pr-4 bg-zinc-950/50 border border-zinc-800 text-white rounded-2xl focus:outline-none focus:border-zinc-500 focus:bg-zinc-900/80 transition-all font-medium placeholder:text-zinc-600"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="mt-2 group relative flex items-center justify-center gap-2 bg-zinc-100 hover:bg-white text-zinc-900 font-bold uppercase tracking-widest px-8 py-4 rounded-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_-5px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_-5px_rgba(255,255,255,0.5)]"
                >
                  {loading ? (
                    <span className="animate-pulse">Sending SMS...</span>
                  ) : (
                    <>
                      Proceed
                      <ChevronRight size={18} strokeWidth={3} className="text-zinc-500 group-hover:text-zinc-900 group-hover:translate-x-1 transition-all" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <form onSubmit={handleOtpVerify} className="flex flex-col gap-5">
                <div className="relative group">
                  <input 
                    type="text"
                    required
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="Enter 6-digit Code"
                    className="w-full bg-zinc-950/50 border border-zinc-800 text-white px-6 py-4 rounded-2xl focus:outline-none focus:border-zinc-500 focus:bg-zinc-900/80 transition-all font-medium placeholder:text-zinc-600 text-center tracking-[0.5em] text-lg"
                  />
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="mt-2 group relative flex items-center justify-center gap-2 bg-zinc-100 hover:bg-white text-zinc-900 font-bold uppercase tracking-widest px-8 py-4 rounded-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_-5px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_-5px_rgba(255,255,255,0.5)]"
                >
                  {loading ? (
                    <span className="animate-pulse">Verifying...</span>
                  ) : (
                    <>
                      Verify Login
                      <ChevronRight size={18} strokeWidth={3} className="text-zinc-500 group-hover:text-zinc-900 group-hover:translate-x-1 transition-all" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
          
          {/* Note regarding QR registration */}
          <div className="mt-8 pt-8 relative">
             {/* Divider glow */}
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-zinc-700 to-transparent" />
             
             <div className="flex gap-4 items-start bg-zinc-900/50 p-5 border border-zinc-800 rounded-2xl relative overflow-hidden group">
                {/* Micro accent */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-zinc-700" />
                
                <QrCode size={24} className="text-zinc-400 mt-1 shrink-0" />
                <div>
                   <h3 className="text-sm font-bold text-zinc-200">Not registered?</h3>
                   <p className="text-xs text-zinc-500 font-medium leading-relaxed mt-1">
                     Membership is handled physically at the front desk. Please scan the fast-join <strong className="text-zinc-300">QR Code</strong> at the gym lobby to instantly create your profile.
                   </p>
                </div>
             </div>
          </div>

        </div>
      </main>
    </div>
  );
}
