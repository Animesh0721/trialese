function Toast({ message, variant = 'success', onClose }) {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 w-[320px] rounded-3xl border border-slate-200 bg-white px-5 py-4 text-sm shadow-xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className={`font-semibold ${variant === 'success' ? 'text-emerald-600' : 'text-rose-600'}`}>{variant === 'success' ? 'Success' : 'Error'}</p>
          <p className="mt-1 text-slate-700 dark:text-slate-300">{message}</p>
        </div>
        <button onClick={onClose} className="text-slate-400 transition hover:text-slate-700 dark:hover:text-white">✕</button>
      </div>
    </div>
  );
}

export default Toast;
