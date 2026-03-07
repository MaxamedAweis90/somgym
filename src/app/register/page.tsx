"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Target, CheckCircle2, MessageCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function PublicRegister() {
  const [step, setStep] = useState<'FORM' | 'SUCCESS'>('FORM');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    goal: "WEIGHT_LOSS"
  });

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/register-public", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Registration failed");

      setStep('SUCCESS');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (step === 'SUCCESS') {
    return (
      <div className="min-h-screen bg-somdark flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-[3rem] p-10 text-center shadow-2xl animate-in zoom-in-95 duration-500">
           <div className="w-24 h-24 bg-somaccent/20 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 size={48} className="text-somdark" />
           </div>
           
           <h1 className="text-3xl font-black text-somdark mb-4">You're Almost In!</h1>
           <p className="text-zinc-500 font-medium mb-10">
             Your profile has been created. Please visit the <span className="text-somdark font-bold underline decoration-somaccent decoration-2 underline-offset-4">Front Desk</span> to pay your fee and activate your membership.
           </p>

           <div className="space-y-4">
              <a 
                href="https://chat.whatsapp.com/EXAMPLE_GROUP_LINK" // Replace with actual group link if provided
                target="_blank"
                className="flex items-center justify-center gap-3 w-full bg-[#25D366] text-white font-extrabold py-5 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
              >
                <MessageCircle size={24} /> Join WhatsApp Group
              </a>
              <Link 
                href="/member/login"
                className="flex items-center justify-center gap-2 w-full bg-somdark text-white font-bold py-4 rounded-2xl hover:bg-black transition"
              >
                Go to Login <ArrowRight size={18} />
              </Link>
           </div>
           
           <p className="mt-8 text-[10px] text-zinc-400 font-bold uppercase tracking-widest">
             Default password: somgym123
           </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-somdark flex items-center justify-center p-6">
       <div className="max-w-xl w-full bg-white rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row">
          
          <div className="bg-somaccent p-10 md:w-1/3 flex flex-col justify-between">
             <div>
                <h2 className="text-4xl font-black text-somdark leading-none mb-4">JOIN<br/>THE<br/>ELITE.</h2>
                <div className="w-12 h-2 bg-somdark rounded-full"></div>
             </div>
             <div className="hidden md:block">
                <p className="text-xs font-black text-somdark/60 uppercase tracking-widest">SomGym Athletic Club</p>
             </div>
          </div>

          <div className="p-10 md:w-2/3">
              <h1 className="text-2xl font-black text-somdark mb-2">Member Registration</h1>
              <p className="text-sm font-medium text-zinc-400 mb-8">Create your profile and start your journey today.</p>

              <form onSubmit={handleRegister} className="space-y-5">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Full Name</label>
                    <input 
                      type="text" required placeholder="John Doe"
                      value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-zinc-50 border border-zinc-200 text-somtext-dark rounded-xl px-4 py-3 focus:outline-none focus:border-somaccent transition"
                    />
                 </div>

                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Phone Number</label>
                    <input 
                      type="tel" required placeholder="+252..."
                      value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-zinc-50 border border-zinc-200 text-somtext-dark rounded-xl px-4 py-3 focus:outline-none focus:border-somaccent transition"
                    />
                 </div>

                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Email Address (Optional)</label>
                    <input 
                      type="email" placeholder="john@example.com"
                      value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-zinc-50 border border-zinc-200 text-somtext-dark rounded-xl px-4 py-3 focus:outline-none focus:border-somaccent transition"
                    />
                 </div>

                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Primary Goal</label>
                    <select 
                      value={formData.goal} onChange={e => setFormData({...formData, goal: e.target.value})}
                      className="w-full bg-zinc-50 border border-zinc-200 text-somtext-dark rounded-xl px-4 py-3 focus:outline-none focus:border-somaccent transition appearance-none"
                    >
                      <option value="WEIGHT_LOSS">Weight Loss</option>
                      <option value="MUSCLE_GAIN">Muscle Gain</option>
                      <option value="MAINTENANCE">Maintenance</option>
                    </select>
                 </div>

                 {error && (
                   <div className="p-4 bg-red-50 text-red-600 text-xs font-bold rounded-xl border border-red-100 animate-shake">
                     {error}
                   </div>
                 )}

                 <button 
                   type="submit"
                   disabled={loading}
                   className="w-full bg-somdark text-white font-extrabold py-5 rounded-2xl shadow-xl hover:bg-black transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
                 >
                   {loading ? (
                     <div className="w-6 h-6 border-4 border-somaccent border-t-transparent rounded-full animate-spin"></div>
                   ) : (
                     <>Join Now <Target size={20} className="text-somaccent" /></>
                   )}
                 </button>
              </form>
          </div>
       </div>
    </div>
  );
}
