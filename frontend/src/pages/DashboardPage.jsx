import { useEffect, useState } from 'react';
import { getDashboard } from '../services/dashboardService';
import { useAuth } from '../context/AuthContext';

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    getDashboard()
      .then((res) => setData(res.data))
      .catch(() => setError('Failed to load dashboard'));
  }, []);

  if (error) return <p style={{ color: 'red', padding: '24px' }}>{error}</p>;
  if (!data) return <p style={{ padding: '24px' }}>Loading...</p>;

  const stats = [
    { label: 'Total', value: data.totalApplications, color: '#3b82f6' },
    { label: 'Applied', value: data.applied, color: '#6366f1' },
    { label: 'Under Review', value: data.underReview, color: '#f59e0b' },
    { label: 'Shortlisted', value: data.shortlisted, color: '#8b5cf6' },
    { label: 'Interviews', value: data.interviews, color: '#0ea5e9' },
    { label: 'Selected', value: data.selected, color: '#10b981' },
    { label: 'Rejected', value: data.rejected, color: '#ef4444' },
    { label: 'Withdrawn', value: data.withdrawn, color: '#94a3b8' },
  ];

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>Welcome, {user?.name} 👋</h2>

      <div style={styles.grid}>
        {stats.map((s) => (
          <div key={s.label} style={{ ...styles.card, borderTop: `4px solid ${s.color}` }}>
            <p style={styles.label}>{s.label}</p>
            <p style={{ ...styles.value, color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      <h3 style={styles.section}>Recent Applications</h3>
      {data.recentApplications.length === 0
        ? <p>No applications yet.</p>
        : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th>Company</th><th>Role</th><th>Date</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {data.recentApplications.map((a) => (
                <tr key={a.id}>
                  <td>{a.companyName}</td>
                  <td>{a.jobRole}</td>
                  <td>{a.applicationDate || '-'}</td>
                  <td><span style={{ ...styles.badge, backgroundColor: statusColor(a.status) }}>{a.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )
      }

      <h3 style={styles.section}>Upcoming Interviews</h3>
      {data.upcomingInterviews.length === 0
        ? <p>No upcoming interviews.</p>
        : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th>Company</th><th>Role</th><th>Round</th><th>Date</th><th>Type</th>
              </tr>
            </thead>
            <tbody>
              {data.upcomingInterviews.map((i) => (
                <tr key={i.id}>
                  <td>{i.companyName}</td>
                  <td>{i.jobRole}</td>
                  <td>{i.interviewRound}</td>
                  <td>{i.interviewDate?.replace('T', ' ')}</td>
                  <td>{i.interviewType}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )
      }
    </div>
  );
}

function statusColor(status) {
  const map = {
    APPLIED: '#6366f1', UNDER_REVIEW: '#f59e0b', SHORTLISTED: '#8b5cf6',
    INTERVIEW: '#0ea5e9', SELECTED: '#10b981', REJECTED: '#ef4444', WITHDRAWN: '#94a3b8',
  };
  return map[status] || '#64748b';
}

const styles = {
  page: { padding: '24px', maxWidth: '1100px', margin: '0 auto' },
  heading: { marginBottom: '24px', color: '#1e293b' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '16px', marginBottom: '32px' },
  card: { backgroundColor: '#fff', borderRadius: '10px', padding: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', textAlign: 'center' },
  label: { fontSize: '0.85rem', color: '#64748b', margin: '0 0 8px' },
  value: { fontSize: '2rem', fontWeight: 'bold', margin: 0 },
  section: { margin: '24px 0 12px', color: '#1e293b' },
  table: { width: '100%', borderCollapse: 'collapse', backgroundColor: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  badge: { padding: '3px 10px', borderRadius: '20px', color: '#fff', fontSize: '0.8rem' },
};
