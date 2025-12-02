import React, { useEffect, useState } from "react";

export default function AlertsPage() {
  const [profile, setProfile] = useState({
    emailPreferences: {
      jobAlertsByLocation: false,
      jobAlertsByRole: false,
      marketingEmails: false,
      preferredLocations: [],
      preferredRoles: []
    }
  });
  const API = "http://localhost:5000";

  useEffect(() => {
    fetch(`${API}/user/me`, { credentials: "include" })
      .then(r => r.json())
      .then(d => { if (d.user) setProfile(d.user); });
  }, []);

  return (
    <div className="p-6 bg-gray-50 min-h-full">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Email Alerts & Preferences</h1>
        <div className="bg-white rounded-lg shadow-sm p-6 space-y-6">
          <div className="flex items-center justify-between p-4 border border-gray-200 gap-4" style={{ borderRadius: 0 }}>
            <div className="flex-1">
              <div className="font-semibold">Job Alerts by Location</div>
              <div className="text-sm text-gray-600">Receive job opportunities based on your preferred locations</div>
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
                backgroundColor: profile.emailPreferences?.jobAlertsByLocation ? '#10b981' : 'rgba(0,0,0,0.2)'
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

          <div className="flex items-center justify-between p-4 border border-gray-200 gap-4" style={{ borderRadius: 0 }}>
            <div className="flex-1">
              <div className="font-semibold">Job Alerts by Role</div>
              <div className="text-sm text-gray-600">Get notified about jobs matching your desired roles</div>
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
                backgroundColor: profile.emailPreferences?.jobAlertsByRole ? '#10b981' : 'rgba(0,0,0,0.2)'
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

          <div className="flex items-center justify-between p-4 border border-gray-200 gap-4" style={{ borderRadius: 0 }}>
            <div className="flex-1">
              <div className="font-semibold">Marketing Emails</div>
              <div className="text-sm text-gray-600">Receive tips, updates, and promotional content</div>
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
                backgroundColor: profile.emailPreferences?.marketingEmails ? '#10b981' : 'rgba(0,0,0,0.2)'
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
            <div className="mt-4 p-4 border border-gray-200">
              <label className="block text-sm font-semibold mb-2">Preferred Locations (comma-separated)</label>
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
                className="w-full px-4 py-3 border border-gray-300 focus:border-emerald-500 focus:outline-none"
              />
            </div>
          )}

          {profile.emailPreferences?.jobAlertsByRole && (
            <div className="mt-4 p-4 border border-gray-200">
              <label className="block text-sm font-semibold mb-2">Preferred Roles (comma-separated)</label>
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
                className="w-full px-4 py-3 border border-gray-300 focus:border-emerald-500 focus:outline-none"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

