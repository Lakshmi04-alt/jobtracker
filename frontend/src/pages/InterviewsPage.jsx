import { useEffect, useState } from 'react';
import { getApplications } from '../services/applicationService';
import { scheduleInterview, getInterviewsByApplication, deleteInterview } from '../services/interviewService';

export default function InterviewsPage() {
  const [apps, setApps] = useState([]);
  const [selectedApp, setSelectedApp] = useState('');
  const [interviews, setInterviews] = useState([]);
  const [form, setForm] = useState({ interviewDate: '', interviewRound: '', interviewType: '', meetingLink: '', notes: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    getApplications().then((res) => setApps(res.data));
  }, []);

  const loadInterviews = (appId) => {
    if (!appId) return;
    getInterviewsByApplication(appId).then((res) => setInterviews(res.data));
  };

  const handleAppChange = (e) => {
    setSelectedApp(e.target.value);
    loadInterviews(e.target.value);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await scheduleInterview({ ...form, applicationId: parseInt(selectedApp) });
      setForm({ interviewDate: '', interviewRound: '', interviewType: '', meetingLink: '', notes: '' });
      loadInterviews(selectedApp);
    } catch {
      setError('Failed to schedule interview');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this interview?')) return;
    await deleteInterview(id);
    loadInterviews(selectedApp);
  };

  return (
    <div style={styles.page}>
      <h2>Interview Management</h2>

      <label style={styles.label}>Select Application</label>
      <select style={styles.select} value={selectedApp} onChange={handleAppChange}>
        <option value="">-- Select --</option>
        {apps.map((a) => <option key={a.id} value={a.id}>{a.companyName} — {a.jobRole}</option>)}
      </select>

      {selectedApp && (
        <>
          <h3 style={{ marginTop: '24px' }}>Schedule Interview</h3>
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <form onSubmit={handleSubmit} style={styles.form}>
            <input style={styles.input} type="datetime-local" name="interviewDate" value={form.interviewDate} onChange={handleChange} placeholder="Interview Date & Time" />
            <input style={styles.input} name="interviewRound" value={form.interviewRound} onChange={handleChange} placeholder="Round (e.g. Technical, HR)" />
            <input style={styles.input} name="interviewType" value={form.interviewType} onChange={handleChange} placeholder="Type (Online / Offline)" />
            <input style={styles.input} name="meetingLink" value={form.meetingLink} onChange={handleChange} placeholder="Meeting Link" />
            <input style={styles.input} name="notes" value={form.notes} onChange={handleChange} placeholder="Notes" />
            <button type="submit" style={styles.btn}>Schedule</button>
          </form>

          <h3 style={{ marginTop: '24px' }}>Scheduled Interviews</h3>
          {interviews.length === 0
            ? <p>No interviews scheduled yet.</p>
            : (
              <table style={styles.table}>
                <thead style={styles.thead}>
                  <tr><th>Round</th><th>Type</th><th>Date</th><th>Link</th><th>Notes</th><th>Action</th></tr>
                </thead>
                <tbody>
                  {interviews.map((i) => (
                    <tr key={i.id} style={styles.row}>
                      <td>{i.interviewRound}</td>
                      <td>{i.interviewType}</td>
                      <td>{i.interviewDate?.replace('T', ' ')}</td>
                      <td>{i.meetingLink ? <a href={i.meetingLink} target="_blank" rel="noreferrer">Join</a> : '-'}</td>
                      <td>{i.notes || '-'}</td>
                      <td><button style={styles.delBtn} onClick={() => handleDelete(i.id)}>Delete</button></td>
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
  form: { display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'flex-end', marginBottom: '8px' },
  input: { padding: '10px', border: '1px solid #cbd5e1', borderRadius: '6px', minWidth: '200px' },
  btn: { padding: '10px 20px', backgroundColor: '#3b82f6', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  thead: { backgroundColor: '#f1f5f9' },
  row: { borderBottom: '1px solid #e2e8f0' },
  delBtn: { padding: '4px 10px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' },
};
