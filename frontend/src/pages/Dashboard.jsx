import { useEffect, useMemo, useState } from 'react';
import { fetchCandidates } from '../services/api';
import Toast from '../components/Toast';

function Dashboard() {
  const [candidates, setCandidates] = useState([]);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchCandidates()
      .then((res) => setCandidates(res.data))
      .catch(() => setToast({ message: 'Unable to load candidates.', variant: 'error' }))
      .finally(() => setLoading(false));
  }, []);

  const shortlist = useMemo(() => {
    const saved = window.localStorage.getItem('shortlist');
    return saved ? JSON.parse(saved) : [];
  }, [candidates]);

  const experienceBuckets = useMemo(() => {
    const buckets = { '0-2': 0, '3-5': 0, '6-8': 0, '9+': 0 };
    candidates.forEach((item) => {
      if (item.experience <= 2) buckets['0-2'] += 1;
      else if (item.experience <= 5) buckets['3-5'] += 1;
      else if (item.experience <= 8) buckets['6-8'] += 1;
      else buckets['9+'] += 1;
    });
    return buckets;
  }, [candidates]);

  return (
    <div className="space-y-6">
      <div className="card-glow">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">Dashboard</p>
            <h2 className="mt-3 text-3xl font-semibold">Recruiter Insights</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">Your candidate pool and shortlist are updated in real time.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-950">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Candidates</p>
              <p className="mt-3 text-3xl font-semibold">{candidates.length}</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-950">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Saved shortlist</p>
              <p className="mt-3 text-3xl font-semibold">{shortlist.length}</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-950">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Loading state</p>
              <p className="mt-3 text-3xl font-semibold">{loading ? 'Refreshing' : 'Ready'}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card-glow">
          <h3 className="text-xl font-semibold">Candidate distribution</h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Experience breakdown of your current database.</p>
          <div className="mt-6 space-y-4">
            {Object.entries(experienceBuckets).map(([label, count]) => (
              <div key={label} className="space-y-2">
                <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
                  <span>{label}</span>
                  <span>{count}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-slate-900 to-slate-500 dark:from-slate-100 dark:to-slate-400"
                    style={{ width: `${candidates.length ? (count / candidates.length) * 100 : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card-glow lg:col-span-2">
          <h3 className="text-xl font-semibold">Shortlist-ready profiles</h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Everyone saved for follow-up and interview prep.</p>
          {shortlist.length ? (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {shortlist.slice(0, 4).map((candidate) => (
                <div key={candidate._id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                  <p className="font-semibold">{candidate.name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{candidate.email}</p>
                  <p className="mt-2 text-sm">{candidate.experience} years exp</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-6 text-sm text-slate-600 dark:text-slate-400">No candidates saved yet. Use the Candidate List page to build your shortlist.</p>
          )}
        </div>
      </div>

      <Toast message={toast?.message} variant={toast?.variant} onClose={() => setToast(null)} />
    </div>
  );
}

export default Dashboard;
