const express = require("express");
const router = express.Router();

// AI Interview Assistant - responds to interview questions
router.post("/chat", async (req, res) => {
  try {
    const { question } = req.body;
    if (!question) return res.status(400).json({ error: "Question is required" });

    const lowerQuestion = question.toLowerCase();
    let response = "";

    // Handle location-related questions
    if (lowerQuestion.includes("location") || lowerQuestion.includes("remote") || lowerQuestion.includes("where")) {
      response = "Our platform offers flexible remote and hybrid interview preparation. You can practice from anywhere globally. We support candidates worldwide and provide location-specific interview tips based on job markets in different regions. Whether you're applying for roles in Silicon Valley, Europe, Asia, or elsewhere, our AI coach adapts to regional interview styles and expectations.";
    }
    // Handle technical interview questions
    else if (lowerQuestion.includes("technical") || lowerQuestion.includes("coding") || lowerQuestion.includes("algorithm") || lowerQuestion.includes("time complexity") || lowerQuestion.includes("data structure")) {
      response = "Technical interviews typically cover algorithms, data structures, system design, and problem-solving. Our AI coach provides practice questions across difficulty levels, from arrays and strings to dynamic programming and graph algorithms. For time complexity, remember: O(1) < O(log n) < O(n) < O(n log n) < O(n²). Always explain your approach, optimize when possible, and discuss edge cases.";
    }
    // Handle behavioral questions
    else if (lowerQuestion.includes("behavioral") || lowerQuestion.includes("tell me about") || lowerQuestion.includes("experience") || lowerQuestion.includes("situation")) {
      response = "Behavioral interviews assess soft skills using the STAR method (Situation, Task, Action, Result). Prepare 5-7 stories highlighting leadership, problem-solving, teamwork, and conflict resolution. Be specific with metrics and outcomes. Our AI coach helps you craft compelling narratives and practice articulating them clearly and concisely.";
    }
    // Handle system design questions
    else if (lowerQuestion.includes("system design") || lowerQuestion.includes("architecture") || lowerQuestion.includes("scalable")) {
      response = "System design interviews evaluate your ability to design large-scale systems. Start by clarifying requirements, estimating scale (users, requests), identifying key components, discussing trade-offs, and proposing solutions. Common topics include: load balancing, databases (SQL vs NoSQL), caching, CDN, message queues, and microservices. Our AI coach provides practice scenarios from designing Twitter to a video streaming service.";
    }
    // Handle general interview prep
    else if (lowerQuestion.includes("how") && (lowerQuestion.includes("prepare") || lowerQuestion.includes("practice"))) {
      response = "To prepare effectively: 1) Practice regularly with our AI coach's adaptive questions, 2) Review core computer science concepts, 3) Solve coding problems daily on platforms like LeetCode, 4) Practice explaining your thought process, 5) Do mock interviews, 6) Research the company and role, 7) Prepare questions to ask the interviewer. Our platform tracks your progress and identifies areas for improvement.";
    }
    // Handle salary/compensation
    else if (lowerQuestion.includes("salary") || lowerQuestion.includes("compensation") || lowerQuestion.includes("pay")) {
      response = "Salary expectations depend on location, company size, role level, and your experience. Research platforms like Glassdoor, Levels.fyi, and Blind for market rates. For remote roles, consider cost of living differences. During negotiations, focus on total compensation (base, equity, bonuses, benefits). Our AI coach can help you prepare for salary discussions and negotiation strategies.";
    }
    // Handle general questions
    else {
      response = "I'm here to help with your interview preparation! You can ask me about: technical interviews, behavioral questions, system design, interview tips, location-specific advice, salary negotiations, or any other interview-related topics. Our AI-powered platform provides personalized coaching, real-time feedback, and adaptive practice to help you ace your next interview. What specific area would you like to explore?";
    }

    res.json({ 
      response,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to process question" });
  }
});

module.exports = router;

