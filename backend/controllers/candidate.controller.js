const Candidate = require('../models/candidate.model');
const asyncHandler = require('../middleware/asyncHandler');

// Create a new candidate profile and store it in MongoDB
const createCandidate = asyncHandler(async (req, res) => {
  const { name, email, skills, experience, bio } = req.body;

  if (!name || !email || experience === undefined) {
    res.status(400);
    throw new Error('Name, email, and experience are required');
  }

  const existing = await Candidate.findOne({ email });
  if (existing) {
    res.status(409);
    throw new Error('Candidate with this email already exists');
  }

  const candidate = await Candidate.create({
    name,
    email,
    skills: Array.isArray(skills) ? skills : skills.split(',').map((item) => item.trim()).filter(Boolean),
    experience,
    bio,
  });

  res.status(201).json(candidate);
});

// Retrieve all candidates from MongoDB
const getCandidates = asyncHandler(async (req, res) => {
  const candidates = await Candidate.find().sort({ createdAt: -1 });
  res.json(candidates);
});

module.exports = {
  createCandidate,
  getCandidates,
};
