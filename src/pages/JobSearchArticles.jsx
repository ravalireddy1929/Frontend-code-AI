import React from "react";
import TopBar from "../components/TopBar";
import Footer from "../components/Footer";
import { FileText, ArrowRight } from "lucide-react";

export default function JobSearchArticles() {
  const articles = [
    {
      title: "10 Red Flags to Watch for in Remote Job Postings",
      excerpt: "Learn how to identify legitimate remote opportunities and avoid scams",
      readTime: "5 min read",
      date: "Oct 28, 2024"
    },
    {
      title: "ATS Optimization: Getting Your Resume Past AI Screeners",
      excerpt: "Strategies to format and optimize your resume for applicant tracking systems",
      readTime: "7 min read",
      date: "Oct 25, 2024"
    },
    {
      title: "The Complete Guide to Video Interview Etiquette",
      excerpt: "Master video interviews with tips on lighting, background, and presentation",
      readTime: "6 min read",
      date: "Oct 22, 2024"
    },
    {
      title: "Salary Research: How to Find Your Market Value",
      excerpt: "Tools and techniques to research and understand compensation ranges",
      readTime: "8 min read",
      date: "Oct 20, 2024"
    },
    {
      title: "Networking Strategies for Introverted Professionals",
      excerpt: "Practical approaches to build connections even if you're not naturally outgoing",
      readTime: "5 min read",
      date: "Oct 18, 2024"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <TopBar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            Job Search Articles
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Expert insights, strategies, and tips to help you navigate your job search successfully
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {articles.map((article, idx) => (
            <div key={idx} className="p-6 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition group cursor-pointer">
              <div className="flex items-center gap-2 mb-3">
                <FileText className="w-5 h-5 text-emerald-400" />
                <span className="text-sm text-white/60">{article.date}</span>
                <span className="text-sm text-white/40">•</span>
                <span className="text-sm text-white/60">{article.readTime}</span>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-400 transition">{article.title}</h3>
              <p className="text-white/70 mb-4">{article.excerpt}</p>
              <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                Read more <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>

        <div className="p-8 rounded-2xl border border-white/10 bg-white/5">
          <h2 className="text-2xl font-bold mb-4">Popular Topics</h2>
          <div className="flex flex-wrap gap-3">
            {["Resume Writing", "Interview Tips", "Salary Negotiation", "Career Change", "Remote Work", "Tech Interviews", "Networking", "Job Applications"].map((topic) => (
              <span key={topic} className="px-4 py-2 rounded-full border border-white/10 bg-black/30 hover:bg-white/10 transition cursor-pointer">
                {topic}
              </span>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

