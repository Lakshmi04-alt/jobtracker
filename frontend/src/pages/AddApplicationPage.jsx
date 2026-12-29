import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addApplication } from '../services/applicationService';

export default function AddApplicationPage() {
  const [form, setForm] = useState({
    companyName: '', jobRole: '', jobLink: '',
    location: '', applicationDate: '', notes: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await addApplication(form);
      navigate('/applications');
    } catch (err) {
      setError(err.response?.data?.companyName || err.response?.data?.jobRole || 'Failed to add application');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Add Application</h2>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Company Name *</label>
          <input style={styles.input} name="companyName" value={form.companyName} onChange={handleChange} required />

          <label style={styles.label}>Job Role *</label>
          <input style={styles.input} name="jobRole" value={form.jobRole} onChange={handleChange} required />

          <label style={styles.label}>Job Link</label>
          <input style={styles.input} name="jobLink" value={form.jobLink} onChange={handleChange} />

          <label style={styles.label}>Location</label>
          <input style={styles.input} name="location" value={form.location} onChange={handleChange} />

          <label style={styles.label}>Application Date</label>
          <input style={styles.input} type="date" name="applicationDate" value={form.applicationDate} onChange={handleChange} />

          <label style={styles.label}>Notes</label>
          <textarea style={styles.textarea} name="notes" value={form.notes} onChange={handleChange} rows={3} />

          <div style={styles.actions}>
            <button type="button" style={styles.cancelBtn} onClick={() => navigate('/applications')}>Cancel</button>
            <button type="submit" style={styles.submitBtn}>Save Application</button>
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
  error: { color: '#ef4444', marginBottom: '12px' },
  actions: { display: 'flex', justifyContent: 'flex-end', gap: '12px' },
  cancelBtn: { padding: '8px 16px', backgroundColor: '#e2e8f0', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  submitBtn: { padding: '8px 20px', backgroundColor: '#3b82f6', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' },
};
