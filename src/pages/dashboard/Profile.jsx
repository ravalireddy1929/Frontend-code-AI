import React, { useEffect, useState } from "react";
import { Upload, User } from "lucide-react";

export default function ProfilePage() {
  const [profile, setProfile] = useState({ name: "", email: "", avatarUrl: "" });
  const API = "http://localhost:5000";

  useEffect(() => {
    fetch(`${API}/user/me`, { credentials: "include" })
      .then(r => r.json())
      .then(d => { if (d.user) setProfile(d.user); });
  }, []);

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('avatar', file);
    try {
      const res = await fetch(`${API}/user/avatar`, {
        method: 'POST',
        credentials: 'include',
        body: formData
      });
      const data = await res.json();
      if (data.avatarUrl) {
        setProfile(p => ({ ...p, avatarUrl: data.avatarUrl }));
        alert('Avatar updated successfully!');
      }
    } catch (err) {
      alert('Failed to upload avatar');
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-full">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Profile Settings</h1>
        <div className="bg-white rounded-lg shadow-sm p-6 space-y-6">
          {/* Avatar */}
          <div className="flex items-center gap-6">
            <div className="relative">
              {profile.avatarUrl ? (
                <img src={`${API}${profile.avatarUrl}`} alt="Avatar" className="w-24 h-24 rounded-full object-cover" />
              ) : (
                <div className="w-24 h-24 rounded-full bg-emerald-500 flex items-center justify-center text-white text-3xl font-bold">
                  {(profile.name || profile.email || "?").charAt(0).toUpperCase()}
                </div>
              )}
              <label className="absolute bottom-0 right-0 bg-emerald-500 text-white p-2 rounded-full cursor-pointer hover:bg-emerald-600">
                <Upload className="w-4 h-4" />
                <input type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />
              </label>
            </div>
            <div>
              <h3 className="text-xl font-semibold">{profile.name || "User"}</h3>
              <p className="text-gray-600">{profile.email}</p>
            </div>
          </div>

          {/* Name */}
          <div>
            <label className="block text-sm font-semibold mb-2">Full Name</label>
            <input
              value={profile.name || ""}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              onBlur={async () => {
                await fetch(`${API}/user/profile`, {
                  method: "PUT",
                  headers: { "Content-Type": "application/json" },
                  credentials: "include",
                  body: JSON.stringify({ name: profile.name })
                });
              }}
              className="w-full px-4 py-3 border border-gray-300 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          {/* Email (read-only) */}
          <div>
            <label className="block text-sm font-semibold mb-2">Email</label>
            <input
              value={profile.email || ""}
              disabled
              className="w-full px-4 py-3 border border-gray-300 bg-gray-100"
            />
            <p className="text-sm text-gray-600 mt-1">Email cannot be changed</p>
          </div>

          {/* Password Change */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Change Password</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Current Password</label>
                <input type="password" className="w-full px-4 py-3 border border-gray-300 focus:border-emerald-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">New Password</label>
                <input type="password" className="w-full px-4 py-3 border border-gray-300 focus:border-emerald-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Confirm New Password</label>
                <input type="password" className="w-full px-4 py-3 border border-gray-300 focus:border-emerald-500 focus:outline-none" />
              </div>
              <button className="px-6 py-2 bg-emerald-500 text-white hover:bg-emerald-600" style={{ borderRadius: 0 }}>
                Update Password
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

