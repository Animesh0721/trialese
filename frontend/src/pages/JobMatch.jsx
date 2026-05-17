import { useState } from 'react';
import MatchForm from '../components/MatchForm';
import { fetchMatches } from '../services/api';
import Toast from '../components/Toast';

function JobMatch() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [jobMeta, setJobMeta] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const payload = {
      requiredSkills: formData.get('requiredSkills').split(',').map((field) => field.trim()).filter(Boolean),
      preferredSkills: formData.get('preferredSkills').split(',').map((field) => field.trim()).filter(Boolean),
      minExperience: Number(formData.get('minExperience')) || 0,
    };

    if (!payload.requiredSkills.length) {
      setToast({ message: 'Enter at least one required skill.', variant: 'error' });
      return;
    }

    setLoading(true);
    try {
      const response = await fetchMatches(payload);
      setResults(response.data.results);
      setJobMeta(payload);
    } catch (error) {
      setToast({ message: 'Unable to compute match results.', variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const saveShortlist = (candidate) => {
    const existing = JSON.parse(window.localStorage.getItem('shortlist') || '[]');
    const updated = [candidate, ...existing.filter((item) => item.candidateId !== candidate.candidateId)];
    window.localStorage.setItem('shortlist', JSON.stringify(updated));
    setToast({ message: `${candidate.name} saved to shortlist.`, variant: 'success' });
  };

  return (
    <div className="space-y-6">
      <div className="card-glow">
        <h2 className="text-3xl font-semibold">Job Matching</h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Rank candidates using required skills, preferred skills, and experience.</p>
      </div>
      <MatchForm onSubmit={handleSubmit} loading={loading} buttonLabel="Match candidates" />

      {jobMeta && (
        <div className="card-glow">
          <h3 className="text-2xl font-semibold">Match results for<span className="text-slate-500 dark:text-slate-400"> {jobMeta.requiredSkills.join(', ')}</span></h3>
          <div className="mt-6 space-y-4">
            {results.map((candidate) => (
              <div key={candidate.candidateId} className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-lg font-semibold">{candidate.name}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{candidate.email} • {candidate.experience} yrs experience</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => saveShortlist(candidate)}
                    className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200">
                    Save to shortlist
                  </button>
                </div>
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
                    <span>Match score</span>
                    <span>{candidate.matchScore}%</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-slate-900 dark:from-emerald-400 dark:to-slate-200" style={{ width: `${candidate.matchScore}%` }} />
                  </div>
                  <p className="text-sm">Ranking: <span className="font-semibold">{candidate.ranking}</span></p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Matched skills: {candidate.matchedSkills.join(', ') || 'None'}</p>
                </div>
              </div>
            ))}
            {!results.length && <p className="text-sm text-slate-500 dark:text-slate-400">No matches available yet.</p>}
          </div>
        </div>
      )}
      <Toast message={toast?.message} variant={toast?.variant} onClose={() => setToast(null)} />
    </div>
  );
}

export default JobMatch;
