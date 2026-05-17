import { useMemo, useState } from 'react';

function CandidateTable({ candidates, onSaveShortlist }) {
  const [search, setSearch] = useState('');
  const [experienceFilter, setExperienceFilter] = useState('');

  const filtered = useMemo(() => {
    const normalized = search.toLowerCase();
    return candidates.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(normalized) ||
        item.email.toLowerCase().includes(normalized) ||
        item.skills.join(' ').toLowerCase().includes(normalized);
      const matchesExperience = experienceFilter ? item.experience >= Number(experienceFilter) : true;
      return matchesSearch && matchesExperience;
    });
  }, [candidates, search, experienceFilter]);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 rounded-[28px] border border-slate-200 bg-white/90 p-5 shadow-card dark:border-slate-800 dark:bg-slate-900/90 md:grid-cols-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, email, or skill"
          className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
        />
        <input
          type="number"
          min="0"
          value={experienceFilter}
          onChange={(e) => setExperienceFilter(e.target.value)}
          placeholder="Min experience"
          className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
        />
      </div>

      <div className="overflow-hidden rounded-[28px] border border-slate-200 shadow-card dark:border-slate-800">
        <table className="w-full min-w-max divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-950">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-[0.2em] text-slate-500 dark:bg-slate-900 dark:text-slate-400">
            <tr>
              <th className="px-4 py-3">Candidate</th>
              <th className="px-4 py-3">Skills</th>
              <th className="px-4 py-3">Experience</th>
              <th className="px-4 py-3">Shortlist</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {filtered.map((candidate) => (
              <tr key={candidate._id} className="transition hover:bg-slate-50 dark:hover:bg-slate-900/80">
                <td className="px-4 py-4">
                  <p className="font-semibold">{candidate.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{candidate.email}</p>
                </td>
                <td className="px-4 py-4">
                  <div className="flex flex-wrap gap-2">
                    {candidate.skills.slice(0, 4).map((skill) => (
                      <span key={`${candidate._id}-${skill}`} className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                        {skill}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-4">{candidate.experience} yrs</td>
                <td className="px-4 py-4">
                  <button
                    type="button"
                    onClick={() => onSaveShortlist(candidate)}
                    className="rounded-2xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200">
                    Save
                  </button>
                </td>
              </tr>
            ))}
            {!filtered.length && (
              <tr>
                <td colSpan="4" className="px-4 py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                  No candidates found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CandidateTable;
