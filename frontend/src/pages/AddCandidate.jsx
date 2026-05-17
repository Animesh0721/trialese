import { useState } from 'react';
import CandidateForm from '../components/CandidateForm';
import { createCandidate } from '../services/api';
import Toast from '../components/Toast';

function AddCandidate() {
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleSubmit = async (payload) => {
    setLoading(true);
    try {
      await createCandidate(payload);
      setToast({ message: 'Candidate successfully added.', variant: 'success' });
    } catch (error) {
      const message = error?.response?.data?.message || 'Failed to save candidate.';
      setToast({ message, variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="card-glow">
        <h2 className="text-3xl font-semibold">Add Candidate</h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">Create a new profile and store it in the candidate database.</p>
      </div>
      <CandidateForm onSubmit={handleSubmit} loading={loading} />
      <Toast message={toast?.message} variant={toast?.variant} onClose={() => setToast(null)} />
    </div>
  );
}

export default AddCandidate;
