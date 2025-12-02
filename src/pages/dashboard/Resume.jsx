import React, { useEffect, useState } from "react";
import { X, Star, MessageSquare, Edit2, Download, Trash2, RotateCcw, AlertCircle, XCircle, CheckCircle, Menu, Info } from "lucide-react";

export default function ResumePage() {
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
    skills: { frontend: [], cms: [], wordpress: [], backend: [], databases: [], languages: [], tools: [] },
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
          if (d.user.resumeData) setResumeData(d.user.resumeData);
          if (d.user.resumeImprovements) setProfile(p => ({ ...p, resumeImprovements: d.user.resumeImprovements }));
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

  const saveResume = async () => {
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

  const reAnalyze = async () => {
    const res = await fetch(`${API}/resume/analyze`, { method: "POST", credentials: "include" });
    const data = await res.json();
    if (data.improvements) {
      setProfile(p => ({ ...p, resumeImprovements: data.improvements }));
      alert(`Re-analyzed! Found ${data.improvements.length} improvements.`);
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

  return (
    <div className="bg-white text-black min-h-full">
      {/* Top Bar */}
      <div className="border-b border-gray-200 p-4 bg-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <button className="p-1 hover:bg-gray-100">
              <X className="w-5 h-5" />
            </button>
            <button className="p-1 hover:bg-gray-100">
              <Star className="w-5 h-5" />
            </button>
            <span className="ml-4 font-semibold">{profile.name || "Your"} Resume - {resumeData.skills?.frontend?.[0] || "Software Engineer"}</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 bg-emerald-500 text-white hover:bg-emerald-600 flex items-center gap-2" style={{ borderRadius: 0 }}>
              <MessageSquare className="w-4 h-4" />
              Feedback
            </button>
            <label className="px-3 py-1.5 bg-emerald-500 text-white hover:bg-emerald-600 flex items-center gap-2 cursor-pointer" style={{ borderRadius: 0 }}>
              <Edit2 className="w-4 h-4" />
              <input type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                if (!file.type.includes('pdf') && !file.type.includes('word') && !file.name.endsWith('.pdf') && !file.name.endsWith('.doc') && !file.name.endsWith('.docx')) {
                  alert('Please upload a PDF or Word document');
                  return;
                }
                try {
                  // Upload resume first - create new FormData
                  const uploadFd = new FormData();
                  uploadFd.append('resume', file);
                  const uploadRes = await fetch(`${API}/user/resume`, {
                    method: 'POST',
                    credentials: 'include',
                    body: uploadFd
                  });
                  if (!uploadRes.ok) throw new Error('Failed to upload resume');
                  
                  // Parse resume - create new FormData with the same file
                  const parseFd = new FormData();
                  parseFd.append('resume', file);
                  const parseRes = await fetch(`${API}/resume/parse`, {
                    method: 'POST',
                    credentials: 'include',
                    body: parseFd
                  });
                  const parseData = await parseRes.json();
                  if (parseData.success && parseData.data) {
                    setResumeData(parseData.data);
                    setProfile(p => ({ ...p, resumeData: parseData.data, resumeUrl: parseData.resumeUrl }));
                    alert('Resume uploaded and parsed successfully!');
                  } else if (parseData.resumeData) {
                    setResumeData(parseData.resumeData);
                    setProfile(p => ({ ...p, resumeData: parseData.resumeData }));
                    alert('Resume uploaded and parsed successfully!');
                  } else {
                    alert('Resume uploaded, but parsing failed. Please try re-analyzing.');
                  }
                } catch (err) {
                  alert('Failed to upload or parse resume: ' + err.message);
                }
              }} />
              Upload Resume
            </label>
            <button className="px-3 py-1.5 bg-emerald-500 text-white hover:bg-emerald-600 flex items-center gap-2" style={{ borderRadius: 0 }}>
              <Download className="w-4 h-4" />
              Export
            </button>
            <button className="px-3 py-1.5 bg-red-500 text-white hover:bg-red-600 flex items-center gap-2" style={{ borderRadius: 0 }}>
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          </div>
        </div>

        {/* Analysis Summary */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-emerald-100 flex items-center justify-center rounded-lg">
                <span className="text-3xl font-bold text-emerald-600">C</span>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-700 font-semibold" style={{ borderRadius: 0 }}>SATISFACTORY</span>
                  <Info className="w-4 h-4 text-gray-500" />
                </div>
                <button className="text-emerald-600 hover:text-emerald-700 text-sm">View Full Report &gt;</button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="px-3 py-1.5 bg-pink-100 text-pink-700 font-semibold" style={{ borderRadius: 0 }}>{counts.urgent} URGENT FIX</div>
              <div className="px-3 py-1.5 bg-yellow-100 text-yellow-700 font-semibold" style={{ borderRadius: 0 }}>{counts.critical} CRITICAL FIX</div>
              <div className="px-3 py-1.5 bg-blue-100 text-blue-700 font-semibold" style={{ borderRadius: 0 }}>{counts.optional} OPTIONAL FIX</div>
            </div>
            <button onClick={reAnalyze} className="px-4 py-2 bg-black text-white hover:bg-gray-800" style={{ borderRadius: 0 }}>
              <RotateCcw className="w-4 h-4 inline mr-2" />
              Re-Analyze
            </button>
            <div className="text-sm text-gray-600">
              Last updated 41 days ago
            </div>
            <div className="px-3 py-1 bg-emerald-100 text-emerald-700 font-semibold" style={{ borderRadius: 0 }}>
              1 credit available <Info className="w-3 h-3 inline" />
            </div>
          </div>
        </div>
      </div>

      {/* Resume Content - White Background like Word Doc */}
      <div className="bg-white p-8 max-w-4xl mx-auto" style={{ minHeight: "800px" }}>
        {/* Name */}
        <h1 className="text-4xl font-bold mb-4">{resumeData.name || profile.name || "Your Name"}</h1>

        {/* Contact Info */}
        <div className="mb-6 space-y-1">
          <div className="flex items-center gap-2 text-gray-700">
            <span className="font-semibold">Email:</span>
            <input
              value={resumeData.email || profile.email || ""}
              onChange={(e) => setResumeData({ ...resumeData, email: e.target.value })}
              className="flex-1 border-b border-gray-300 focus:border-emerald-500 focus:outline-none px-2 py-1"
              placeholder="your.email@example.com"
            />
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <span className="font-semibold">Phone:</span>
            <input
              value={resumeData.phone || ""}
              onChange={(e) => setResumeData({ ...resumeData, phone: e.target.value })}
              className="flex-1 border-b border-gray-300 focus:border-emerald-500 focus:outline-none px-2 py-1"
              placeholder="+1-XXX-XXX-XXXX"
            />
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <span className="font-semibold">Location:</span>
            <input
              value={resumeData.location || ""}
              onChange={(e) => setResumeData({ ...resumeData, location: e.target.value })}
              className="flex-1 border-b border-gray-300 focus:border-emerald-500 focus:outline-none px-2 py-1"
              placeholder="City, State"
            />
          </div>
        </div>

        {/* Links */}
        <div className="mb-6 grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-1">LinkedIn</label>
            <input
              value={resumeData.linkedin || ""}
              onChange={(e) => setResumeData({ ...resumeData, linkedin: e.target.value })}
              className="w-full border border-gray-300 px-3 py-2 focus:border-emerald-500 focus:outline-none"
              placeholder="LinkedIn URL"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">GitHub</label>
            <input
              value={resumeData.github || ""}
              onChange={(e) => setResumeData({ ...resumeData, github: e.target.value })}
              className="w-full border border-gray-300 px-3 py-2 focus:border-emerald-500 focus:outline-none"
              placeholder="GitHub URL"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Other Link</label>
            <input
              value={resumeData.otherLink || ""}
              onChange={(e) => setResumeData({ ...resumeData, otherLink: e.target.value })}
              className="w-full border border-gray-300 px-3 py-2 focus:border-emerald-500 focus:outline-none"
              placeholder="Other URL"
            />
          </div>
        </div>

        {/* Professional Summary */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-bold">Professional Summary</h2>
            <div className="flex items-center gap-2">
              <Menu className="w-4 h-4 text-gray-400 cursor-move" />
              <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-500 cursor-pointer" />
            </div>
          </div>
          <textarea
            value={resumeData.summary || ""}
            onChange={(e) => setResumeData({ ...resumeData, summary: e.target.value })}
            rows={4}
            className="w-full border border-gray-300 px-3 py-2 focus:border-emerald-500 focus:outline-none"
            placeholder="Write your professional summary here..."
          />
        </div>

        {/* Technical Skills */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-bold">Technical Skills</h2>
            <div className="flex items-center gap-2">
              <Menu className="w-4 h-4 text-gray-400 cursor-move" />
              <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-500 cursor-pointer" />
            </div>
          </div>
          
          {["frontend", "cms", "wordpress", "backend", "databases", "languages", "tools"].map((cat) => (
            <div key={cat} className="mb-4">
              <div className="font-semibold mb-2 capitalize">{cat === 'cms' ? 'CMS Platforms' : cat === 'wordpress' ? 'WordPress Development' : cat === 'frontend' ? 'Front-End Development' : cat === 'backend' ? 'Backend Technologies' : cat}</div>
              <div className="flex flex-wrap gap-2 mb-2">
                {(resumeData.skills?.[cat] || []).map((skill, idx) => (
                  <span key={idx} className="px-3 py-1 bg-gray-100 border border-gray-300 flex items-center gap-2">
                    {skill}
                    <button onClick={() => removeSkill(cat, idx)} className="text-gray-600 hover:text-red-500">
                      <X className="w-4 h-4" />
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
                className="px-3 py-2 border border-gray-300 focus:border-emerald-500 focus:outline-none"
              />
            </div>
          ))}
        </div>

        {/* Education */}
        {(resumeData.education || []).length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold mb-4">Education</h2>
            {resumeData.education.map((edu, idx) => (
              <div key={idx} className="mb-4 pb-4 border-b border-gray-200">
                <div className="font-semibold">{edu.degree || "Degree"}</div>
                <div className="text-gray-700">{edu.institution || "Institution"}</div>
                <div className="text-sm text-gray-600">{edu.year || "Year"} {edu.gpa && `• GPA: ${edu.gpa}`}</div>
              </div>
            ))}
          </div>
        )}

        {/* Experience */}
        {(resumeData.experience || []).length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold mb-4">Professional Experience</h2>
            {resumeData.experience.map((exp, idx) => (
              <div key={idx} className="mb-4 pb-4 border-b border-gray-200">
                <div className="font-semibold">{exp.title || "Job Title"}</div>
                <div className="text-gray-700">{exp.company || "Company"} • {exp.duration || "Duration"}</div>
                <div className="text-sm text-gray-600 mt-2">{exp.description || "Description"}</div>
              </div>
            ))}
          </div>
        )}

        <div className="flex justify-end mt-8">
          <button onClick={saveResume} className="px-6 py-2 bg-emerald-500 text-white hover:bg-emerald-600" style={{ borderRadius: 0 }}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

