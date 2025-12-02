import React from "react";
import TopBar from "../components/TopBar";
import Footer from "../components/Footer";
import { Calendar, Video, Users, Clock } from "lucide-react";

export default function EventsWebinars() {
  const events = [
    {
      title: "Tech Interview Masterclass",
      type: "Webinar",
      date: "Nov 15, 2024",
      time: "2:00 PM EST",
      attendees: "1,234",
      description: "Learn advanced techniques for acing technical interviews at FAANG companies"
    },
    {
      title: "Remote Work Best Practices",
      type: "Workshop",
      date: "Nov 20, 2024",
      time: "10:00 AM EST",
      attendees: "856",
      description: "Master remote work productivity and communication strategies"
    },
    {
      title: "Salary Negotiation Workshop",
      type: "Live Event",
      date: "Nov 25, 2024",
      time: "3:00 PM EST",
      attendees: "2,101",
      description: "Learn how to negotiate competitive compensation packages"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <TopBar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            Events & Webinars
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Join live events, workshops, and webinars to level up your career and interview skills
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {events.map((event, idx) => (
            <div key={idx} className="p-6 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition">
              <div className="flex items-center gap-2 mb-3">
                <Video className="w-5 h-5 text-emerald-400" />
                <span className="text-sm text-emerald-400">{event.type}</span>
              </div>
              <h3 className="text-xl font-bold mb-3">{event.title}</h3>
              <p className="text-white/70 mb-4">{event.description}</p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-white/60">
                  <Calendar className="w-4 h-4" />
                  {event.date}
                </div>
                <div className="flex items-center gap-2 text-white/60">
                  <Clock className="w-4 h-4" />
                  {event.time}
                </div>
                <div className="flex items-center gap-2 text-white/60">
                  <Users className="w-4 h-4" />
                  {event.attendees} registered
                </div>
              </div>
              <button className="mt-4 w-full py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 text-black font-semibold hover:opacity-95">
                Register Now
              </button>
            </div>
          ))}
        </div>

        <div className="p-8 rounded-2xl border border-white/10 bg-white/5">
          <h2 className="text-2xl font-bold mb-4">Upcoming Series</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-black/30">
              <h3 className="font-semibold mb-2">Weekly Tech Interview Prep</h3>
              <p className="text-sm text-white/70">Every Wednesday at 6 PM EST</p>
            </div>
            <div className="p-4 rounded-lg bg-black/30">
              <h3 className="font-semibold mb-2">Career Growth Monthly</h3>
              <p className="text-sm text-white/70">First Friday of every month</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

