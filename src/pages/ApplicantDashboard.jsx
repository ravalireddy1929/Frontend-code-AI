import React, { useEffect, useState } from "react";
import TopBar from "../components/TopBar";
import Footer from "../components/Footer";
import { CheckCircle, XCircle, AlertCircle, Zap, ChevronDown, ChevronUp } from "lucide-react";

export default function ApplicantDashboard() {
  const [activeTab, setActiveTab] = useState("contact");
  const [profile, setProfile] = useState({ 
    name: "", 
    email: "", 
    avatarUrl: "", 
    resumeUrl: "",
    emailPreferences: {
      jobAlertsByLocation: false,
      jobAlertsByRole: false,
      marketingEmails: false,
      preferredLocations: [],
      preferredRoles: []
    },
    subscription: {
      isPremium: false,
      planType: 'free'
    },
    resumeData: null,
    resumeImprovements: []
  });
  const [avatarFile, setAvatarFile] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);
  const [passwordData, setPasswordData] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [parsingResume, setParsingResume] = useState(false);
  const [analyzingResume, setAnalyzingResume] = useState(false);
  const [resumeData, setResumeData] = useState(null);
  const API = "http://localhost:5000";

  useEffect(() => {
    fetch(`${API}/user/me`, { credentials: "include" })
      .then(r => r.json())
      .then(d => { 
        if (d.user) {
          setProfile(d.user);
          if (d.user.resumeData) setResumeData(d.user.resumeData);
          if (d.user.resumeImprovements) setProfile(p => ({ ...p, resumeImprovements: d.user.resumeImprovements }));
        }
      });
  }, []);

  const getInitials = (name, email) => {
    if (name && name.length > 0) {
      const parts = name.split(' ');
      if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
      return name.substring(0, 2).toUpperCase();
    }
    if (email) return email.substring(0, 2).toUpperCase();
    return "U";
  };

  const handleResumeUpload = async () => {
    if (!resumeFile) {
      alert("Please select a resume file first");
      return;
    }
    setParsingResume(true);
    try {
      // Upload resume first
      const uploadFd = new FormData();
      uploadFd.append("resume", resumeFile);
      const uploadRes = await fetch(`${API}/user/resume`, {
        method: "POST",
        body: uploadFd,
        credentials: "include"
      });
      
      if (!uploadRes.ok) {
        throw new Error("Failed to upload resume");
      }
      
      const uploadData = await uploadRes.json();
      
      if (uploadData.user) {
        setProfile(p => ({ ...p, resumeUrl: uploadData.user.resumeUrl }));
        
        // Parse resume - create new FormData with file
        const parseFd = new FormData();
        parseFd.append("resume", resumeFile);
        const parseRes = await fetch(`${API}/resume/parse`, {
          method: "POST",
          body: parseFd,
          credentials: "include"
        });
        
        if (!parseRes.ok) {
          throw new Error("Failed to parse resume");
        }
        
        const parseData = await parseRes.json();
        
        if (parseData.success && parseData.data) {
          setResumeData(parseData.data);
          setProfile(p => ({ ...p, resumeData: parseData.data }));
          alert("Resume parsed successfully! Analyzing...");
          
          // Auto-analyze resume
          const analyzeRes = await fetch(`${API}/resume/analyze`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include"
          });
          
          if (analyzeRes.ok) {
            const analyzeData = await analyzeRes.json();
            
            if (analyzeData.improvements) {
              setProfile(p => ({ ...p, resumeImprovements: analyzeData.improvements }));
              alert(`Analysis complete! Found ${analyzeData.improvements.length} improvement suggestions.`);
            }
          }
        } else {
          throw new Error(parseData.error || "Failed to parse resume data");
        }
      }
    } catch (err) {
      console.error("Resume upload error:", err);
      alert(`Error: ${err.message || "Failed to process resume. Please try again."}`);
    } finally {
      setParsingResume(false);
    }
  };

  const handleResumeAnalyze = async () => {
    setAnalyzingResume(true);
    try {
      const res = await fetch(`${API}/resume/analyze`, {
        method: "POST",
        credentials: "include"
      });
      const data = await res.json();
      if (data.improvements) {
        setProfile(p => ({ ...p, resumeImprovements: data.improvements }));
      }
    } catch (err) {
      console.error("Resume analysis error:", err);
    } finally {
      setAnalyzingResume(false);
    }
  };

  const updateResumeData = async () => {
    try {
      const res = await fetch(`${API}/user/me`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ resumeData })
      });
      // Note: You may need to add this endpoint
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  const renderTab = () => {
    switch (activeTab) {
      case "contact":
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-full overflow-hidden border border-white/10 bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-white text-xl font-bold">
                {profile.avatarUrl ? (
                  <img src={`${API}${profile.avatarUrl}`} alt="avatar" className="w-full h-full object-cover" />
                ) : (
                  <span>{getInitials(profile.name, profile.email)}</span>
                )}
              </div>
              <div>
                <div className="text-lg font-semibold">{profile.name || "Your Name"}</div>
                <div className="text-white/50 text-sm">{profile.email || "you@example.com"}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-white/70 mb-1">Full Name</label>
                <input 
                  value={profile.name || ""} 
                  onChange={(e) => setProfile(p => ({ ...p, name: e.target.value }))} 
                  className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-500" 
                />
              </div>
              <div>
                <label className="block text-sm text-white/70 mb-1">Email</label>
                <input 
                  value={profile.email || ""} 
                  disabled 
                  className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white/60" 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-white/70 mb-2">Profile Image</label>
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={(e) => setAvatarFile(e.target.files?.[0] || null)} 
                  className="block w-full text-sm text-white/70 file:mr-3 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-emerald-500 file:text-black hover:file:opacity-90" 
                />
                <button 
                  onClick={async () => {
                    if (!avatarFile) return;
                    const fd = new FormData();
                    fd.append("avatar", avatarFile);
                    await fetch(`${API}/user/avatar`, { method: "POST", body: fd, credentials: "include" })
                      .then(r => r.json())
                      .then(d => d.user && setProfile(p => ({ ...p, avatarUrl: d.user.avatarUrl })));
                  }} 
                  className="mt-2 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-semibold px-4 py-2"
                >
                  Upload Image
                </button>
              </div>
              <div>
                <label className="block text-sm text-white/70 mb-2">Resume (PDF, DOC, DOCX)</label>
                <input 
                  type="file" 
                  accept="application/pdf,.doc,.docx" 
                  onChange={(e) => setResumeFile(e.target.files?.[0] || null)} 
                  className="block w-full text-sm text-white/70 file:mr-3 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-emerald-500 file:text-black hover:file:opacity-90" 
                />
                <div className="flex gap-2 mt-2">
                  <button 
                    onClick={handleResumeUpload}
                    disabled={parsingResume}
                    className="rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-semibold px-4 py-2 disabled:opacity-50"
                  >
                    {parsingResume ? "Processing..." : "Upload & Parse Resume"}
                  </button>
                  {profile.resumeUrl && (
                    <button 
                      onClick={() => window.location.href = '/resume/editor'}
                      className="rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-semibold px-4 py-2"
                    >
                      Edit Resume
                    </button>
                  )}
                </div>
                {profile.resumeUrl && (
                  <div className="mt-2 text-sm text-white/60">
                    Current: <a className="text-emerald-400 hover:text-cyan-300" href={`${API}${profile.resumeUrl}`} target="_blank" rel="noreferrer">View Resume</a>
                  </div>
                )}
              </div>
            </div>

            {resumeData && (
              <div className="mt-6 p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-emerald-400">Parsed Resume Data</h3>
                  <button
                    onClick={handleResumeAnalyze}
                    disabled={analyzingResume}
                    className="text-sm px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 disabled:opacity-50"
                  >
                    {analyzingResume ? "Analyzing..." : "Re-analyze"}
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <label className="block text-white/70 mb-1">Phone</label>
                    <input value={resumeData.phone || ""} onChange={(e) => setResumeData({ ...resumeData, phone: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-black/30 border border-white/10 text-white" />
                  </div>
                  <div>
                    <label className="block text-white/70 mb-1">Portfolio</label>
                    <input value={resumeData.portfolio || ""} onChange={(e) => setResumeData({ ...resumeData, portfolio: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-black/30 border border-white/10 text-white" />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-white/70 mb-2">Skills (comma-separated)</label>
                  <textarea 
                    value={resumeData.skills?.join(", ") || ""} 
                    onChange={(e) => setResumeData({ ...resumeData, skills: e.target.value.split(",").map(s => s.trim()).filter(s => s) })} 
                    rows={3}
                    className="w-full px-3 py-2 rounded-lg bg-black/30 border border-white/10 text-white"
                  />
                </div>

                <div className="mt-4">
                  <label className="block text-white/70 mb-2">Education</label>
                  {(resumeData.education || []).map((edu, idx) => (
                    <div key={idx} className="mb-2 p-3 rounded-lg bg-black/30 border border-white/10">
                      <input value={edu.degree || ""} onChange={(e) => {
                        const newEdu = [...(resumeData.education || [])];
                        newEdu[idx] = { ...edu, degree: e.target.value };
                        setResumeData({ ...resumeData, education: newEdu });
                      }} placeholder="Degree" className="w-full mb-2 px-3 py-2 rounded bg-black/50 border border-white/10 text-white text-sm" />
                      <div className="grid grid-cols-2 gap-2">
                        <input value={edu.institution || ""} onChange={(e) => {
                          const newEdu = [...(resumeData.education || [])];
                          newEdu[idx] = { ...edu, institution: e.target.value };
                          setResumeData({ ...resumeData, education: newEdu });
                        }} placeholder="Institution" className="px-3 py-2 rounded bg-black/50 border border-white/10 text-white text-sm" />
                        <input value={edu.year || ""} onChange={(e) => {
                          const newEdu = [...(resumeData.education || [])];
                          newEdu[idx] = { ...edu, year: e.target.value };
                          setResumeData({ ...resumeData, education: newEdu });
                        }} placeholder="Year" className="px-3 py-2 rounded bg-black/50 border border-white/10 text-white text-sm" />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4">
                  <label className="block text-white/70 mb-2">Professional Experience</label>
                  {(resumeData.experience || []).map((exp, idx) => (
                    <div key={idx} className="mb-2 p-3 rounded-lg bg-black/30 border border-white/10">
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <input value={exp.title || ""} onChange={(e) => {
                          const newExp = [...(resumeData.experience || [])];
                          newExp[idx] = { ...exp, title: e.target.value };
                          setResumeData({ ...resumeData, experience: newExp });
                        }} placeholder="Job Title" className="px-3 py-2 rounded bg-black/50 border border-white/10 text-white text-sm" />
                        <input value={exp.company || ""} onChange={(e) => {
                          const newExp = [...(resumeData.experience || [])];
                          newExp[idx] = { ...exp, company: e.target.value };
                          setResumeData({ ...resumeData, experience: newExp });
                        }} placeholder="Company" className="px-3 py-2 rounded bg-black/50 border border-white/10 text-white text-sm" />
                      </div>
                      <textarea value={exp.description || ""} onChange={(e) => {
                        const newExp = [...(resumeData.experience || [])];
                        newExp[idx] = { ...exp, description: e.target.value };
                        setResumeData({ ...resumeData, experience: newExp });
                      }} placeholder="Description" rows={2} className="w-full px-3 py-2 rounded bg-black/50 border border-white/10 text-white text-sm" />
                    </div>
                  ))}
                </div>

                <div className="mt-4">
                  <label className="block text-white/70 mb-2">Certifications (one per line)</label>
                  <textarea 
                    value={resumeData.certifications?.join("\n") || ""} 
                    onChange={(e) => setResumeData({ ...resumeData, certifications: e.target.value.split("\n").filter(s => s.trim()) })} 
                    rows={3}
                    className="w-full px-3 py-2 rounded-lg bg-black/30 border border-white/10 text-white"
                  />
                </div>

                <button onClick={updateResumeData} className="mt-4 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-semibold px-4 py-2">
                  Update Resume Data
                </button>
              </div>
            )}

            {profile.resumeImprovements && profile.resumeImprovements.length > 0 && (
              <div className="mt-6 space-y-3">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Zap className="w-5 h-5 text-emerald-400" />
                  AI Resume Improvements
                </h3>
                {profile.resumeImprovements.map((imp, idx) => (
                  <div 
                    key={idx} 
                    className={`p-4 rounded-xl border ${
                      imp.type === 'critical' 
                        ? 'border-red-500/50 bg-red-500/10' 
                        : imp.type === 'urgent' 
                        ? 'border-orange-500/50 bg-orange-500/10'
                        : 'border-blue-500/50 bg-blue-500/10'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {imp.type === 'critical' && <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />}
                      {imp.type === 'urgent' && <AlertCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />}
                      {imp.type === 'optional' && <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded ${
                            imp.type === 'critical' 
                              ? 'bg-red-500/20 text-red-300' 
                              : imp.type === 'urgent' 
                              ? 'bg-orange-500/20 text-orange-300'
                              : 'bg-blue-500/20 text-blue-300'
                          }`}>
                            {imp.type.toUpperCase()}
                          </span>
                          <span className="text-sm text-white/60">{imp.category}</span>
                        </div>
                        <div className="text-white/90 font-medium mb-1">{imp.issue}</div>
                        <div className="text-white/70 text-sm">{imp.recommendation}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex gap-3">
              <button 
                onClick={async () => {
                  await fetch(`${API}/user/profile`, {
                    method: "PUT",
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify({ name: profile.name })
                  }).then(r => r.json()).then(d => d.user && setProfile(p => ({ ...p, name: d.user.name })));
                }} 
                className="rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-semibold px-5 py-2.5"
              >
                Save Changes
              </button>
            </div>
          </div>
        );
      case "email":
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Email Preferences</h3>
            <p className="text-white/60 text-sm">Control how and when you receive job alerts and updates</p>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-white/10 bg-black/30 gap-4" style={{ borderRadius: 0 }}>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold">Job Alerts by Location</div>
                  <div className="text-sm text-white/60">Receive job opportunities based on your preferred locations</div>
                </div>
                <button
                  onClick={() => {
                    const newVal = !profile.emailPreferences?.jobAlertsByLocation;
                    setProfile(p => ({ 
                      ...p, 
                      emailPreferences: { 
                        ...p.emailPreferences, 
                        jobAlertsByLocation: newVal 
                      } 
                    }));
                    fetch(`${API}/user/email-preferences`, {
                      method: "PUT",
                      headers: { "Content-Type": "application/json" },
                      credentials: "include",
                      body: JSON.stringify({ 
                        ...profile.emailPreferences,
                        jobAlertsByLocation: newVal
                      })
                    });
                  }}
                  className="w-12 h-6 transition-colors relative"
                  style={{ 
                    borderRadius: 0, 
                    padding: '0.4em 1.2em',
                    backgroundColor: profile.emailPreferences?.jobAlertsByLocation ? '#10b981' : 'rgba(255,255,255,0.2)'
                  }}
                >
                  <div 
                    className="absolute top-1/2 -translate-y-1/2 bg-white transition-transform" 
                    style={{ 
                      borderRadius: 0,
                      width: '1.25rem',
                      height: '1.25rem',
                      transform: profile.emailPreferences?.jobAlertsByLocation ? 'translateX(calc(3rem - 1.25rem - 0.3em)) translateY(-50%)' : 'translateX(0.3em) translateY(-50%)'
                    }} 
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 border border-white/10 bg-black/30 gap-4" style={{ borderRadius: 0 }}>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold">Job Alerts by Role</div>
                  <div className="text-sm text-white/60">Get notified about jobs matching your desired roles</div>
                </div>
                <button
                  onClick={() => {
                    const newVal = !profile.emailPreferences?.jobAlertsByRole;
                    setProfile(p => ({ 
                      ...p, 
                      emailPreferences: { 
                        ...p.emailPreferences, 
                        jobAlertsByRole: newVal 
                      } 
                    }));
                    fetch(`${API}/user/email-preferences`, {
                      method: "PUT",
                      headers: { "Content-Type": "application/json" },
                      credentials: "include",
                      body: JSON.stringify({ 
                        ...profile.emailPreferences,
                        jobAlertsByRole: newVal
                      })
                    });
                  }}
                  className="w-12 h-6 transition-colors relative"
                  style={{ 
                    borderRadius: 0, 
                    padding: '0.4em 1.2em',
                    backgroundColor: profile.emailPreferences?.jobAlertsByRole ? '#10b981' : 'rgba(255,255,255,0.2)'
                  }}
                >
                  <div 
                    className="absolute top-1/2 -translate-y-1/2 bg-white transition-transform" 
                    style={{ 
                      borderRadius: 0,
                      width: '1.25rem',
                      height: '1.25rem',
                      transform: profile.emailPreferences?.jobAlertsByRole ? 'translateX(calc(3rem - 1.25rem - 0.3em)) translateY(-50%)' : 'translateX(0.3em) translateY(-50%)'
                    }} 
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 border border-white/10 bg-black/30 gap-4" style={{ borderRadius: 0 }}>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold">Marketing Emails</div>
                  <div className="text-sm text-white/60">Receive tips, updates, and promotional content</div>
                </div>
                <button
                  onClick={() => {
                    const newVal = !profile.emailPreferences?.marketingEmails;
                    setProfile(p => ({ 
                      ...p, 
                      emailPreferences: { 
                        ...p.emailPreferences, 
                        marketingEmails: newVal 
                      } 
                    }));
                    fetch(`${API}/user/email-preferences`, {
                      method: "PUT",
                      headers: { "Content-Type": "application/json" },
                      credentials: "include",
                      body: JSON.stringify({ 
                        ...profile.emailPreferences,
                        marketingEmails: newVal
                      })
                    });
                  }}
                  className="w-12 h-6 transition-colors relative"
                  style={{ 
                    borderRadius: 0, 
                    padding: '0.4em 1.2em',
                    backgroundColor: profile.emailPreferences?.marketingEmails ? '#10b981' : 'rgba(255,255,255,0.2)'
                  }}
                >
                  <div 
                    className="absolute top-1/2 -translate-y-1/2 bg-white transition-transform" 
                    style={{ 
                      borderRadius: 0,
                      width: '1.25rem',
                      height: '1.25rem',
                      transform: profile.emailPreferences?.marketingEmails ? 'translateX(calc(3rem - 1.25rem - 0.3em)) translateY(-50%)' : 'translateX(0.3em) translateY(-50%)'
                    }} 
                  />
                </button>
              </div>

              {(profile.emailPreferences?.jobAlertsByLocation || profile.emailPreferences?.jobAlertsByRole) && (
                <div className="mt-4 p-4 rounded-xl border border-white/10 bg-black/30">
                  <label className="block text-sm text-white/70 mb-2">Preferred Locations (comma-separated)</label>
                  <input 
                    value={profile.emailPreferences?.preferredLocations?.join(", ") || ""} 
                    onChange={(e) => {
                      const locations = e.target.value.split(",").map(l => l.trim()).filter(l => l);
                      setProfile(p => ({ 
                        ...p, 
                        emailPreferences: { 
                          ...p.emailPreferences, 
                          preferredLocations: locations 
                        } 
                      }));
                    }}
                    onBlur={() => {
                      fetch(`${API}/user/email-preferences`, {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        credentials: "include",
                        body: JSON.stringify({ 
                          ...profile.emailPreferences,
                          preferredLocations: profile.emailPreferences?.preferredLocations || []
                        })
                      });
                    }}
                    placeholder="e.g., San Francisco, Remote, New York"
                    className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white"
                  />
                </div>
              )}

              {profile.emailPreferences?.jobAlertsByRole && (
                <div className="mt-4 p-4 rounded-xl border border-white/10 bg-black/30">
                  <label className="block text-sm text-white/70 mb-2">Preferred Roles (comma-separated)</label>
                  <input 
                    value={profile.emailPreferences?.preferredRoles?.join(", ") || ""} 
                    onChange={(e) => {
                      const roles = e.target.value.split(",").map(r => r.trim()).filter(r => r);
                      setProfile(p => ({ 
                        ...p, 
                        emailPreferences: { 
                          ...p.emailPreferences, 
                          preferredRoles: roles 
                        } 
                      }));
                    }}
                    onBlur={() => {
                      fetch(`${API}/user/email-preferences`, {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        credentials: "include",
                        body: JSON.stringify({ 
                          ...profile.emailPreferences,
                          preferredRoles: profile.emailPreferences?.preferredRoles || []
                        })
                      });
                    }}
                    placeholder="e.g., Software Engineer, Data Scientist, Product Manager"
                    className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white"
                  />
                </div>
              )}
            </div>
          </div>
        );
      case "password":
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Change Password</h3>
            <p className="text-white/60 text-sm">Update your password to keep your account secure</p>

            <div className="space-y-4 max-w-md">
              <div>
                <label className="block text-sm text-white/70 mb-1">Current Password</label>
                <input 
                  type="password"
                  value={passwordData.currentPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="Enter current password"
                />
              </div>
              <div>
                <label className="block text-sm text-white/70 mb-1">New Password</label>
                <input 
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="Enter new password"
                />
              </div>
              <div>
                <label className="block text-sm text-white/70 mb-1">Confirm New Password</label>
                <input 
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-black/30 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="Confirm new password"
                />
              </div>
              <button
                onClick={async () => {
                  if (passwordData.newPassword !== passwordData.confirmPassword) {
                    alert("Passwords do not match");
                    return;
                  }
                  setLoading(true);
                  try {
                    const res = await fetch(`${API}/user/password`, {
                      method: "PUT",
                      headers: { "Content-Type": "application/json" },
                      credentials: "include",
                      body: JSON.stringify(passwordData)
                    });
                    const data = await res.json();
                    if (res.ok) {
                      alert("Password updated successfully!");
                      setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
                    } else {
                      alert(data.error || "Failed to update password");
                    }
                  } catch (err) {
                    alert("Error updating password");
                  } finally {
                    setLoading(false);
                  }
                }}
                disabled={loading}
                className="rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-semibold px-5 py-2.5 disabled:opacity-50"
              >
                {loading ? "Updating..." : "Update Password"}
              </button>
            </div>
          </div>
        );
      case "billing":
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold">Subscription & Billing</h3>
            <p className="text-white/60 text-sm">Manage your subscription plan and payment information</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className={`p-6 rounded-xl border ${profile.subscription?.planType === 'free' ? 'border-emerald-500/50 bg-emerald-500/10' : 'border-white/10 bg-black/30'}`}>
                <div className="text-sm text-white/60 mb-1">Current Plan</div>
                <div className="text-2xl font-bold capitalize">{profile.subscription?.planType || 'Free'}</div>
                <div className="text-sm text-white/60 mt-2">
                  {profile.subscription?.planType === 'free' && "Basic features"}
                  {profile.subscription?.planType === 'premium' && "All features"}
                  {profile.subscription?.planType === 'enterprise' && "Enterprise features"}
                </div>
              </div>
              <div className="p-6 rounded-xl border border-white/10 bg-black/30">
                <div className="text-sm text-white/60 mb-1">Status</div>
                <div className={`text-lg font-semibold ${profile.subscription?.isPremium ? 'text-emerald-400' : 'text-white/60'}`}>
                  {profile.subscription?.isPremium ? 'Active' : 'Free'}
                </div>
              </div>
              {profile.subscription?.currentPeriodEnd && (
                <div className="p-6 rounded-xl border border-white/10 bg-black/30">
                  <div className="text-sm text-white/60 mb-1">Renews On</div>
                  <div className="text-lg font-semibold">
                    {new Date(profile.subscription.currentPeriodEnd).toLocaleDateString()}
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 rounded-xl border border-white/10 bg-black/30">
              <h4 className="font-semibold mb-4">Upgrade Plans</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 rounded-lg border border-white/10">
                  <div>
                    <div className="font-semibold">Premium Plan</div>
                    <div className="text-sm text-white/60">$29/month - Advanced features, AI coaching, priority support</div>
                  </div>
                  <button
                    onClick={() => {
                      fetch(`${API}/user/billing`, {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        credentials: "include",
                        body: JSON.stringify({ planType: 'premium' })
                      }).then(() => {
                        setProfile(p => ({
                          ...p,
                          subscription: { ...p.subscription, planType: 'premium', isPremium: true }
                        }));
                      });
                    }}
                    className="px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-semibold text-sm"
                  >
                    Upgrade
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg border border-white/10">
                  <div>
                    <div className="font-semibold">Enterprise Plan</div>
                    <div className="text-sm text-white/60">Custom pricing - For teams and organizations</div>
                  </div>
                  <button
                    onClick={() => {
                      fetch(`${API}/user/billing`, {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        credentials: "include",
                        body: JSON.stringify({ planType: 'enterprise' })
                      }).then(() => {
                        setProfile(p => ({
                          ...p,
                          subscription: { ...p.subscription, planType: 'enterprise', isPremium: true }
                        }));
                      });
                    }}
                    className="px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-semibold text-sm"
                  >
                    Contact Sales
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      case "faq":
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold mb-6">Frequently Asked Questions</h3>
            {[
              {
                q: "How does the AI interview coach work?",
                a: "Our AI interview coach uses machine learning to analyze your responses, provide real-time feedback, and adapt questions to your skill level. It evaluates your technical knowledge, communication skills, and problem-solving approach, then offers personalized recommendations for improvement."
              },
              {
                q: "Can I practice interviews for specific companies or roles?",
                a: "Yes! You can select role-specific tracks (Software Engineer, Data Scientist, Product Manager, etc.) and practice questions tailored to companies like Google, Meta, Microsoft, and Amazon. Each track includes questions typical of those companies' interview processes."
              },
              {
                q: "How does the resume analysis feature work?",
                a: "Upload your resume (PDF, DOC, or DOCX), and our AI automatically extracts information like skills, experience, and education. It then analyzes your resume against industry standards and provides critical, urgent, and optional improvement suggestions with specific recommendations."
              },
              {
                q: "What are the different subscription plans?",
                a: "We offer three plans: Free (basic features), Premium ($29/month - advanced AI coaching, unlimited practice, priority support), and Enterprise (custom pricing for teams). Premium includes advanced analytics, personalized study plans, and AI-powered resume optimization."
              },
              {
                q: "How do I change my password?",
                a: "Go to your Account Dashboard, click on the 'Password' tab, enter your current password, and then your new password twice. Click 'Update Password' to save the changes. Make sure your new password is at least 6 characters long."
              },
              {
                q: "Can I get job alerts based on my location?",
                a: "Yes! In the Email Preferences tab, enable 'Job Alerts by Location' and specify your preferred locations. You'll receive email notifications when relevant jobs matching your skills are posted in those areas, including remote opportunities."
              },
              {
                q: "How accurate is the AI feedback?",
                a: "Our AI system is trained on thousands of successful interviews and constantly learns from feedback. It evaluates multiple factors including technical accuracy, communication clarity, and problem-solving approach. While not a replacement for human interviewers, it provides consistent, objective feedback to help you improve."
              },
              {
                q: "Can I upload my resume multiple times?",
                a: "Yes, you can upload and re-analyze your resume as many times as needed. Each time you upload a new version, the AI re-parses the content and provides updated improvement suggestions based on the latest version."
              },
              {
                q: "What file formats are supported for resume uploads?",
                a: "We support PDF, DOC, and DOCX formats for resume uploads. PDF is recommended for best parsing accuracy. The file size limit is 10MB per upload."
              },
              {
                q: "How do I cancel my premium subscription?",
                a: "You can cancel your subscription at any time from the Billing tab in your dashboard. Your premium features will remain active until the end of your billing period, after which you'll be moved to the free plan."
              },
              {
                q: "Does the platform support mock interviews with real people?",
                a: "Currently, our AI coach provides automated mock interviews. We're working on adding peer-to-peer mock interview features where you can practice with other users and exchange feedback. This feature will be available to Premium subscribers first."
              },
              {
                q: "How are my resume improvements prioritized?",
                a: "Improvements are categorized as: Critical (must fix immediately - missing contact info, etc.), Urgent (high priority - incomplete sections, weak descriptions), and Optional (enhancements that could improve your chances - portfolio links, certifications). Address them in order of priority for best results."
              }
            ].map((faq, idx) => (
              <FAQItem key={idx} question={faq.q} answer={faq.a} />
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <TopBar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-6 sm:p-8">
          <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 pointer-events-none" />
          <h1 className="relative text-2xl font-bold">Account Management</h1>

          <div className="relative mt-6 flex flex-wrap gap-2 border-b border-white/10 pb-3">
            {[
              { id: "contact", label: "Contact Info" },
              { id: "email", label: "Email Preferences" },
              { id: "password", label: "Password" },
              { id: "billing", label: "Billing" },
              { id: "faq", label: "FAQ" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-full text-sm transition border ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-black border-transparent"
                    : "bg-white/0 hover:bg-white/5 text-white/70 border-white/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative mt-6">
            <div className="rounded-2xl border border-white/10 bg-black/30 p-6">
              {renderTab()}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-white/10 bg-black/30 overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition"
      >
        <span className="font-semibold text-left">{question}</span>
        {open ? <ChevronUp className="w-5 h-5 flex-shrink-0" /> : <ChevronDown className="w-5 h-5 flex-shrink-0" />}
      </button>
      {open && (
        <div className="px-4 pb-4 text-white/70 text-sm leading-relaxed">
          {answer}
        </div>
      )}
    </div>
  );
}
