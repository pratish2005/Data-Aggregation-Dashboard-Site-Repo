const gradeColor = (m) => m >= 71 ? '#4ade80' : m >= 41 ? '#fbbf24' : '#f87171';
const gradeLabel = (m) => m >= 71 ? 'Distinction' : m >= 41 ? 'Pass' : 'Fail';
const MEDALS = ['🥇', '🥈', '🥉'];

export default function SortedTable({ students }) {
  return (
    <div>
      <p style={{ fontSize: '0.8125rem', color: '#6b7280', marginBottom: '0.75rem' }}>
        Pipeline: <code>$sort `{'{ marks: -1 }'}` → $project `{'{ name, marks }'}`</code>
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>#</th><th>Name</th><th>Reg No</th><th>Marks</th><th>Grade</th></tr>
          </thead>
          <tbody>
            {students.map((s, i) => (
              <tr key={i}>
                <td>{MEDALS[i] ?? <span style={{ color: '#6b7280' }}>{i + 1}</span>}</td>
                <td style={{ fontWeight: '600' }}>{s.name}</td>
                <td style={{ fontFamily: 'monospace', color: '#9ca3af' }}>{s.regNo}</td>
                <td style={{ fontWeight: '700', color: gradeColor(s.marks) }}>{s.marks}</td>
                <td><span style={{ fontSize: '0.75rem', padding: '0.25rem 0.625rem', borderRadius: '99px', background: `${gradeColor(s.marks)}18`, color: gradeColor(s.marks) }}>{gradeLabel(s.marks)}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
