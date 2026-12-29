import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getApplicationById, updateApplication } from '../services/applicationService';

const STATUSES = ['APPLIED','UNDER_REVIEW','SHORTLISTED','INTERVIEW','SELECTED','REJECTED','WITHDRAWN'];

export default function EditApplicationPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getApplicationById(id)
      .then((res) => setForm(res.data))
      .catch(() => setError('Failed to load application'));
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await updateApplication(id, form);
      navigate('/applications');
    } catch (err) {
      setError('Failed to update application');
    }
  };

  if (error) return <p style={{ color: 'red', padding: '24px' }}>{error}</p>;
  if (!form) return <p style={{ padding: '24px' }}>Loading...</p>;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Edit Application</h2>
        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Company Name *</label>
          <input style={styles.input} name="companyName" value={form.companyName || ''} onChange={handleChange} required />

          <label style={styles.label}>Job Role *</label>
          <input style={styles.input} name="jobRole" value={form.jobRole || ''} onChange={handleChange} required />

          <label style={styles.label}>Job Link</label>
          <input style={styles.input} name="jobLink" value={form.jobLink || ''} onChange={handleChange} />

          <label style={styles.label}>Location</label>
          <input style={styles.input} name="location" value={form.location || ''} onChange={handleChange} />

          <label style={styles.label}>Application Date</label>
          <input style={styles.input} type="date" name="applicationDate" value={form.applicationDate || ''} onChange={handleChange} />

          <label style={styles.label}>Status</label>
          <select style={styles.input} name="status" value={form.status || 'APPLIED'} onChange={handleChange}>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>

          <label style={styles.label}>Notes</label>
          <textarea style={styles.textarea} name="notes" value={form.notes || ''} onChange={handleChange} rows={3} />

          <div style={styles.actions}>
            <button type="button" style={styles.cancelBtn} onClick={() => navigate('/applications')}>Cancel</button>
            <button type="submit" style={styles.submitBtn}>Update</button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', justifyContent: 'center', padding: '32px', backgroundColor: '#f1f5f9', minHeight: '100vh' },
  card: { backgroundColor: '#fff', padding: '32px', borderRadius: '10px', width: '100%', maxWidth: '520px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' },
  title: { marginBottom: '20px', color: '#1e293b' },
  label: { display: 'block', marginBottom: '4px', fontSize: '0.9rem', color: '#475569', fontWeight: '500' },
  input: { display: 'block', width: '100%', padding: '10px', marginBottom: '14px', border: '1px solid #cbd5e1', borderRadius: '6px', boxSizing: 'border-box' },
  textarea: { display: 'block', width: '100%', padding: '10px', marginBottom: '14px', border: '1px solid #cbd5e1', borderRadius: '6px', boxSizing: 'border-box' },
  actions: { display: 'flex', justifyContent: 'flex-end', gap: '12px' },
  cancelBtn: { padding: '8px 16px', backgroundColor: '#e2e8f0', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  submitBtn: { padding: '8px 20px', backgroundColor: '#3b82f6', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' },
};
