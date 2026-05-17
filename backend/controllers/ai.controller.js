const axios = require('axios');
const Candidate = require('../models/candidate.model');
const asyncHandler = require('../middleware/asyncHandler');
const { calculateMatchData } = require('../utils/matchUtils');

const shortlistCandidates = asyncHandler(async (req, res) => {
  const { requiredSkills = [], preferredSkills = [], minExperience = 0 } = req.body;
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    res.status(500);
    throw new Error('OpenRouter API key is not configured');
  }

  if (!Array.isArray(requiredSkills) || requiredSkills.length === 0) {
    res.status(400);
    throw new Error('Required skills are required for AI shortlist');
  }

  const candidates = await Candidate.find();
  const matchData = candidates.map((candidate) =>
    calculateMatchData(candidate, requiredSkills, preferredSkills, Number(minExperience) || 0)
  );

  const topCandidates = matchData
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 5)
    .map((candidate) => ({
      name: candidate.name,
      email: candidate.email,
      experience: candidate.experience,
      matchedSkills: candidate.matchedSkills,
      matchScore: candidate.matchScore,
      ranking: candidate.ranking,
      bio: candidate.bio,
    }));

  const prompt = `You are an intelligent recruiting assistant. Analyze the following candidates and job requirements to suggest the best candidates and generate interview questions.

Job Requirements:
Required skills: ${requiredSkills.join(', ')}
Preferred skills: ${preferredSkills.join(', ')}
Minimum experience: ${minExperience} years

Candidates:
${topCandidates
    .map(
      (candidate, index) =>
        `${index + 1}. ${candidate.name} (${candidate.experience} years) - Skills: ${candidate.matchedSkills.join(', ')} - Match Score: ${candidate.matchScore} - Bio: ${candidate.bio}`
    )
    .join('\n')}

Respond with a JSON object containing keys: topCandidates, explanation, interviewQuestions. Each top candidate object should include name, email, ranking, matchScore, and a short justification. Limit to 5 candidates.`;

  const response = await axios.post(
    'https://openrouter.ai/api/v1/chat/completions',
    {
      model: 'openai/gpt-5.2',
      messages: [
        { role: 'system', content: 'You are a recruiting assistant who ranks software engineering candidates.' },
        { role: 'user', content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 700,
    },
    {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
    }
  );

  const aiText =
    response?.data?.choices?.[0]?.message?.content ||
    response?.data?.choices?.[0]?.text ||
    'No AI response available';

  let aiPayload = { topCandidates, explanation: aiText, interviewQuestions: [] };
  try {
    const parsed = JSON.parse(aiText);
    aiPayload = {
      topCandidates: parsed.topCandidates || topCandidates,
      explanation: parsed.explanation || aiText,
      interviewQuestions: parsed.interviewQuestions || [],
    };
  } catch (error) {
    aiPayload = { topCandidates, explanation: aiText, interviewQuestions: [] };
  }

  res.json({ baseline: matchData, ai: aiPayload });
});

module.exports = {
  shortlistCandidates,
};
