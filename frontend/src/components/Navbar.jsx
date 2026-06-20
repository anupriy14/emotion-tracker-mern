import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>
        <span style={styles.icon}>✦</span>
        <span style={styles.brandText}>MoodJournal</span>
      </Link>
      {user && (
        <div style={styles.right}>
          <span style={styles.greeting}>Hi, {user.name.split(' ')[0]} 👋</span>
          {/* <Link to="/new" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '13px' }}>
            + New Entry
          </Link> */}
          <button onClick={handleLogout} className="btn btn-ghost" style={{ padding: '8px 16px', fontSize: '13px' }}>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '16px 32px',
    background: 'rgba(15,15,20,0.8)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid var(--border)',
    position: 'sticky', top: 0, zIndex: 100,
  },
  brand: { display: 'flex', alignItems: 'center', gap: 10 },
  icon: { fontSize: 20, color: 'var(--accent)' },
  brandText: { fontSize: 18, fontWeight: 700, fontFamily: 'var(--font-serif)', color: 'var(--text)' },
  right: { display: 'flex', alignItems: 'center', gap: 12 },
  greeting: { fontSize: 14, color: 'var(--text-muted)' },
};
