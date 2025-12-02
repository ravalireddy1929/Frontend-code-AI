import React from "react";
import TopBar from "../components/TopBar";
import Footer from "../components/Footer";
import { Zap, Target, BarChart3, Users } from "lucide-react";

export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-black text-white">
      <TopBar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            How AIonJobs Works
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Your AI-powered career assistant helps you land your dream job with personalized coaching and intelligent job matching
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            {
              icon: <Zap className="w-8 h-8" />,
              title: "1. Sign Up & Profile",
              description: "Create your account, upload your resume, and let our AI extract your skills and experience"
            },
            {
              icon: <Target className="w-8 h-8" />,
              title: "2. AI Matching",
              description: "Our AI analyzes thousands of jobs and matches you with opportunities based on your profile"
            },
            {
              icon: <BarChart3 className="w-8 h-8" />,
              title: "3. Practice & Improve",
              description: "Practice interviews with our AI coach, get real-time feedback, and improve your skills"
            },
            {
              icon: <Users className="w-8 h-8" />,
              title: "4. Apply & Get Hired",
              description: "Apply to matched jobs, track applications, and get personalized recommendations"
            }
          ].map((step, idx) => (
            <div key={idx} className="p-6 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition">
              <div className="text-emerald-400 mb-4">{step.icon}</div>
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-white/70">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="space-y-8">
          <section className="p-8 rounded-2xl border border-white/10 bg-white/5">
            <h2 className="text-2xl font-bold mb-4">AI-Powered Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-2">Resume Analysis</h3>
                <p className="text-white/70">Upload your resume and get instant AI-powered feedback with prioritized improvement suggestions</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Interview Coaching</h3>
                <p className="text-white/70">Practice with our AI interviewer that adapts to your skill level and provides detailed feedback</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Smart Job Matching</h3>
                <p className="text-white/70">AI matches you with jobs based on skills, experience, location preferences, and career goals</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Career Insights</h3>
                <p className="text-white/70">Track your progress, identify skill gaps, and get personalized recommendations for career growth</p>
              </div>
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </div>
  );
}

