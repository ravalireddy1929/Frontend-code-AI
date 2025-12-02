import React, { useState } from "react";
import { Search, MapPin, Briefcase, Filter } from "lucide-react";

export default function JobsPage() {
  const [jobs] = useState([
    {
      title: "Senior Frontend Engineer - React",
      company: "Tech Corp",
      location: "Remote",
      type: "Full-time",
      salary: "$120k - $150k",
      posted: "2 days ago"
    },
    {
      title: "Full Stack Developer",
      company: "StartupXYZ",
      location: "San Francisco, CA",
      type: "Hybrid",
      salary: "$100k - $130k",
      posted: "1 week ago"
    },
    {
      title: "React Developer",
      company: "BigTech Inc",
      location: "Remote",
      type: "Full-time",
      salary: "$110k - $140k",
      posted: "3 days ago"
    }
  ]);

  return (
    <div className="p-6 bg-gray-50 min-h-full">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">All Jobs</h1>

        {/* Search Bar */}
        <div className="bg-white p-4 rounded-lg shadow-sm mb-6 flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search jobs, companies, keywords..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Location"
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 w-64"
            />
          </div>
          <button className="px-6 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600">
            <Filter className="w-5 h-5 inline mr-2" />
            Filters
          </button>
        </div>

        {/* Job Listings */}
        <div className="space-y-4">
          {jobs.map((job, idx) => (
            <div key={idx} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{job.title}</h3>
                  <div className="flex items-center gap-4 text-gray-600 mb-3">
                    <span className="flex items-center gap-1">
                      <Briefcase className="w-4 h-4" />
                      {job.company}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {job.location}
                    </span>
                    <span>{job.type}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-emerald-600 font-semibold">{job.salary}</span>
                    <span className="text-gray-500">Posted {job.posted}</span>
                  </div>
                </div>
                <button className="px-6 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600">
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

