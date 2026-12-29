import { useEffect, useState } from 'react';
import { getApplications } from '../services/applicationService';
import { createFollowUp, getFollowUpsByApplication, markCompleted, deleteFollowUp, getUpcomingFollowUps } from '../services/followUpService';

export default function FollowUpsPage() {
  const [apps, setApps] = useState([]);
  const [selectedApp, setSelectedApp] = useState('');
  const [followUps, setFollowUps] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [form, setForm] = useState({ followUpDate: '', notes: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    getApplications().then((res) => setApps(res.data));
    getUpcomingFollowUps().then((res) => setUpcoming(res.data));
  }, []);

  const loadFollowUps = (appId) => {
    if (!appId) return;
    getFollowUpsByApplication(appId).then((res) => setFollowUps(res.data));
  };

  const handleAppChange = (e) => {
    setSelectedApp(e.target.value);
    loadFollowUps(e.target.value);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await createFollowUp({ ...form, applicationId: parseInt(selectedApp) });
      setForm({ followUpDate: '', notes: '' });
      loadFollowUps(selectedApp);
      getUpcomingFollowUps().then((res) => setUpcoming(res.data));
    } catch {
      setError('Failed to create follow-up');
    }
  };

  const handleComplete = async (id) => {
    await markCompleted(id);
    loadFollowUps(selectedApp);
    getUpcomingFollowUps().then((res) => setUpcoming(res.data));
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this follow-up?')) return;
    await deleteFollowUp(id);
    loadFollowUps(selectedApp);
  };

  return (
    <div style={styles.page}>
      <h2>Follow-up Management</h2>

      {upcoming.length > 0 && (
        <>
          <h3 style={{ color: '#ef4444' }}>⚠️ Overdue / Due Today</h3>
          <table style={styles.table}>
            <thead style={styles.thead}>
              <tr><th>Company</th><th>Role</th><th>Due Date</th><th>Notes</th><th>Action</th></tr>
            </thead>
            <tbody>
              {upcoming.map((f) => (
                <tr key={f.id} style={styles.row}>
                  <td>{f.companyName}</td>
                  <td>{f.jobRole}</td>
                  <td>{f.followUpDate}</td>
                  <td>{f.notes || '-'}</td>
                  <td><button style={styles.completeBtn} onClick={() => handleComplete(f.id)}>✓ Done</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      <div style={{ marginTop: '24px' }}>
        <label style={styles.label}>Select Application</label>
        <select style={styles.select} value={selectedApp} onChange={handleAppChange}>
          <option value="">-- Select --</option>
          {apps.map((a) => <option key={a.id} value={a.id}>{a.companyName} — {a.jobRole}</option>)}
        </select>
      </div>

      {selectedApp && (
        <>
          <h3 style={{ marginTop: '24px' }}>Add Follow-up</h3>
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <form onSubmit={handleSubmit} style={styles.form}>
            <input style={styles.input} type="date" name="followUpDate" value={form.followUpDate} onChange={handleChange} required />
            <input style={styles.input} name="notes" value={form.notes} onChange={handleChange} placeholder="Notes" />
            <button type="submit" style={styles.btn}>Add</button>
          </form>

          <h3 style={{ marginTop: '24px' }}>Follow-ups for this Application</h3>
          {followUps.length === 0
            ? <p>No follow-ups yet.</p>
            : (
              <table style={styles.table}>
                <thead style={styles.thead}>
                  <tr><th>Date</th><th>Notes</th><th>Status</th><th>Actions</th></tr>
                </thead>
                <tbody>
                  {followUps.map((f) => (
                    <tr key={f.id} style={styles.row}>
                      <td>{f.followUpDate}</td>
                      <td>{f.notes || '-'}</td>
                      <td>
                        <span style={{ color: f.completed ? '#10b981' : '#f59e0b', fontWeight: '500' }}>
                          {f.completed ? '✓ Done' : 'Pending'}
                        </span>
                      </td>
                      <td>
                        {!f.completed && <button style={styles.completeBtn} onClick={() => handleComplete(f.id)}>✓ Done</button>}
                        <button style={styles.delBtn} onClick={() => handleDelete(f.id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )
          }
        </>
      )}
    </div>
  );
}

const styles = {
  page: { padding: '24px', maxWidth: '1000px', margin: '0 auto' },
  label: { display: 'block', marginBottom: '6px', fontWeight: '500', color: '#475569' },
  select: { padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', width: '360px' },
  form: { display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '8px' },
  input: { padding: '10px', border: '1px solid #cbd5e1', borderRadius: '6px', minWidth: '180px' },
  btn: { padding: '10px 20px', backgroundColor: '#3b82f6', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  thead: { backgroundColor: '#f1f5f9' },
  row: { borderBottom: '1px solid #e2e8f0' },
  completeBtn: { marginRight: '6px', padding: '4px 10px', backgroundColor: '#10b981', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  delBtn: { padding: '4px 10px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' },
};
