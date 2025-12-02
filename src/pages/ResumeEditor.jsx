import React, { useEffect, useState } from "react";
import TopBar from "../components/TopBar";
import Footer from "../components/Footer";
import { Home, FileText, User, Bot, Bell, Settings, LogOut, Menu, Trash2, AlertCircle, XCircle, CheckCircle, Download, Edit2, MessageSquare, RotateCcw } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ResumeEditor() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState("resume");
  const [profile, setProfile] = useState({ name: "", email: "", resumeUrl: "", resumeData: null, resumeImprovements: [] });
  const [resumeData, setResumeData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    otherLink: "",
    summary: "",
    skills: {
      frontend: [],
      cms: [],
      wordpress: [],
      backend: [],
      databases: [],
      languages: [],
      tools: []
    },
    education: [],
    certifications: [],
    experience: []
  });
  const API = "http://localhost:5000";

  useEffect(() => {
    fetch(`${API}/user/me`, { credentials: "include" })
      .then(r => r.json())
      .then(d => {
        if (d.user) {
          setProfile(d.user);
          if (d.user.resumeData) {
            setResumeData(d.user.resumeData);
          }
          if (d.user.resumeImprovements) {
            setProfile(p => ({ ...p, resumeImprovements: d.user.resumeImprovements }));
          }
        }
      });
  }, []);

  const getImprovementCounts = () => {
    const improvements = profile.resumeImprovements || [];
    return {
      urgent: improvements.filter(i => i.type === 'urgent').length,
      critical: improvements.filter(i => i.type === 'critical').length,
      optional: improvements.filter(i => i.type === 'optional').length
    };
  };

  const counts = getImprovementCounts();

  const saveResumeData = async () => {
    try {
      await fetch(`${API}/resume/data`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(resumeData)
      });
      alert("Resume saved successfully!");
    } catch (err) {
      alert("Failed to save resume");
    }
  };

  const addSkill = (category) => {
    const skill = prompt("Enter skill name:");
    if (skill && skill.trim()) {
      setResumeData(prev => ({
        ...prev,
        skills: {
          ...prev.skills,
          [category]: [...(prev.skills[category] || []), skill.trim()]
        }
      }));
    }
  };

  const removeSkill = (category, index) => {
    setResumeData(prev => ({
      ...prev,
      skills: {
        ...prev.skills,
        [category]: prev.skills[category].filter((_, i) => i !== index)
      }
    }));
  };

  const addSection = (section) => {
    if (section === 'education') {
      setResumeData(prev => ({
        ...prev,
        education: [...(prev.education || []), { degree: "", institution: "", year: "", gpa: "", achievements: [], coursework: [] }]
      }));
    } else if (section === 'certification') {
      setResumeData(prev => ({
        ...prev,
        certifications: [...(prev.certifications || []), { name: "", link: "" }]
      }));
    } else if (section === 'experience') {
      setResumeData(prev => ({
        ...prev,
        experience: [...(prev.experience || []), { title: "", company: "", duration: "", location: "", description: "", bullets: [] }]
      }));
    }
  };

  const getExperienceFixes = (expIndex) => {
    const improvements = profile.resumeImprovements || [];
    return {
      urgent: improvements.filter(i => i.category === 'Experience' && i.issue.includes(`#${expIndex + 1}`) && i.type === 'urgent').length,
      critical: improvements.filter(i => i.category === 'Experience' && i.issue.includes(`#${expIndex + 1}`) && i.type === 'critical').length,
      optional: improvements.filter(i => i.category === 'Experience' && i.issue.includes(`#${expIndex + 1}`) && i.type === 'optional').length
    };
  };

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Left Sidebar */}
      <div className={`${sidebarOpen ? 'w-16' : 'w-0'} transition-all duration-300 bg-black/50 border-r border-white/10 flex flex-col items-center py-4 overflow-hidden`}>
        <button onClick={() => navigate("/")} className={`w-10 h-10 mb-4 flex items-center justify-center hover:bg-white/10 ${activeSection === 'home' ? 'bg-emerald-500/20' : ''}`} style={{ borderRadius: 0 }}>
          <Home className="w-5 h-5" />
        </button>
        <button onClick={() => setActiveSection("resume")} className={`w-10 h-10 mb-4 flex items-center justify-center hover:bg-white/10 ${activeSection === 'resume' ? 'bg-emerald-500/20' : ''}`} style={{ borderRadius: 0 }}>
          <FileText className="w-5 h-5" />
        </button>
        <button onClick={() => navigate("/applicant/dashboard")} className={`w-10 h-10 mb-4 flex items-center justify-center hover:bg-white/10 ${activeSection === 'profile' ? 'bg-emerald-500/20' : ''}`} style={{ borderRadius: 0 }}>
          <User className="w-5 h-5" />
        </button>
        <button className="w-10 h-10 mb-4 flex items-center justify-center hover:bg-white/10" style={{ borderRadius: 0 }}>
          <Bot className="w-5 h-5" />
        </button>
        <button className="w-10 h-10 mb-4 flex items-center justify-center hover:bg-white/10" style={{ borderRadius: 0 }}>
          <Bell className="w-5 h-5" />
        </button>
        <button className="w-10 h-10 mb-4 flex items-center justify-center hover:bg-white/10" style={{ borderRadius: 0 }}>
          <Settings className="w-5 h-5" />
        </button>
        <div className="mt-auto">
          <button onClick={async () => { await fetch(`${API}/auth/logout`, { method: 'POST', credentials: 'include' }); window.location.href = '/'; }} className="w-10 h-10 flex items-center justify-center hover:bg-white/10" style={{ borderRadius: 0 }}>
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="bg-black/50 border-b border-white/10 p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-4">
              <span className="text-lg font-bold">RESUME</span>
              <span className="text-white/70">{profile.name || "Your"} Resume</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/20 border border-emerald-500/50" style={{ borderRadius: 0 }}>
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span className="text-sm">SATISFACTORY</span>
              </div>
              <button className="px-3 py-1 bg-white text-black text-sm hover:bg-white/90" style={{ borderRadius: 0 }}>View Full Report</button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button className="px-3 py-1.5 bg-white text-emerald-600 text-sm hover:bg-white/90" style={{ borderRadius: 0 }}>
                <MessageSquare className="w-4 h-4 inline mr-1" />
                Feedback
              </button>
              <button className="px-3 py-1.5 bg-white text-emerald-600 text-sm hover:bg-white/90" style={{ borderRadius: 0 }}>
                <Edit2 className="w-4 h-4 inline mr-1" />
                Edit Resume Info
              </button>
              <button className="px-3 py-1.5 bg-white text-emerald-600 text-sm hover:bg-white/90" style={{ borderRadius: 0 }}>
                <Download className="w-4 h-4 inline mr-1" />
                Export
              </button>
              <button className="px-3 py-1.5 bg-white text-red-600 text-sm hover:bg-white/90" style={{ borderRadius: 0 }}>
                <Trash2 className="w-4 h-4 inline mr-1" />
                Delete
              </button>
              <button 
                onClick={async () => {
                  const res = await fetch(`${API}/resume/analyze`, { method: "POST", credentials: "include" });
                  const data = await res.json();
                  if (data.improvements) {
                    setProfile(p => ({ ...p, resumeImprovements: data.improvements }));
                    alert(`Re-analyzed! Found ${data.improvements.length} improvements.`);
                  }
                }}
                className="px-3 py-1.5 bg-emerald-500 text-white text-sm hover:bg-emerald-600" style={{ borderRadius: 0 }}
              >
                <RotateCcw className="w-4 h-4 inline mr-1" />
                Re-Analyze
              </button>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="text-red-400">{counts.urgent} URGENT FIX</span>
              <span className="text-yellow-400">{counts.critical} CRITICAL FIX</span>
              <span className="text-blue-400">{counts.optional} OPTIONAL FIX</span>
              <span className="text-white/60">1 credit available</span>
            </div>
          </div>
        </div>

        {/* Resume Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-black">
          <div className="max-w-5xl mx-auto space-y-6">
            {/* Contact Information */}
            <div className="bg-black/30 border border-white/10 p-6" style={{ borderRadius: 0 }}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">{resumeData.name || "Your Name"}</h2>
                <div className="flex items-center gap-2">
                  <Menu className="w-4 h-4 text-white/40 cursor-move" />
                  <Trash2 className="w-4 h-4 text-white/40 hover:text-red-400 cursor-pointer" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-white/70 mb-1">Email</label>
                  <input 
                    value={resumeData.email || ""} 
                    onChange={(e) => setResumeData({ ...resumeData, email: e.target.value })}
                    className="w-full px-3 py-2 bg-black/50 border border-white/10 text-white" 
                    style={{ borderRadius: 0 }}
                  />
                </div>
                <div>
                  <label className="block text-sm text-white/70 mb-1">Phone</label>
                  <input 
                    value={resumeData.phone || ""} 
                    onChange={(e) => setResumeData({ ...resumeData, phone: e.target.value })}
                    className="w-full px-3 py-2 bg-black/50 border border-white/10 text-white" 
                    style={{ borderRadius: 0 }}
                  />
                </div>
                <div>
                  <label className="block text-sm text-white/70 mb-1">Location</label>
                  <input 
                    value={resumeData.location || ""} 
                    onChange={(e) => setResumeData({ ...resumeData, location: e.target.value })}
                    className="w-full px-3 py-2 bg-black/50 border border-white/10 text-white" 
                    style={{ borderRadius: 0 }}
                  />
                </div>
                <div>
                  <label className="block text-sm text-white/70 mb-1">LinkedIn URL</label>
                  <input 
                    value={resumeData.linkedin || ""} 
                    onChange={(e) => setResumeData({ ...resumeData, linkedin: e.target.value })}
                    className="w-full px-3 py-2 bg-black/50 border border-white/10 text-white" 
                    style={{ borderRadius: 0 }}
                  />
                </div>
                <div>
                  <label className="block text-sm text-white/70 mb-1">GitHub URL</label>
                  <input 
                    value={resumeData.github || ""} 
                    onChange={(e) => setResumeData({ ...resumeData, github: e.target.value })}
                    placeholder="GitHub URL, e.g. www.github.com/your-..."
                    className="w-full px-3 py-2 bg-black/50 border border-white/10 text-white" 
                    style={{ borderRadius: 0 }}
                  />
                </div>
                <div>
                  <label className="block text-sm text-white/70 mb-1">Other Link</label>
                  <input 
                    value={resumeData.otherLink || ""} 
                    onChange={(e) => setResumeData({ ...resumeData, otherLink: e.target.value })}
                    placeholder="Other URL, e.g. www.your-site.com..."
                    className="w-full px-3 py-2 bg-black/50 border border-white/10 text-white" 
                    style={{ borderRadius: 0 }}
                  />
                </div>
              </div>
            </div>

            {/* Professional Summary */}
            <div className="bg-black/30 border border-white/10 p-6" style={{ borderRadius: 0 }}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Professional Summary</h2>
                <div className="flex items-center gap-2">
                  <Menu className="w-4 h-4 text-white/40 cursor-move" />
                  <Trash2 className="w-4 h-4 text-white/40 hover:text-red-400 cursor-pointer" />
                </div>
              </div>
              <textarea 
                value={resumeData.summary || ""} 
                onChange={(e) => setResumeData({ ...resumeData, summary: e.target.value })}
                rows={4}
                className="w-full px-3 py-2 bg-black/50 border border-white/10 text-white" 
                style={{ borderRadius: 0 }}
              />
            </div>

            {/* Technical Skills */}
            <div className="bg-black/30 border border-white/10 p-6" style={{ borderRadius: 0 }}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Technical Skills</h2>
                <div className="flex items-center gap-2">
                  <Menu className="w-4 h-4 text-white/40 cursor-move" />
                  <Trash2 className="w-4 h-4 text-white/40 hover:text-red-400 cursor-pointer" />
                </div>
              </div>
              
              {["frontend", "cms", "wordpress", "backend", "databases", "languages", "tools"].map((cat) => (
                <div key={cat} className="mb-4">
                  <div className="font-semibold mb-2 capitalize">{cat === 'cms' ? 'CMS Platforms' : cat === 'wordpress' ? 'WordPress Development' : cat === 'frontend' ? 'Front-End Development' : cat === 'backend' ? 'Backend Technologies' : cat.replace(/([A-Z])/g, ' $1')}</div>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {(resumeData.skills?.[cat] || []).map((skill, idx) => (
                      <span key={idx} className="px-3 py-1 bg-white/10 border border-white/10 flex items-center gap-2" style={{ borderRadius: 0 }}>
                        {skill}
                        <button onClick={() => removeSkill(cat, idx)} className="text-white/60 hover:text-white">
                          <XCircle className="w-4 h-4" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <input
                    type="text"
                    placeholder="Add skill..."
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && e.target.value.trim()) {
                        addSkill(cat);
                        e.target.value = '';
                      }
                    }}
                    className="px-3 py-2 bg-black/50 border border-white/10 text-white text-sm" 
                    style={{ borderRadius: 0 }}
                  />
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="bg-black/30 border border-white/10 p-6" style={{ borderRadius: 0 }}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Education</h2>
                <div className="flex items-center gap-2">
                  <Menu className="w-4 h-4 text-white/40 cursor-move" />
                  <Trash2 className="w-4 h-4 text-white/40 hover:text-red-400 cursor-pointer" />
                </div>
              </div>
              
              {(resumeData.education || []).map((edu, idx) => (
                <div key={idx} className="mb-4 p-4 bg-black/50 border border-white/10">
                  <div className="grid grid-cols-2 gap-4 mb-2">
                    <input value={edu.degree || ""} onChange={(e) => {
                      const newEdu = [...(resumeData.education || [])];
                      newEdu[idx] = { ...edu, degree: e.target.value };
                      setResumeData({ ...resumeData, education: newEdu });
                    }} placeholder="Degree" className="px-3 py-2 bg-black border border-white/10 text-white" style={{ borderRadius: 0 }} />
                    <input value={edu.institution || ""} onChange={(e) => {
                      const newEdu = [...(resumeData.education || [])];
                      newEdu[idx] = { ...edu, institution: e.target.value };
                      setResumeData({ ...resumeData, education: newEdu });
                    }} placeholder="Institution" className="px-3 py-2 bg-black border border-white/10 text-white" style={{ borderRadius: 0 }} />
                  </div>
                  <div className="grid grid-cols-3 gap-4 mb-2">
                    <input value={edu.year || ""} onChange={(e) => {
                      const newEdu = [...(resumeData.education || [])];
                      newEdu[idx] = { ...edu, year: e.target.value };
                      setResumeData({ ...resumeData, education: newEdu });
                    }} placeholder="Year" className="px-3 py-2 bg-black border border-white/10 text-white" style={{ borderRadius: 0 }} />
                    <input value={edu.gpa || ""} onChange={(e) => {
                      const newEdu = [...(resumeData.education || [])];
                      newEdu[idx] = { ...edu, gpa: e.target.value };
                      setResumeData({ ...resumeData, education: newEdu });
                    }} placeholder="GPA" className="px-3 py-2 bg-black border border-white/10 text-white" style={{ borderRadius: 0 }} />
                    <input value={edu.location || ""} onChange={(e) => {
                      const newEdu = [...(resumeData.education || [])];
                      newEdu[idx] = { ...edu, location: e.target.value };
                      setResumeData({ ...resumeData, education: newEdu });
                    }} placeholder="Location" className="px-3 py-2 bg-black border border-white/10 text-white" style={{ borderRadius: 0 }} />
                  </div>
                  <button className="text-sm text-emerald-400 hover:text-emerald-300 mt-2" style={{ borderRadius: 0 }}>Add Achievement...</button>
                  <button className="text-sm text-emerald-400 hover:text-emerald-300 mt-2 ml-4" style={{ borderRadius: 0 }}>Add Coursework...</button>
                </div>
              ))}
              <button onClick={() => addSection('education')} className="mt-2 px-3 py-2 bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 hover:bg-emerald-500/30" style={{ borderRadius: 0 }}>
                + Add Education
              </button>
            </div>

            {/* Certifications */}
            <div className="bg-black/30 border border-white/10 p-6" style={{ borderRadius: 0 }}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Certifications</h2>
                <div className="flex items-center gap-2">
                  <Menu className="w-4 h-4 text-white/40 cursor-move" />
                  <Trash2 className="w-4 h-4 text-white/40 hover:text-red-400 cursor-pointer" />
                </div>
              </div>
              
              {(resumeData.certifications || []).map((cert, idx) => (
                <div key={idx} className="mb-4 p-4 bg-black/50 border border-white/10">
                  <div className="grid grid-cols-2 gap-4">
                    <input value={cert.name || cert} onChange={(e) => {
                      const newCerts = [...(resumeData.certifications || [])];
                      if (typeof cert === 'string') {
                        newCerts[idx] = e.target.value;
                      } else {
                        newCerts[idx] = { ...cert, name: e.target.value };
                      }
                      setResumeData({ ...resumeData, certifications: newCerts });
                    }} placeholder="Certification Name" className="px-3 py-2 bg-black border border-white/10 text-white" style={{ borderRadius: 0 }} />
                    <input value={typeof cert === 'object' ? cert.link || "" : ""} onChange={(e) => {
                      const newCerts = [...(resumeData.certifications || [])];
                      if (typeof cert === 'string') {
                        newCerts[idx] = { name: cert, link: e.target.value };
                      } else {
                        newCerts[idx] = { ...cert, link: e.target.value };
                      }
                      setResumeData({ ...resumeData, certifications: newCerts });
                    }} placeholder="Verification Link" className="px-3 py-2 bg-black border border-white/10 text-white" style={{ borderRadius: 0 }} />
                  </div>
                </div>
              ))}
              <button onClick={() => addSection('certification')} className="mt-2 px-3 py-2 bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 hover:bg-emerald-500/30" style={{ borderRadius: 0 }}>
                + Add Certification
              </button>
            </div>

            {/* Professional Experience */}
            <div className="bg-black/30 border border-white/10 p-6" style={{ borderRadius: 0 }}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Professional Experience</h2>
                <div className="flex items-center gap-2">
                  <Menu className="w-4 h-4 text-white/40 cursor-move" />
                  <Trash2 className="w-4 h-4 text-white/40 hover:text-red-400 cursor-pointer" />
                </div>
              </div>
              
              {(resumeData.experience || []).map((exp, idx) => {
                const fixes = getExperienceFixes(idx);
                return (
                  <div key={idx} className="mb-4 p-4 bg-black/50 border border-white/10">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="grid grid-cols-2 gap-4 mb-2">
                          <input value={exp.title || ""} onChange={(e) => {
                            const newExp = [...(resumeData.experience || [])];
                            newExp[idx] = { ...exp, title: e.target.value };
                            setResumeData({ ...resumeData, experience: newExp });
                          }} placeholder="Job Title" className="px-3 py-2 bg-black border border-white/10 text-white" style={{ borderRadius: 0 }} />
                          <input value={exp.company || ""} onChange={(e) => {
                            const newExp = [...(resumeData.experience || [])];
                            newExp[idx] = { ...exp, company: e.target.value };
                            setResumeData({ ...resumeData, experience: newExp });
                          }} placeholder="Company" className="px-3 py-2 bg-black border border-white/10 text-white" style={{ borderRadius: 0 }} />
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-2">
                          <input value={exp.duration || ""} onChange={(e) => {
                            const newExp = [...(resumeData.experience || [])];
                            newExp[idx] = { ...exp, duration: e.target.value };
                            setResumeData({ ...resumeData, experience: newExp });
                          }} placeholder="Duration" className="px-3 py-2 bg-black border border-white/10 text-white" style={{ borderRadius: 0 }} />
                          <input value={exp.location || ""} onChange={(e) => {
                            const newExp = [...(resumeData.experience || [])];
                            newExp[idx] = { ...exp, location: e.target.value };
                            setResumeData({ ...resumeData, experience: newExp });
                          }} placeholder="Location" className="px-3 py-2 bg-black border border-white/10 text-white" style={{ borderRadius: 0 }} />
                        </div>
                        <textarea value={exp.description || ""} onChange={(e) => {
                          const newExp = [...(resumeData.experience || [])];
                          newExp[idx] = { ...exp, description: e.target.value };
                          setResumeData({ ...resumeData, experience: newExp });
                        }} placeholder="Job description and achievements" rows={4} className="w-full px-3 py-2 bg-black border border-white/10 text-white" style={{ borderRadius: 0 }} />
                      </div>
                      <div className="ml-4 flex flex-col items-end gap-2">
                        {fixes.urgent > 0 && <span className="text-xs text-red-400">{fixes.urgent} Urgent</span>}
                        {fixes.critical > 0 && <span className="text-xs text-yellow-400">{fixes.critical} Critical</span>}
                        {fixes.optional > 0 && <span className="text-xs text-blue-400">{fixes.optional} Optional</span>}
                        {(fixes.urgent > 0 || fixes.critical > 0 || fixes.optional > 0) && (
                          <button className="px-2 py-1 bg-emerald-500 text-white text-xs hover:bg-emerald-600" style={{ borderRadius: 0 }}>FIX</button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
              <button onClick={() => addSection('experience')} className="mt-2 px-3 py-2 bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 hover:bg-emerald-500/30" style={{ borderRadius: 0 }}>
                + Add Experience
              </button>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button onClick={saveResumeData} className="px-6 py-2 bg-emerald-500 text-white hover:bg-emerald-600" style={{ borderRadius: 0 }}>
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

