const GROUP_COLORS = { '0-40': '#ef4444', '41-70': '#f59e0b', '71-100': '#22c55e' };

export default function GroupDetails({ groups }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {groups.map((g) => {
        const color = GROUP_COLORS[g.range] || '#6366f1';
        return (
          <div key={g.range} style={{
            background: `${color}0a`,
            border: `1px solid ${color}30`,
            borderRadius: '0.875rem',
            padding: '1rem',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <span style={{ fontWeight: '700', color }}>{g.range}</span>
              <span style={{ fontSize: '0.8125rem', background: `${color}15`, color, padding: '0.25rem 0.625rem', borderRadius: '99px' }}>
                {g.count} students
              </span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {(g.students || []).map((s, i) => (
                <div key={i} style={{
                  background: 'rgba(0,0,0,0.3)',
                  border: '1px solid #1f2937',
                  borderRadius: '0.5rem',
                  padding: '0.375rem 0.75rem',
                  fontSize: '0.8125rem',
                }}>
                  <span style={{ color: '#e5e7eb' }}>{s.name}</span>{' '}
                  <span style={{ color, fontWeight: '700', fontFamily: 'monospace' }}>({s.marks})</span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
