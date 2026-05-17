const calculateMatchData = (candidate, requiredSkills = [], preferredSkills = [], minExperience = 0) => {
  const normalizedRequired = requiredSkills.map((skill) => skill.toLowerCase().trim());
  const normalizedPreferred = preferredSkills.map((skill) => skill.toLowerCase().trim());
  const candidateSkills = candidate.skills.map((skill) => skill.toLowerCase().trim());

  const matchedRequired = normalizedRequired.filter((skill) => candidateSkills.includes(skill));
  const matchedPreferred = normalizedPreferred.filter((skill) => candidateSkills.includes(skill));
  const totalRequired = normalizedRequired.length || 1;
  const totalPreferred = normalizedPreferred.length || 1;

  const requiredMatchRatio = matchedRequired.length / totalRequired;
  const preferredMatchRatio = matchedPreferred.length / totalPreferred;

  const experienceScore = minExperience > 0 ? Math.min(candidate.experience / minExperience, 1) : 1;
  const coreScore = requiredMatchRatio * 0.7 + preferredMatchRatio * 0.2 + experienceScore * 0.1;
  const matchScore = Math.round(coreScore * 100);

  const ranking = matchScore >= 75 ? 'High match' : matchScore >= 50 ? 'Medium match' : 'Low match';

  return {
    candidateId: candidate._id,
    name: candidate.name,
    email: candidate.email,
    skills: candidate.skills,
    experience: candidate.experience,
    bio: candidate.bio,
    shortlisted: candidate.shortlisted,
    matchScore,
    matchedSkills: Array.from(new Set([...matchedRequired, ...matchedPreferred])),
    ranking,
  };
};

module.exports = {
  calculateMatchData,
};
