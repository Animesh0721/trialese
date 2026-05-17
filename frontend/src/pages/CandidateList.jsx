import { useEffect, useState } from 'react';
import CandidateTable from '../components/CandidateTable';
import { fetchCandidates } from '../services/api';
import Toast from '../components/Toast';

function CandidateList() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetchCandidates()
      .then((res) => setCandidates(res.data))
      .catch(() => setToast({ message: 'Unable to load candidates.', variant: 'error' }))
      .finally(() => setLoading(false));
  }, []);

  const saveShortlist = (candidate) => {
    const existing = JSON.parse(window.localStorage.getItem('shortlist') || '[]');
    const updated = [candidate, ...existing.filter((item) => item._id !== candidate._id)];
    window.localStorage.setItem('shortlist', JSON.stringify(updated));
    setToast({ message: `${candidate.name} added to shortlist.`, variant: 'success' });
  };

  return (
    <div className="space-y-6">
      <div className="card-glow">
        <h2 className="text-3xl font-semibold">Candidate List</h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Browse all candidates and save top performers to your shortlist.</p>
      </div>
      {loading ? (
        <div className="card-glow text-center py-14">Loading candidates...</div>
      ) : (
        <CandidateTable candidates={candidates} onSaveShortlist={saveShortlist} />
      )}
      <Toast message={toast?.message} variant={toast?.variant} onClose={() => setToast(null)} />
    </div>
  );
}

export default CandidateList;
