import React from "react";

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white p-6">
        <h2 className="text-xl font-bold mb-6">Admin Panel</h2>
        <ul className="space-y-4">
          <li>Dashboard</li>
          <li>Employers</li>
          <li>Applicants</li>
          <li>Jobs</li>
          <li>Reports</li>
          <li>Settings</li>
        </ul>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 bg-gray-100">
        <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
        <div className="grid grid-cols-3 gap-6">
          <div className="bg-white p-4 shadow rounded">Total Jobs: 120</div>
          <div className="bg-white p-4 shadow rounded">Employers: 35</div>
          <div className="bg-white p-4 shadow rounded">Applicants: 540</div>
        </div>
      </main>
    </div>
  );
}
