import { useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import AddCandidate from './pages/AddCandidate';
import CandidateList from './pages/CandidateList';
import JobMatch from './pages/JobMatch';
import AIRecommendation from './pages/AIRecommendation';
import Sidebar from './components/Sidebar';

const routes = [
  { path: '/', label: 'Dashboard' },
  { path: '/add-candidate', label: 'Add Candidate' },
  { path: '/candidates', label: 'Candidate List' },
  { path: '/job-match', label: 'Job Matching' },
  { path: '/ai-recommendation', label: 'AI Recommendation' },
];

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const saved = window.localStorage.getItem('theme') || 'light';
    setTheme(saved);
    document.documentElement.classList.toggle('dark', saved === 'dark');
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    window.localStorage.setItem('theme', next);
    document.documentElement.classList.toggle('dark', next === 'dark');
  };

  const layoutClass = useMemo(
    () => 'min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100',
    []
  );

  return (
    <BrowserRouter>
      <div className={layoutClass}>
        <div className="mx-auto flex min-h-screen max-w-[1600px] gap-6 px-4 py-6 lg:px-8">
          <Sidebar routes={routes} theme={theme} toggleTheme={toggleTheme} />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/add-candidate" element={<AddCandidate />} />
              <Route path="/candidates" element={<CandidateList />} />
              <Route path="/job-match" element={<JobMatch />} />
              <Route path="/ai-recommendation" element={<AIRecommendation />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
