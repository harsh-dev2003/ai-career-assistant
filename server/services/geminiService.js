const { GoogleGenerativeAI } = require('@google/generative-ai');

let genAI;

const getGenAI = () => {
  if (!genAI) {
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  }
  return genAI;
};

/**
 * Extract skills from resume text using Gemini
 */
const extractSkillsFromResume = async (resumeText) => {
  const model = getGenAI().getGenerativeModel({ model: 'gemini-1.5-flash' });

  const prompt = `Analyze the following resume text and extract all technical and professional skills. 
Return ONLY a JSON array of strings representing the skills. No explanation, no markdown, just the JSON array.

Example output: ["JavaScript", "React", "Node.js", "Project Management"]

Resume text:
${resumeText}`;

  const result = await model.generateContent(prompt);
  const response = result.response.text().trim();

  try {
    // Clean potential markdown code fences
    const cleaned = response.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    return JSON.parse(cleaned);
  } catch {
    console.error('Failed to parse skills response:', response);
    return [];
  }
};

/**
 * Extract required skills from a job description using Gemini
 */
const extractSkillsFromJobDescription = async (jobDescription) => {
  const model = getGenAI().getGenerativeModel({ model: 'gemini-1.5-flash' });

  const prompt = `Analyze the following job description and extract all required/preferred technical and professional skills.
Return ONLY a JSON array of strings representing the skills. No explanation, no markdown, just the JSON array.

Example output: ["Python", "Machine Learning", "AWS", "Communication"]

Job description:
${jobDescription}`;

  const result = await model.generateContent(prompt);
  const response = result.response.text().trim();

  try {
    const cleaned = response.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    return JSON.parse(cleaned);
  } catch {
    console.error('Failed to parse job skills response:', response);
    return [];
  }
};

/**
 * Compare resume skills with job skills
 */
const compareSkills = (resumeSkills, jobSkills) => {
  const normalizedResume = resumeSkills.map((s) => s.toLowerCase().trim());
  const normalizedJob = jobSkills.map((s) => s.toLowerCase().trim());

  const matching = [];
  const missing = [];

  for (const skill of normalizedJob) {
    const found = normalizedResume.some(
      (rs) =>
        rs === skill ||
        rs.includes(skill) ||
        skill.includes(rs)
    );
    if (found) {
      // Use the original casing from jobSkills
      const originalSkill = jobSkills[normalizedJob.indexOf(skill)];
      matching.push(originalSkill);
    } else {
      const originalSkill = jobSkills[normalizedJob.indexOf(skill)];
      missing.push(originalSkill);
    }
  }

  const matchPercentage =
    jobSkills.length > 0
      ? Math.round((matching.length / jobSkills.length) * 100)
      : 0;

  return { matching, missing, matchPercentage };
};

/**
 * Generate interview questions based on job description and skills
 */
const generateInterviewQuestions = async (jobTitle, jobDescription, matchingSkills, missingSkills) => {
  const model = getGenAI().getGenerativeModel({ model: 'gemini-1.5-flash' });

  const prompt = `You are an expert technical interviewer. Generate 10 interview questions for a "${jobTitle}" role.

Job Description: ${jobDescription}

Candidate's matching skills: ${matchingSkills.join(', ')}
Skills the candidate needs to improve: ${missingSkills.join(', ')}

Generate a mix of:
- Technical questions about their matching skills
- Questions to assess their knowledge gap in missing skills
- Behavioral/situational questions relevant to the role

Return ONLY a JSON array of objects with this structure:
[{"question": "...", "category": "Technical|Behavioral|Situational", "difficulty": "Easy|Medium|Hard"}]

No explanation, no markdown, just the JSON array.`;

  const result = await model.generateContent(prompt);
  const response = result.response.text().trim();

  try {
    const cleaned = response.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    return JSON.parse(cleaned);
  } catch {
    console.error('Failed to parse questions response:', response);
    return [];
  }
};

/**
 * Generate improvement suggestions
 */
const generateSuggestions = async (jobTitle, matchingSkills, missingSkills, matchPercentage) => {
  const model = getGenAI().getGenerativeModel({ model: 'gemini-1.5-flash' });

  const prompt = `You are a career coach. Based on the following analysis for a "${jobTitle}" position:

Match Percentage: ${matchPercentage}%
Matching Skills: ${matchingSkills.join(', ')}
Missing Skills: ${missingSkills.join(', ')}

Provide a concise, actionable improvement plan (3-5 paragraphs) covering:
1. Overall assessment
2. Priority skills to learn
3. Recommended resources/certifications
4. Tips for the interview

Return plain text only, no markdown formatting.`;

  const result = await model.generateContent(prompt);
  return result.response.text().trim();
};

module.exports = {
  extractSkillsFromResume,
  extractSkillsFromJobDescription,
  compareSkills,
  generateInterviewQuestions,
  generateSuggestions,
};
