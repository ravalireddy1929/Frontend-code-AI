import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Briefcase, FileText, Bot, Bell, Settings, HelpCircle, Gift, Smartphone, LogOut, Home } from "lucide-react";
import logo from "../assets/logo.png";
import JobsPage from "./dashboard/Jobs";
import ResumePage from "./dashboard/Resume";
import AgentPage from "./dashboard/Agent";
import AlertsPage from "./dashboard/Alerts";
import ProfilePage from "./dashboard/Profile";

export default function Dashboard() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("resume");
  const [currentUser, setCurrentUser] = useState(null);
  const API = "http://localhost:5000";

  useEffect(() => {
    fetch(`${API}/user/me`, { credentials: "include" })
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(d => d?.user && setCurrentUser(d.user))
      .catch(() => navigate("/auth"));
  }, [navigate]);

  const renderContent = () => {
    switch (activeSection) {
      case "jobs":
        return <JobsPage />;
      case "resume":
        return <ResumePage />;
      case "agent":
        return <AgentPage />;
      case "alerts":
        return <AlertsPage />;
      case "profile":
        return <ProfilePage />;
      default:
        return <ResumePage />;
    }
  };

  if (!currentUser) return null;

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Sidebar */}
      <div className="w-64 bg-gray-50 border-r border-gray-200 flex flex-col">
        {/* Logo */}
        <div className="p-4 border-b border-gray-200 flex items-center gap-2">
          <img src={logo} alt="Logo" className="h-8 w-auto" />
          <span className="font-bold text-xl text-gray-900">RESUME</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4">
          <button
            onClick={() => setActiveSection("jobs")}
            className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 text-left ${activeSection === "jobs" ? "bg-emerald-50 text-emerald-600 border-l-4 border-emerald-500" : "text-gray-700"}`}
            style={{ borderRadius: 0 }}
          >
            <Briefcase className="w-5 h-5" />
            <span>Jobs</span>
          </button>

          <button
            onClick={() => setActiveSection("resume")}
            className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 text-left ${activeSection === "resume" ? "bg-emerald-50 text-emerald-600 border-l-4 border-emerald-500" : "text-gray-700"}`}
            style={{ borderRadius: 0 }}
          >
            <FileText className="w-5 h-5" />
            <span>Resume</span>
          </button>

          <button
            onClick={() => setActiveSection("profile")}
            className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 text-left ${activeSection === "profile" ? "bg-emerald-50 text-emerald-600 border-l-4 border-emerald-500" : "text-gray-700"}`}
            style={{ borderRadius: 0 }}
          >
            <Home className="w-5 h-5" />
            <span>Profile</span>
          </button>

          <button
            onClick={() => setActiveSection("agent")}
            className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 text-left ${activeSection === "agent" ? "bg-emerald-50 text-emerald-600 border-l-4 border-emerald-500" : "text-gray-700"}`}
            style={{ borderRadius: 0 }}
          >
            <Bot className="w-5 h-5" />
            <span className="flex items-center gap-2">
              Agent
              <span className="text-xs bg-emerald-100 text-emerald-600 px-1.5 py-0.5" style={{ borderRadius: 0 }}>Beta</span>
            </span>
          </button>

          <button
            onClick={() => setActiveSection("alerts")}
            className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 text-left ${activeSection === "alerts" ? "bg-emerald-50 text-emerald-600 border-l-4 border-emerald-500" : "text-gray-700"}`}
            style={{ borderRadius: 0 }}
          >
            <Bell className="w-5 h-5" />
            <span>Alerts</span>
          </button>

          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 text-gray-700 text-left" style={{ borderRadius: 0 }}>
            <Gift className="w-5 h-5" />
            <span>Rewards</span>
          </button>

          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 text-gray-700 text-left" style={{ borderRadius: 0 }}>
            <Bell className="w-5 h-5" />
            <span>Notifications</span>
          </button>

          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 text-gray-700 text-left" style={{ borderRadius: 0 }}>
            <Smartphone className="w-5 h-5" />
            <span>Mobile</span>
          </button>

          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 text-gray-700 text-left" style={{ borderRadius: 0 }}>
            <HelpCircle className="w-5 h-5" />
            <span>Help</span>
          </button>

          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 text-gray-700 text-left" style={{ borderRadius: 0 }}>
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </button>
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={async () => {
              await fetch(`${API}/auth/logout`, { method: "POST", credentials: "include" });
              navigate("/");
            }}
            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 text-red-600"
            style={{ borderRadius: 0 }}
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Top Bar with Logo - always goes to home */}
        <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <button onClick={() => navigate("/")} className="flex items-center gap-2 hover:opacity-80">
            <img src={logo} alt="Logo" className="h-8 w-auto" />
            <span className="font-bold text-xl text-gray-900">RESUME</span>
          </button>
          <div className="flex items-center gap-4">
            {currentUser && (
              <div className="flex items-center gap-2">
                {currentUser.avatarUrl ? (
                  <img src={`${API}${currentUser.avatarUrl}`} alt="Avatar" className="h-8 w-8 rounded-full" />
                ) : (
                  <div className="h-8 w-8 rounded-full bg-emerald-500 flex items-center justify-center text-white text-sm">
                    {(currentUser.name || currentUser.email || "?").charAt(0).toUpperCase()}
                  </div>
                )}
                <span className="text-sm text-gray-900">{currentUser.name || currentUser.email}</span>
              </div>
            )}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

