'use client';

import { useState } from 'react';

type Goal = 'WEIGHT_LOSS' | 'MUSCLE_GAIN' | 'MAINTENANCE';

export default function OnboardingWizard() {
  const [step, setStep] = useState(1);
  const [authMethod, setAuthMethod] = useState<'PHONE' | 'GOOGLE' | null>(null);
  const [goal, setGoal] = useState<Goal | null>(null);

  const handleNext = () => setStep((s) => s + 1);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-somdark">
      {/* Background aesthetics */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-somblue/20 blur-[120px] rounded-full mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-somred/20 blur-[120px] rounded-full mix-blend-screen pointer-events-none" />

      <div className="relative w-full max-w-md bg-somcard border border-white/5 rounded-2xl p-8 shadow-2xl backdrop-blur-xl z-10 transition-all">
        {step === 1 && (
          <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center">
              <h1 className="text-3xl font-bold tracking-tighter text-white mb-2">Welcome to SOMGYM</h1>
              <p className="text-zinc-400">Your seamless fitness journey starts here.</p>
            </div>

            <div className="flex flex-col gap-3 mt-4">
              <button 
                onClick={() => { setAuthMethod('GOOGLE'); handleNext(); }}
                className="w-full flex items-center justify-center gap-3 bg-white text-black font-semibold py-3 px-4 rounded-xl hover:bg-zinc-200 transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Continue with Google
              </button>

              <button 
                onClick={() => { setAuthMethod('PHONE'); handleNext(); }}
                className="w-full flex items-center justify-center gap-3 bg-white/5 border border-white/10 text-white font-semibold py-3 px-4 rounded-xl hover:bg-white/10 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                Continue with Phone
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white mb-2">What's your primary goal?</h2>
              <p className="text-zinc-400">This helps us assign the right trainer.</p>
            </div>

            <div className="grid gap-3 mt-2">
              {[
                { id: 'WEIGHT_LOSS', label: 'Weight Loss', color: 'bg-somblue', border: 'border-somblue' },
                { id: 'MUSCLE_GAIN', label: 'Muscle Gain', color: 'bg-somred', border: 'border-somred' },
                { id: 'MAINTENANCE', label: 'Maintenance', color: 'bg-somgreen', border: 'border-somgreen' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setGoal(item.id as Goal)}
                  className={`relative flex items-center p-4 rounded-xl border transition-all ${
                    goal === item.id 
                      ? `${item.border} bg-white/5` 
                      : 'border-white/5 hover:border-white/20 bg-white/5'
                  }`}
                >
                  <div className={`absolute left-0 top-0 bottom-0 w-1.5 rounded-l-xl ${item.color}`} />
                  <span className="ml-4 font-medium text-white">{item.label}</span>
                  {goal === item.id && (
                    <svg className="w-5 h-5 ml-auto text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </button>
              ))}
            </div>

            <button
              disabled={!goal}
              onClick={handleNext}
              className="mt-4 w-full bg-white text-black font-bold py-3 px-4 rounded-xl disabled:opacity-50 hover:bg-zinc-200 transition-colors"
            >
              Confirm & Continue
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col items-center text-center gap-6 animate-in fade-in zoom-in-95 duration-500">
            <div className="w-20 h-20 bg-somgreen/20 text-somgreen rounded-full flex items-center justify-center mb-2">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">You're All Set!</h2>
              <p className="text-zinc-400">Payment successful. Your profile is active.</p>
            </div>

            <div className="w-full bg-white/5 border border-white/10 rounded-xl p-4 mt-2">
              <p className="text-sm text-zinc-300 font-medium">Next Step:</p>
              <p className="text-xs text-zinc-500 mt-1 mb-4">Join your trainer's community group for accountability and schedules.</p>
              <a 
                href="https://wa.me/placeholder" 
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-3 px-4 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Join WhatsApp Group
              </a>
            </div>
            
            <button
              onClick={() => window.location.href = '/user'}
              className="text-sm text-zinc-400 hover:text-white transition-colors"
            >
              Go to my Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
