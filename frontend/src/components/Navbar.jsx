import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <span style={styles.brand}>📋 Job Tracker</span>
      {user && (
        <div style={styles.links}>
          <Link to="/dashboard" style={styles.link}>Dashboard</Link>
          <Link to="/applications" style={styles.link}>Applications</Link>
          <Link to="/interviews" style={styles.link}>Interviews</Link>
          <Link to="/followups" style={styles.link}>Follow-ups</Link>
          <Link to="/chat" style={styles.link}>🤖 AI Chat</Link>
          <span style={styles.name}>👤 {user.name}</span>
          <button onClick={handleLogout} style={styles.btn}>Logout</button>
        </div>
      )}
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '12px 24px', backgroundColor: '#1e293b', color: '#fff',
  },
  brand: { fontSize: '1.2rem', fontWeight: 'bold' },
  links: { display: 'flex', alignItems: 'center', gap: '16px' },
  link: { color: '#94a3b8', textDecoration: 'none', fontSize: '0.95rem' },
  name: { color: '#e2e8f0', fontSize: '0.9rem' },
  btn: {
    padding: '6px 14px', backgroundColor: '#ef4444', color: '#fff',
    border: 'none', borderRadius: '6px', cursor: 'pointer',
  },
};
