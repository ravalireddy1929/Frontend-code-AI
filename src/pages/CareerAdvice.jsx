import React, { useState } from "react";
import TopBar from "../components/TopBar";
import Footer from "../components/Footer";
import { BookOpen, TrendingUp, MessageSquare, ChevronDown, ChevronUp } from "lucide-react";

export default function CareerAdvice() {
  const [openArticle, setOpenArticle] = useState(null);

  const articles = [
    {
      title: "How to Tailor Your Resume for Remote Jobs",
      content: "Remote job applications require specific keywords and formatting. Focus on highlighting your communication skills, time management, and self-motivation. Include tools you've used for remote collaboration like Slack, Zoom, or Trello.",
      category: "Resume Tips"
    },
    {
      title: "Acing Technical Interviews: A Complete Guide",
      content: "Technical interviews can be challenging, but preparation is key. Practice coding problems regularly, explain your thought process clearly, and always ask clarifying questions. Our AI coach helps you practice these scenarios with real-time feedback.",
      category: "Interview Prep"
    },
    {
      title: "Negotiating Salary for Remote Positions",
      content: "Remote work has changed salary negotiation dynamics. Research market rates for your location and role level. Consider total compensation including equity, benefits, and flexibility when evaluating offers.",
      category: "Career Growth"
    },
    {
      title: "Building Your Professional Network Online",
      content: "Networking in a remote world requires different strategies. Engage on LinkedIn, join industry Slack communities, attend virtual conferences, and contribute to open-source projects to build meaningful connections.",
      category: "Networking"
    },
    {
      title: "Skills to Learn for High-Demand Remote Jobs",
      content: "Remote-friendly skills include cloud computing (AWS, Azure), data analysis (Python, SQL), project management tools (Jira, Asana), and communication platforms. Our platform tracks which skills are most in-demand.",
      category: "Skills Development"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <TopBar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            Career Advice
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Expert tips, strategies, and insights to advance your career and land your dream job
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 rounded-xl border border-white/10 bg-white/5">
            <BookOpen className="w-12 h-12 mb-4 text-emerald-400" />
            <h3 className="text-xl font-bold mb-2">Resume Tips</h3>
            <p className="text-white/60">Learn how to craft a resume that gets you noticed by recruiters and ATS systems</p>
          </div>
          <div className="p-6 rounded-xl border border-white/10 bg-white/5">
            <TrendingUp className="w-12 h-12 mb-4 text-cyan-400" />
            <h3 className="text-xl font-bold mb-2">Career Growth</h3>
            <p className="text-white/60">Strategies for advancing your career, negotiating offers, and making career transitions</p>
          </div>
          <div className="p-6 rounded-xl border border-white/10 bg-white/5">
            <MessageSquare className="w-12 h-12 mb-4 text-emerald-400" />
            <h3 className="text-xl font-bold mb-2">Interview Prep</h3>
            <p className="text-white/60">Comprehensive guides to prepare for technical, behavioral, and system design interviews</p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold mb-6">Featured Articles</h2>
          {articles.map((article, idx) => (
            <div key={idx} className="rounded-xl border border-white/10 bg-black/30 overflow-hidden">
              <button
                onClick={() => setOpenArticle(openArticle === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 hover:bg-white/5 transition"
              >
                <div className="text-left">
                  <span className="text-xs px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 mb-2 inline-block">{article.category}</span>
                  <h3 className="font-semibold text-lg">{article.title}</h3>
                </div>
                {openArticle === idx ? <ChevronUp className="w-5 h-5 flex-shrink-0" /> : <ChevronDown className="w-5 h-5 flex-shrink-0" />}
              </button>
              {openArticle === idx && (
                <div className="px-6 pb-6 text-white/70 leading-relaxed">
                  {article.content}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}

