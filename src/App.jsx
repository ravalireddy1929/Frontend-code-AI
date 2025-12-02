import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import LoginSignup from "./pages/LoginSignup";
import ApplicantDashboard from "./pages/ApplicantDashboard";
import EmployerDashboard from "./pages/EmployerDashboard";
import EmployerLogin from "./pages/EmployerLogin";
import FindJobs from "./pages/FindJobs";
import HowItWorks from "./pages/HowItWorks";
import CareerAdvice from "./pages/CareerAdvice";
import EventsWebinars from "./pages/EventsWebinars";
import JobSearchArticles from "./pages/JobSearchArticles";
import ResumeEditor from "./pages/ResumeEditor";
import Dashboard from "./pages/Dashboard";

// Applicant Dashboard Tabs
import AccountInfo from "./pages/applicant/AccountInfo";
import EmailPreferences from "./pages/applicant/EmailPreferences";
import Billing from "./pages/applicant/Billing";
import FAQ from "./pages/applicant/FAQ";

function App() {
  return (
    <Router>
      <Routes>
        {/* Home / Landing Page */}
        <Route path="/" element={<Home />} />

        {/* Login / Signup */}
        <Route path="/auth" element={<LoginSignup />} />

        {/* Main Dashboard - After Login */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Applicant Dashboard - Legacy */}
        <Route path="/applicant/dashboard" element={<ApplicantDashboard />}>
          <Route path="account" element={<AccountInfo />} />
          <Route path="email" element={<EmailPreferences />} />
          <Route path="billing" element={<Billing />} />
          <Route path="faq" element={<FAQ />} />
        </Route>

        {/* Employer Dashboard */}
        <Route path="/employer/dashboard" element={<EmployerDashboard />} />

        {/* Employer Auth */}
        <Route path="/employer/login" element={<EmployerLogin />} />
        <Route path="/employer/signup" element={<EmployerLogin />} />

        {/* Menu Pages */}
        <Route path="/find-jobs" element={<FindJobs />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/career-advice" element={<CareerAdvice />} />
        <Route path="/events-webinars" element={<EventsWebinars />} />
        <Route path="/job-search-articles" element={<JobSearchArticles />} />

        {/* Resume Editor */}
        <Route path="/resume/editor" element={<ResumeEditor />} />
      </Routes>
    </Router>
  );
}

export default App;
