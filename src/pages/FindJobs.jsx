import React from "react";
import TopBar from "../components/TopBar";
import Footer from "../components/Footer";
import { Search, MapPin, Briefcase, TrendingUp } from "lucide-react";

export default function FindJobs() {
  return (
    <div className="min-h-screen bg-black text-white">
      <TopBar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            Find Remote, Hybrid & Flexible Jobs
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Discover thousands of verified remote, hybrid, and flexible job opportunities from top companies worldwide
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur rounded-2xl border border-white/10 p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="text"
                placeholder="Job title, keywords, or company"
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div className="flex-1 relative">
              <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="text"
                placeholder="Location or Remote"
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <button className="px-8 py-3 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-semibold hover:opacity-95">
              Search Jobs
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 rounded-xl border border-white/10 bg-white/5">
            <RemoteWorkIcon className="w-12 h-12 mb-4 text-emerald-400" />
            <h3 className="text-xl font-bold mb-2">Remote Jobs</h3>
            <p className="text-white/60">Work from anywhere with full-time remote positions from verified employers</p>
            <div className="mt-4 text-2xl font-bold text-emerald-400">5,234+</div>
            <div className="text-sm text-white/50">Open positions</div>
          </div>
          <div className="p-6 rounded-xl border border-white/10 bg-white/5">
            <Briefcase className="w-12 h-12 mb-4 text-cyan-400" />
            <h3 className="text-xl font-bold mb-2">Hybrid Roles</h3>
            <p className="text-white/60">Flexible schedules with mix of office and remote work arrangements</p>
            <div className="mt-4 text-2xl font-bold text-cyan-400">3,891+</div>
            <div className="text-sm text-white/50">Open positions</div>
          </div>
          <div className="p-6 rounded-xl border border-white/10 bg-white/5">
            <TrendingUp className="w-12 h-12 mb-4 text-emerald-400" />
            <h3 className="text-xl font-bold mb-2">Flexible Schedules</h3>
            <p className="text-white/60">Part-time, freelance, and contract roles that fit your lifestyle</p>
            <div className="mt-4 text-2xl font-bold text-emerald-400">2,156+</div>
            <div className="text-sm text-white/50">Open positions</div>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Popular Job Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {["Software Engineering", "Data Science", "Product Management", "Design", "Marketing", "Sales", "Customer Support", "DevOps"].map((cat) => (
              <div key={cat} className="p-4 rounded-lg border border-white/10 bg-black/30 hover:bg-white/5 transition cursor-pointer">
                <div className="font-semibold">{cat}</div>
                <div className="text-sm text-white/50 mt-1">{Math.floor(Math.random() * 500 + 100)}+ jobs</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

function RemoteWorkIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );
}

