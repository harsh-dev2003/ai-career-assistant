const Report = require('../models/Report');
const { extractTextFromPDF } = require('../services/pdfService');
const {
  extractSkillsFromResume,
  extractSkillsFromJobDescription,
  compareSkills,
  generateInterviewQuestions,
  generateSuggestions,
} = require('../services/geminiService');

// @desc    Analyze resume against job description
// @route   POST /api/analyze
const analyzeResume = async (req, res) => {
  try {
    const { jobTitle, jobDescription } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a PDF resume' });
    }

    if (!jobTitle || !jobDescription) {
      return res.status(400).json({ message: 'Job title and description are required' });
    }

    // Step 1: Extract text from PDF
    const resumeText = await extractTextFromPDF(req.file.path);

    if (!resumeText || resumeText.length < 50) {
      return res.status(400).json({ message: 'Could not extract sufficient text from the PDF. Please upload a valid resume.' });
    }

    // Step 2: Extract skills from resume
    const resumeSkills = await extractSkillsFromResume(resumeText);

    // Step 3: Extract skills from job description
    const jobSkills = await extractSkillsFromJobDescription(jobDescription);

    // Step 4: Compare skills
    const { matching, missing, matchPercentage } = compareSkills(resumeSkills, jobSkills);

    // Step 5: Generate interview questions
    const interviewQuestions = await generateInterviewQuestions(
      jobTitle,
      jobDescription,
      matching,
      missing
    );

    // Step 6: Generate suggestions
    const suggestions = await generateSuggestions(
      jobTitle,
      matching,
      missing,
      matchPercentage
    );

    // Step 7: Save report to DB
    const report = await Report.create({
      user: req.user._id,
      jobTitle,
      jobDescription,
      resumeText,
      resumeSkills,
      jobSkills,
      matchingSkills: matching,
      missingSkills: missing,
      matchPercentage,
      interviewQuestions,
      suggestions,
    });

    res.status(201).json(report);
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ message: `Analysis failed: ${error.message}` });
  }
};

module.exports = { analyzeResume };
