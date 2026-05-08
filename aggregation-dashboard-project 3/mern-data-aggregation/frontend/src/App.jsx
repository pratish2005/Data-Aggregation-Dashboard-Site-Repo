import { useState, useEffect } from 'react';
import StatCard from './components/StatCard';
import BarChart from './components/BarChart';
import SortedTable from './components/SortedTable';
import GroupDetails from './components/GroupDetails';
import { aggregateAPI } from './api/api';
import './App.css';

export default function App() {
  const [groups, setGroups]   = useState([]);
  const [sorted, setSorted]   = useState([]);
  const [stats, setStats]     = useState({});
  const [loading, setLoading] = useState(true);
  const [tab, setTab]         = useState('overview');

  useEffect(() => {
    Promise.all([
      aggregateAPI.groups(),
      aggregateAPI.sorted(),
      aggregateAPI.stats(),
    ]).then(([g, s, st]) => {
      if (Array.isArray(g)) setGroups(g);
      if (Array.isArray(s)) setSorted(s);
      if (st && !st.error)  setStats(st);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="loading">Loading aggregation data…</div>;

  const TABS = [
    { key: 'overview', label: '📈 Group Overview' },
    { key: 'sorted',   label: '🏆 Sorted by Marks' },
    { key: 'groups',   label: '📂 Group Details' },
  ];

  return (
    <div className="app">
      <header className="app-header">
        <h1>📊 Data Aggregation Dashboard</h1>
        <p>MongoDB Aggregation Pipeline · ITER, SOA University · CSE 3839</p>
      </header>

      <main className="app-main">
        <div className="stats-grid">
          <StatCard label="Total Students" value={stats.total   ?? 0} color="#818cf8" />
          <StatCard label="Average Marks"  value={stats.average ?? 0} color="#38bdf8" />
          <StatCard label="Highest Marks"  value={stats.highest ?? 0} color="#4ade80" />
          <StatCard label="Lowest Marks"   value={stats.lowest  ?? 0} color="#f87171" />
        </div>

        <div className="tab-bar">
          {TABS.map((t) => (
            <button key={t.key} className={tab === t.key ? 'active' : ''} onClick={() => setTab(t.key)}>
              {t.label}
            </button>
          ))}
        </div>

        <div className="tab-content">
          {tab === 'overview' && <BarChart groups={groups} />}
          {tab === 'sorted'   && <SortedTable students={sorted} />}
          {tab === 'groups'   && <GroupDetails groups={groups} />}
        </div>
      </main>
    </div>
  );
}
