import React, { useEffect, useState } from "react";

const EmployerDashboard = () => {
  const API = "http://localhost:5000";
  const [profile, setProfile] = useState({ companyName: "", website: "", jobTitle: "", about: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch(`${API}/employer/profile`, { credentials: 'include' })
      .then(r=>r.json())
      .then(d=> { if (d.profile) setProfile(d.profile); });
  }, []);

  const saveProfile = async () => {
    setSaving(true);
    try {
      const res = await fetch(`${API}/employer/profile`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(profile)
      });
      const data = await res.json();
      if (data.profile) setProfile(data.profile);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6">
              <h2 className="text-xl font-bold mb-2">Employer Dashboard</h2>
              <p className="text-white/70">Manage payments, candidate details, and job postings.</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6">
              <h3 className="text-lg font-semibold mb-4">Payment Management</h3>
              <button className="rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-semibold px-5 py-2.5 hover:opacity-95">Make Payment</button>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6">
              <h3 className="text-lg font-semibold mb-2">Job Postings</h3>
              <p className="text-white/60 text-sm">Create and manage your open roles.</p>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                {["Senior SWE", "Data Scientist"].map((role) => (
                  <div key={role} className="rounded-xl border border-white/10 bg-black/30 p-4">
                    <div className="font-semibold">{role}</div>
                    <div className="text-white/50 text-xs">Posted 2 days ago</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6">
              <h3 className="text-lg font-semibold mb-2">Company Profile</h3>
              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className="block text-sm text-white/70 mb-1">Company Name</label>
                  <input value={profile.companyName||""} onChange={(e)=>setProfile(p=>({...p, companyName: e.target.value}))} className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
                <div>
                  <label className="block text-sm text-white/70 mb-1">Website</label>
                  <input value={profile.website||""} onChange={(e)=>setProfile(p=>({...p, website: e.target.value}))} className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
                <div>
                  <label className="block text-sm text-white/70 mb-1">Job Title</label>
                  <input value={profile.jobTitle||""} onChange={(e)=>setProfile(p=>({...p, jobTitle: e.target.value}))} className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
                <div>
                  <label className="block text-sm text-white/70 mb-1">About</label>
                  <textarea value={profile.about||""} onChange={(e)=>setProfile(p=>({...p, about: e.target.value}))} rows={4} className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
                <div className="flex justify-end">
                  <button onClick={saveProfile} disabled={saving} className="rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-semibold px-5 py-2.5 disabled:opacity-60">
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6">
              <h3 className="text-lg font-semibold mb-2">Insights</h3>
              <div className="grid grid-cols-3 gap-3 text-center text-sm">
                {[{k:"Applicants",v:"24"},{k:"Views",v:"1.2k"},{k:"CTR",v:"3.1%"}].map(s=> (
                  <div key={s.k} className="rounded-lg bg-black/30 p-3">
                    <div className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">{s.v}</div>
                    <div className="text-white/50 text-[11px] mt-1">{s.k}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployerDashboard;
