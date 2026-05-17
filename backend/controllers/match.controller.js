const Candidate = require('../models/candidate.model');
const asyncHandler = require('../middleware/asyncHandler');
const { calculateMatchData } = require('../utils/matchUtils');

const computeMatches = asyncHandler(async (req, res) => {
  const { requiredSkills = [], preferredSkills = [], minExperience = 0 } = req.body;

  if (!Array.isArray(requiredSkills) || requiredSkills.length === 0) {
    res.status(400);
    throw new Error('Required skills must be provided as a non-empty array');
  }

  const candidates = await Candidate.find();
  const matches = candidates.map((candidate) =>
    calculateMatchData(candidate, requiredSkills, preferredSkills, Number(minExperience) || 0)
  );

  const sorted = matches.sort((a, b) => b.matchScore - a.matchScore);
  res.json({ count: sorted.length, results: sorted });
});

module.exports = {
  computeMatches,
};
