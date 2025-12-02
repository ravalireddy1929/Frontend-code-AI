const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");
const auth = require("../middleware/auth");
const User = require("../models/User");

const router = express.Router();

const tempDir = path.join(__dirname, "..", "uploads", "temp");
if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir, { recursive: true });

const upload = multer({ 
  dest: tempDir,
  limits: { fileSize: 10 * 1024 * 1024 }
});

// Parse and extract resume data
router.post("/parse", auth, upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });
    
    const ext = path.extname(req.file.originalname).toLowerCase();
    let text = "";

    // Extract text based on file type
    if (ext === ".pdf") {
      const dataBuffer = fs.readFileSync(req.file.path);
      const pdfData = await pdfParse(dataBuffer);
      text = pdfData.text;
    } else if ([".doc", ".docx"].includes(ext)) {
      const result = await mammoth.extractRawText({ path: req.file.path });
      text = result.value;
    } else {
      fs.unlinkSync(req.file.path);
      return res.status(400).json({ error: "Unsupported file type" });
    }

    // Clean up temp file
    fs.unlinkSync(req.file.path);

    // Parse resume using regex and AI-like logic
    const parsedData = parseResumeText(text);

    // Save parsed data to user
    const user = await User.findByIdAndUpdate(
      req.userId,
      { resumeData: parsedData },
      { new: true }
    ).select("resumeData");

    res.json({ success: true, data: parsedData });
  } catch (err) {
    console.error("Resume parse error:", err);
    res.status(500).json({ error: "Failed to parse resume" });
  }
});

// AI Resume Analysis
router.post("/analyze", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user || !user.resumeData) {
      return res.status(404).json({ error: "Resume data not found" });
    }

    const improvements = analyzeResume(user.resumeData);
    
    // Save improvements
    user.resumeImprovements = improvements;
    await user.save();

    res.json({ improvements });
  } catch (err) {
    console.error("Resume analysis error:", err);
    res.status(500).json({ error: "Failed to analyze resume" });
  }
});

// Get resume improvements
router.get("/improvements", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("resumeImprovements");
    res.json({ improvements: user?.resumeImprovements || [] });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch improvements" });
  }
});

