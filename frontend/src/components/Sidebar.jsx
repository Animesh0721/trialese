import { Link, useLocation } from 'react-router-dom';
import { FiHome, FiPlusCircle, FiList, FiTrendingUp, FiCpu, FiMoon, FiSun } from 'react-icons/fi';

const icons = {
  '/': FiHome,
  '/add-candidate': FiPlusCircle,
  '/candidates': FiList,
  '/job-match': FiTrendingUp,
  '/ai-recommendation': FiCpu,
};

function Sidebar({ routes, theme, toggleTheme }) {
  const location = useLocation();

  return (
    <aside className="hidden w-72 flex-col gap-6 rounded-[32px] border border-slate-200 bg-white/90 p-6 shadow-card backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/90 lg:flex">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Recruiter HQ</p>
        <h1 className="mt-3 text-2xl font-semibold">Shortlisting System</h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">Manage profiles, rank candidates, and improve decisions with AI.</p>
      </div>

      <nav className="space-y-2 pt-4">
        {routes.map((route) => {
          const Icon = icons[route.path] || FiHome;
          const active = location.pathname === route.path;
          return (
            <Link
              key={route.path}
              to={route.path}
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                active
                  ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/10 dark:bg-slate-100 dark:text-slate-950'
                  : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
              }`}>
              <Icon className="h-5 w-5" />
              {route.label}
            </Link>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={toggleTheme}
        className="mt-auto inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800">
        {theme === 'dark' ? <FiSun className="h-4 w-4" /> : <FiMoon className="h-4 w-4" />}
        {theme === 'dark' ? 'Light mode' : 'Dark mode'}
      </button>
    </aside>
  );
}

export default Sidebar;
