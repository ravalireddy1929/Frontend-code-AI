import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import TopBar from "../components/TopBar";
import Footer from "../components/Footer";

export default function LoginSignup() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const API = "http://localhost:5000";

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <TopBar />

      <main className="flex-grow relative px-6 py-16">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0b0f19] to-emerald-950/20" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />
        </div>

        <div className="relative max-w-md mx-auto">
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-center mb-6">
              {isLogin ? "Welcome back" : "Create your account"}
            </h2>

            <form className="space-y-4" onSubmit={async (e)=>{
              e.preventDefault();
              setError("");
              setLoading(true);
              try {
                const endpoint = isLogin ? `${API}/auth/login` : `${API}/auth/signup`;
                const body = isLogin ? { email, password } : { name, email, password };
                const res = await fetch(endpoint, {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  credentials: 'include',
                  body: JSON.stringify(body)
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data?.error || 'Authentication failed');
                navigate('/dashboard');
              } catch (err) {
                setError(err.message);
              } finally {
                setLoading(false);
              }
            }}>
              {!isLogin && (
                <input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e)=>setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              )}
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              {error && <div className="text-red-400 text-sm">{error}</div>}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-semibold py-3 hover:opacity-95 transition disabled:opacity-60"
              >
                {loading ? (isLogin ? "Logging in..." : "Creating account...") : (isLogin ? "Login" : "Sign Up")}
              </button>
            </form>

            <p className="mt-4 text-center text-white/60">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-emerald-400 font-semibold hover:text-cyan-300"
              >
                {isLogin ? "Sign Up" : "Login"}
              </button>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
