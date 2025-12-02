import React, { useState } from "react";
import TopBar from "../components/TopBar";
import Footer from "../components/Footer";

export default function EmployerLogin() {
  const [isSignup, setIsSignup] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <TopBar />
      <main className="flex-grow relative px-6 py-16">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0b0f19] to-emerald-950/20" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />
        </div>

        <div className="relative max-w-lg mx-auto">
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">{isSignup ? "Employer Sign Up" : "Employer Login"}</h2>
              <button onClick={()=>setIsSignup(s=>!s)} className="text-sm text-emerald-400 hover:text-cyan-300">
                {isSignup ? "Have an account? Login" : "New here? Sign Up"}
              </button>
            </div>

            <form className="space-y-4">
              {isSignup && (
                <>
                  <div className="flex gap-2">
                    <input type="text" placeholder="First Name" className="w-1/2 px-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                    <input type="text" placeholder="Last Name" className="w-1/2 px-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                  </div>
                  <input type="text" placeholder="Company Name" className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                  <input type="url" placeholder="Company Website" className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                  <input type="text" placeholder="Job Title" className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                </>
              )}

              <input type="email" placeholder="Work Email Address" className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
              <input type="password" placeholder="Password" className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-500" />

              <button type="button" className="w-full rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-semibold py-3 hover:opacity-95 transition">
                {isSignup ? "Create Employer Account" : "Login"}
              </button>
            </form>

            {!isSignup && (
              <p className="mt-4 text-center text-white/60 text-sm cursor-pointer hover:text-white">Forgot Password?</p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
