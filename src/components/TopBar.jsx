import React, { useEffect, useRef, useState } from "react";
import logo from "../assets/logo.png"; 
import { Search } from "lucide-react";
import { Link } from "react-router-dom";

export default function TopBar() {
  const [currentUser, setCurrentUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const API = "http://localhost:5000";
  const userBtnRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    // Try applicant profile for richer data; fallback to auth/me
    fetch(`${API}/user/me`, { credentials: "include" })
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(d => d?.user && setCurrentUser(d.user))
      .catch(() => {
        fetch(`${API}/auth/me`, { credentials: "include" })
          .then(r => r.ok ? r.json() : null)
          .then(d => d?.user && setCurrentUser(d.user))
          .catch(() => {});
      });
  }, []);

  useEffect(() => {
    function onDocClick(e) {
      if (!menuOpen) return;
      if (menuRef.current && userBtnRef.current) {
        if (!menuRef.current.contains(e.target) && !userBtnRef.current.contains(e.target)) {
          setMenuOpen(false);
        }
      }
    }
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, [menuOpen]);
  return (
    <header className="w-full sticky top-0 z-[9998]" style={{ zIndex: 9998 }}>
      {/* Top Section */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent opacity-[0.03] pointer-events-none" />
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/10 bg-black/40 backdrop-blur-md overflow-visible">
          {/* Left: Logo + Tagline */}
          <div className="flex items-center space-x-3">
            <Link to="/" className="flex items-center space-x-3 group cursor-pointer">
              <img
                src={logo}
                alt="Logo"
                className="h-8 w-auto"
              />
              <span className="hidden sm:inline text-sm font-semibold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent group-hover:from-emerald-300 group-hover:to-cyan-300">
                Get jobs by your AI assistant
              </span>
            </Link>
          </div>

          {/* Right: Search */}
          <div className="hidden md:flex items-center gap-2 bg-white/5 border border-white/10 rounded-full overflow-hidden">
            <input
              type="text"
              placeholder="Search roles, skills..."
              className="px-4 py-2 bg-transparent outline-none placeholder-white/40 text-white w-64"
            />
            <button className="px-3 py-2 text-white/80 hover:text-white">
              <Search size={18} />
            </button>
          </div>

          {/* Auth */}
          <div className="flex items-center gap-4 relative z-[100]">
            {currentUser ? (
              <button 
                ref={userBtnRef} 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setMenuOpen(o=>!o);
                }} 
                className="flex items-center gap-3 hover:bg-white/5 px-2 py-1 rounded-lg relative z-[101] cursor-pointer"
              >
                {currentUser.avatarUrl ? (
                  <img src={`${API}${currentUser.avatarUrl}`} alt="avatar" className="h-8 w-8 rounded-full border border-white/10 object-cover" />
                ) : (
                  <div className="h-8 w-8 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-[11px] text-white/70">
                    {((currentUser.name || currentUser.email || "?").charAt(0) || "?").toUpperCase()}
                  </div>
                )}
                <span className="text-sm text-white/80">Hello, {currentUser.name || currentUser.email}</span>
              </button>
            ) : (
              <Link to="/auth" className="text-sm font-semibold text-white/80 hover:text-white">
                Log In / Sign Up
              </Link>
            )}
            {currentUser && menuOpen && (
              <div ref={menuRef} className="fixed right-4 top-20 z-[99999] w-44 rounded-xl border border-white/10 bg-black/95 backdrop-blur shadow-xl" style={{ zIndex: 99999, position: 'fixed' }}>
                <div className="px-3 py-2 text-xs text-white/50">Signed in as</div>
                <div className="px-3 pb-2 text-sm text-white/80 truncate">{currentUser.email}</div>
                <div className="h-px bg-white/10" />
                <button onClick={async()=>{ await fetch(`${API}/auth/logout`, { method: 'POST', credentials: 'include' }); setCurrentUser(null); setMenuOpen(false); window.location.href = '/'; }} className="w-full text-left px-3 py-2 text-sm text-red-300 hover:text-red-200 hover:bg-white/5 rounded-b-xl">
                  Log out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

  {/* Bottom Menu Bar */}
  <nav className="bg-black/30  border-b border-white/5">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <ul className="flex items-center gap-2 sm:gap-3 py-2 text-xs sm:text-sm font-medium text-white/70">
        <li>
          <Link to="/find-jobs" className="group relative px-3 py-1.5 rounded-full text-white/70 hover:text-white bg-white/0 hover:bg-white/5 border border-transparent hover:border-white/10 transition inline-block">
            <span>Find Remote, Hybrid, & Flexible Jobs</span>
            <span className="pointer-events-none absolute left-3 right-3 -bottom-0.5 h-px bg-gradient-to-r from-emerald-400/0 via-emerald-400/70 to-emerald-400/0 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
        </li>
        <li className="hidden md:block">
          <Link to="/how-it-works" className="group relative px-3 py-1.5 rounded-full text-white/70 hover:text-white bg-white/0 hover:bg-white/5 border border-transparent hover:border-white/10 transition inline-block">
            <span>How AIonJobs Works</span>
            <span className="pointer-events-none absolute left-3 right-3 -bottom-0.5 h-px bg-gradient-to-r from-emerald-400/0 via-emerald-400/70 to-emerald-400/0 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
        </li>
        <li className="hidden md:block">
          <Link to="/career-advice" className="group relative px-3 py-1.5 rounded-full text-white/70 hover:text-white bg-white/0 hover:bg-white/5 border border-transparent hover:border-white/10 transition inline-block">
            <span>Career Advice</span>
            <span className="pointer-events-none absolute left-3 right-3 -bottom-0.5 h-px bg-gradient-to-r from-emerald-400/0 via-emerald-400/70 to-emerald-400/0 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
        </li>
        <li className="hidden lg:block">
          <Link to="/events-webinars" className="group relative px-3 py-1.5 rounded-full text-white/70 hover:text-white bg-white/0 hover:bg-white/5 border border-transparent hover:border-white/10 transition inline-block">
            <span>Events & Webinars</span>
            <span className="pointer-events-none absolute left-3 right-3 -bottom-0.5 h-px bg-gradient-to-r from-emerald-400/0 via-emerald-400/70 to-emerald-400/0 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
        </li>
        <li className="hidden lg:block">
          <Link to="/job-search-articles" className="group relative px-3 py-1.5 rounded-full text-white/70 hover:text-white bg-white/0 hover:bg-white/5 border border-transparent hover:border-white/10 transition inline-block">
            <span>Job Search Articles</span>
            <span className="pointer-events-none absolute left-3 right-3 -bottom-0.5 h-px bg-gradient-to-r from-emerald-400/0 via-emerald-400/70 to-emerald-400/0 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
        </li>
        {!currentUser && (
          <li className="ml-auto">
            <div className="flex items-center gap-2">
              <Link to="/employer/login" className="inline-flex items-center rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-black px-3 py-1 text-[11px] font-semibold hover:opacity-95">
                Employer Login / Sign Up
              </Link>
            </div>
          </li>
        )}
      </ul>
    </div>
  </nav>
    </header>
  );
}
