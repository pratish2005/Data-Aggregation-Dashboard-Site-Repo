const COLORS = { '0-40': '#ef4444', '41-70': '#f59e0b', '71-100': '#22c55e' };

export default function BarChart({ groups }) {
  const max = Math.max(...groups.map((g) => g.count), 1);
  return (
    <div className="card">
      <p className="card-title">Students by Mark Range</p>
      <p className="card-sub">Pipeline: <code>$bucket → $project</code></p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {groups.map((g) => (
          <div key={g.range}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.375rem' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: '600', color: COLORS[g.range] || '#6366f1' }}>
                {g.range}
              </span>
              <span style={{ fontSize: '0.875rem', fontWeight: '700', color: COLORS[g.range] || '#6366f1' }}>
                {g.count}
              </span>
            </div>
            <div style={{ height: '12px', background: '#1f2937', borderRadius: '99px', overflow: 'hidden' }}>
              <div style={{
                height: '100%',
                borderRadius: '99px',
                background: COLORS[g.range] || '#6366f1',
                width: `${(g.count / max) * 100}%`,
                transition: 'width 0.5s ease',
              }} />
            </div>
            <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
              {((g.count / groups.reduce((s, x) => s + x.count, 0)) * 100).toFixed(0)}% of total
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
