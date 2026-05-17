import { useState } from 'react';
import MatchForm from '../components/MatchForm';
import { fetchAIShortlist } from '../services/api';
import Toast from '../components/Toast';

function AIRecommendation() {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const payload = {
      requiredSkills: formData.get('requiredSkills').split(',').map((skill) => skill.trim()).filter(Boolean),
      preferredSkills: formData.get('preferredSkills').split(',').map((skill) => skill.trim()).filter(Boolean),
      minExperience: Number(formData.get('minExperience')) || 0,
    };

    if (!payload.requiredSkills.length) {
      setToast({ message: 'Required skills are mandatory.', variant: 'error' });
      return;
    }

    setLoading(true);
    try {
      const response = await fetchAIShortlist(payload);
      setAnalysis(response.data.ai);
    } catch (error) {
      setToast({ message: 'AI recommendation failed. Please check your backend.', variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="card-glow">
        <h2 className="text-3xl font-semibold">AI Recommendation</h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Use OpenRouter AI to suggest top candidates and interview questions.</p>
      </div>
      <MatchForm onSubmit={handleSubmit} loading={loading} buttonLabel="Ask AI to shortlist" />

      {analysis && (
        <div className="card-glow space-y-6">
          <div>
            <h3 className="text-2xl font-semibold">Top AI candidates</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">AI has analyzed candidate fit and ranking.</p>
          </div>

          <div className="space-y-4">
            {analysis.topCandidates?.map((candidate, idx) => (
              <div key={idx} className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-lg font-semibold">{candidate.name}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{candidate.email}</p>
                  </div>
                  <span className="rounded-2xl bg-slate-900 px-3 py-1 text-xs font-semibold text-white dark:bg-slate-100 dark:text-slate-950">
                    {candidate.ranking}
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{candidate.justification || `Score: ${candidate.matchScore}%`}</p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
            <h4 className="text-xl font-semibold">AI explanations</h4>
            <p className="mt-3 whitespace-pre-wrap text-sm text-slate-700 dark:text-slate-300">{analysis.explanation}</p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
            <h4 className="text-xl font-semibold">Suggested interview questions</h4>
            {analysis.interviewQuestions?.length ? (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-700 dark:text-slate-300">
                {analysis.interviewQuestions.map((question, index) => (
                  <li key={`question-${index}`}>{question}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">AI did not return structured questions. Please check the backend response.</p>
            )}
          </div>
        </div>
      )}
      <Toast message={toast?.message} variant={toast?.variant} onClose={() => setToast(null)} />
    </div>
  );
}

export default AIRecommendation;
