import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getApplications, deleteApplication, updateStatus } from '../services/applicationService';

const STATUSES = ['APPLIED','UNDER_REVIEW','SHORTLISTED','INTERVIEW','SELECTED','REJECTED','WITHDRAWN'];

export default function ApplicationsPage() {
  const [apps, setApps] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const load = () => {
    getApplications()
      .then((res) => setApps(res.data))
      .catch(() => setError('Failed to load applications'));
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this application?')) return;
    await deleteApplication(id);
    load();
  };

  const handleStatusChange = async (id, status) => {
    await updateStatus(id, status);
    load();
  };

  if (error) return <p style={{ color: 'red', padding: '24px' }}>{error}</p>;

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h2>My Applications</h2>
        <button style={styles.addBtn} onClick={() => navigate('/applications/add')}>+ Add Application</button>
      </div>

      {apps.length === 0
        ? <p>No applications yet. Click "Add Application" to start.</p>
        : (
          <table style={styles.table}>
            <thead style={styles.thead}>
              <tr>
                <th>Company</th><th>Role</th><th>Location</th>
                <th>Date</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {apps.map((a) => (
                <tr key={a.id} style={styles.row}>
                  <td>{a.companyName}</td>
                  <td>{a.jobRole}</td>
                  <td>{a.location || '-'}</td>
                  <td>{a.applicationDate || '-'}</td>
                  <td>
                    <select
                      value={a.status}
                      onChange={(e) => handleStatusChange(a.id, e.target.value)}
                      style={styles.select}
                    >
                      {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td>
                    <button style={styles.editBtn} onClick={() => navigate(`/applications/edit/${a.id}`)}>Edit</button>
                    <button style={styles.delBtn} onClick={() => handleDelete(a.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )
      }
    </div>
  );
}

const styles = {
  page: { padding: '24px', maxWidth: '1100px', margin: '0 auto' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  addBtn: { padding: '8px 18px', backgroundColor: '#3b82f6', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  thead: { backgroundColor: '#f1f5f9' },
  row: { borderBottom: '1px solid #e2e8f0' },
  select: { padding: '4px 8px', borderRadius: '4px', border: '1px solid #cbd5e1', fontSize: '0.85rem' },
  editBtn: { marginRight: '6px', padding: '4px 10px', backgroundColor: '#10b981', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  delBtn: { padding: '4px 10px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' },
};
