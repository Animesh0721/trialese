function MatchForm({ onSubmit, loading, buttonLabel = 'Run match' }) {
  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-[28px] border border-slate-200 bg-white/90 p-6 shadow-card dark:border-slate-800 dark:bg-slate-900/90">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          Required Skills
          <input
            name="requiredSkills"
            placeholder="React, Node.js"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          Preferred Skills
          <input
            name="preferredSkills"
            placeholder="TypeScript, AWS"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </label>
      </div>
      <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
        Minimum Experience
        <input
          type="number"
          name="minExperience"
          min="0"
          defaultValue="0"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
        />
      </label>
      <button type="submit" disabled={loading} className="btn-primary w-full">
        {loading ? 'Analyzing...' : buttonLabel}
      </button>
    </form>
  );
}

export default MatchForm;
