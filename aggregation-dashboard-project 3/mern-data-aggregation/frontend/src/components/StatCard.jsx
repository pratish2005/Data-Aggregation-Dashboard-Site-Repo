export default function StatCard({ label, value, color }) {
  return (
    <div style={{
      background: `${color}12`,
      border: `1px solid ${color}30`,
      borderRadius: '0.75rem',
      padding: '0.875rem',
      textAlign: 'center',
    }}>
      <div style={{ fontSize: '1.5rem', fontWeight: '700', color }}>{value}</div>
      <div style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '0.25rem' }}>{label}</div>
    </div>
  );
}