// Helper: Parse resume text into structured data
function parseResumeText(text) {
  const lines = text.split("\n").map(l => l.trim()).filter(l => l);
  
  const data = {
    name: "",
    phone: "",
    email: "",
    education: [],
    certifications: [],
    skills: [],
    portfolio: "",
    experience: []
  };

  // Extract email
  const emailRegex = /[\w\.-]+@[\w\.-]+\.\w+/;
  const emailMatch = text.match(emailRegex);
  if (emailMatch) data.email = emailMatch[0];

  // Extract phone
  const phoneRegex = /(\+?1?[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/;
  const phoneMatch = text.match(phoneRegex);
  if (phoneMatch) data.phone = phoneMatch[0];

  // Extract name (usually first line or before email)
  if (lines.length > 0) {
    const firstLine = lines[0];
    if (!firstLine.includes("@") && firstLine.length < 50) {
      data.name = firstLine;
    }
  }

  // Extract skills (common programming languages and technologies)
  const skillKeywords = [
    'C#', '.NET', 'ASP.NET', 'Java', 'Python', 'JavaScript', 'TypeScript', 'React', 'Angular', 'Vue',
    'Node.js', 'Express', 'Django', 'Flask', 'Spring', 'SQL', 'MySQL', 'PostgreSQL', 'MongoDB',
    'AWS', 'Azure', 'Docker', 'Kubernetes', 'Git', 'CI/CD', 'REST API', 'GraphQL', 'Microservices',
    'HTML', 'CSS', 'SASS', 'Tailwind', 'Bootstrap', 'jQuery', 'Redux', 'Next.js', 'PHP', 'Ruby',
    'Go', 'Rust', 'Swift', 'Kotlin', 'Scala', 'Machine Learning', 'TensorFlow', 'PyTorch', 'AI',
    'Data Science', 'Big Data', 'Hadoop', 'Spark', 'Tableau', 'Power BI'
  ];
  
  const textUpper = text.toUpperCase();
  skillKeywords.forEach(skill => {
    if (textUpper.includes(skill.toUpperCase()) && !data.skills.includes(skill)) {
      data.skills.push(skill);
    }
  });

  // Extract education (look for keywords like "Bachelor", "Master", "PhD", "Degree", "University", "College")
  const eduKeywords = ['BACHELOR', 'MASTER', 'PHD', 'DEGREE', 'UNIVERSITY', 'COLLEGE', 'INSTITUTE'];
  let inEducation = false;
  let currentEdu = null;
  
  lines.forEach(line => {
    const lineUpper = line.toUpperCase();
    if (eduKeywords.some(k => lineUpper.includes(k))) {
      if (currentEdu) data.education.push(currentEdu);
      currentEdu = { degree: line, institution: "", year: "", gpa: "" };
      inEducation = true;
    } else if (inEducation && currentEdu && line.length > 0) {
      if (!currentEdu.institution) currentEdu.institution = line;
      else if (!currentEdu.year && /\d{4}/.test(line)) currentEdu.year = line;
      else if (lineUpper.includes('GPA') || lineUpper.includes('CGPA')) currentEdu.gpa = line;
    }
  });
  if (currentEdu) data.education.push(currentEdu);

  // Extract certifications
  const certKeywords = ['CERTIFIED', 'CERTIFICATION', 'AWS', 'AZURE', 'GOOGLE CLOUD', 'CISCO', 'PMP', 'SCRUM'];
  lines.forEach(line => {
    const lineUpper = line.toUpperCase();
    if (certKeywords.some(k => lineUpper.includes(k)) && line.length < 100) {
      data.certifications.push(line);
    }
  });

  // Extract experience (look for job titles and companies)
  const jobKeywords = ['SOFTWARE', 'DEVELOPER', 'ENGINEER', 'MANAGER', 'ANALYST', 'SPECIALIST', 'CONSULTANT', 'LEAD', 'SENIOR', 'JUNIOR'];
  let currentExp = null;
  lines.forEach((line, idx) => {
    const lineUpper = line.toUpperCase();
    if (jobKeywords.some(k => lineUpper.includes(k)) && line.length < 100) {
      if (currentExp && currentExp.title) data.experience.push(currentExp);
      currentExp = { title: line, company: lines[idx + 1] || "", duration: "", description: "" };
    } else if (currentExp) {
      if (!currentExp.company && line.length < 50 && !line.includes('@')) currentExp.company = line;
      else if (!currentExp.duration && (line.includes('-') || /\d{4}/.test(line))) currentExp.duration = line;
      else if (line.length > 20) currentExp.description += (currentExp.description ? " " : "") + line;
    }
  });
  if (currentExp && currentExp.title) data.experience.push(currentExp);

  // Extract portfolio (look for URLs)
  const urlRegex = /(https?:\/\/[^\s]+|www\.[^\s]+)/gi;
  const urls = text.match(urlRegex);
  if (urls && urls.length > 0) {
    data.portfolio = urls.find(url => 
      url.includes('github') || url.includes('portfolio') || url.includes('linkedin') || url.includes('behance')
    ) || urls[0];
  }

  return data;
}

// Helper: Analyze resume and generate improvement suggestions
function analyzeResume(resumeData) {
  const improvements = [];

  // Check for missing critical sections
  if (!resumeData.name || resumeData.name.length < 2) {
    improvements.push({
      type: 'critical',
      category: 'Personal Information',
      issue: 'Missing or invalid name',
      recommendation: 'Ensure your full name is clearly stated at the top of your resume'
    });
  }

  if (!resumeData.phone) {
    improvements.push({
      type: 'critical',
      category: 'Contact Information',
      issue: 'Missing phone number',
      recommendation: 'Add a professional phone number so employers can contact you directly'
    });
  }

  if (!resumeData.email) {
    improvements.push({
      type: 'critical',
      category: 'Contact Information',
      issue: 'Missing email address',
      recommendation: 'Add a professional email address (avoid unprofessional handles)'
    });
  }

  // Check skills
  if (!resumeData.skills || resumeData.skills.length < 5) {
    improvements.push({
      type: 'urgent',
      category: 'Skills',
      issue: 'Insufficient skills listed',
      recommendation: 'List at least 8-10 relevant technical skills. Include programming languages, frameworks, tools, and technologies relevant to your target role'
    });
  }

  // Check experience
  if (!resumeData.experience || resumeData.experience.length === 0) {
    improvements.push({
      type: 'urgent',
      category: 'Experience',
      issue: 'No work experience listed',
      recommendation: 'Include all relevant work experience with clear job titles, company names, duration, and key achievements using bullet points with metrics'
    });
  } else {
    resumeData.experience.forEach((exp, idx) => {
      if (!exp.description || exp.description.length < 50) {
        improvements.push({
          type: 'urgent',
          category: 'Experience',
          issue: `Experience #${idx + 1} lacks detailed description`,
          recommendation: 'Add 3-5 bullet points describing your responsibilities and achievements with quantifiable results (e.g., "Increased performance by 40%", "Led team of 5 developers")'
        });
      }
    });
  }

  // Check education
  if (!resumeData.education || resumeData.education.length === 0) {
    improvements.push({
      type: 'urgent',
      category: 'Education',
      issue: 'No education information',
      recommendation: 'Include your highest degree, institution name, graduation year, and GPA if above 3.5'
    });
  }

  // Optional improvements
  if (!resumeData.portfolio) {
    improvements.push({
      type: 'optional',
      category: 'Portfolio',
      issue: 'No portfolio link',
      recommendation: 'Add links to your GitHub, personal portfolio, or LinkedIn profile to showcase your work'
    });
  }

  if (!resumeData.certifications || resumeData.certifications.length === 0) {
    improvements.push({
      type: 'optional',
      category: 'Certifications',
      issue: 'No certifications listed',
      recommendation: 'Include relevant professional certifications (AWS, Azure, Google Cloud, etc.) to demonstrate continuous learning'
    });
  }

  // Check for action verbs and metrics in experience
  const actionVerbs = ['developed', 'implemented', 'designed', 'managed', 'led', 'improved', 'optimized', 'created', 'built'];
  let hasActionVerbs = false;
  if (resumeData.experience && resumeData.experience.length > 0) {
    const expText = resumeData.experience.map(e => e.description).join(' ').toLowerCase();
    hasActionVerbs = actionVerbs.some(verb => expText.includes(verb));
  }

  if (!hasActionVerbs) {
    improvements.push({
      type: 'optional',
      category: 'Writing Style',
      issue: 'Experience descriptions lack action verbs',
      recommendation: 'Start bullet points with strong action verbs (Developed, Implemented, Led, Optimized) to make your achievements more impactful'
    });
  }

  return improvements;
}

// Update resume data
router.put("/data", auth, async (req, res) => {
  try {
    const resumeData = req.body;
    const user = await User.findByIdAndUpdate(
      req.userId,
      { resumeData },
      { new: true }
    ).select("resumeData");
    res.json({ resumeData: user.resumeData });
  } catch (err) {
    res.status(500).json({ error: "Failed to update resume data" });
  }
});

module.exports = router;

