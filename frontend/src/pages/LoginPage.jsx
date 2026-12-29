import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/authService';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await login(form);
      loginUser(res.data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Login</h2>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <input style={styles.input} type="email" name="email"
            placeholder="Email" value={form.email} onChange={handleChange} required />
          <input style={styles.input} type="password" name="password"
            placeholder="Password" value={form.password} onChange={handleChange} required />
          <button style={styles.btn} type="submit">Login</button>
        </form>
        <p style={styles.footer}>
          No account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f1f5f9' },
  card: { backgroundColor: '#fff', padding: '32px', borderRadius: '10px', width: '360px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' },
  title: { marginBottom: '20px', textAlign: 'center', color: '#1e293b' },
  input: { display: 'block', width: '100%', padding: '10px', marginBottom: '14px', border: '1px solid #cbd5e1', borderRadius: '6px', boxSizing: 'border-box' },
  btn: { width: '100%', padding: '10px', backgroundColor: '#3b82f6', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '1rem' },
  error: { color: '#ef4444', marginBottom: '12px', textAlign: 'center' },
  footer: { marginTop: '14px', textAlign: 'center', fontSize: '0.9rem' },
};
