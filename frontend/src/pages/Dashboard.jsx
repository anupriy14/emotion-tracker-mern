import { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getEntries, deleteEntry, getStats } from '../utils/api';
import EntryCard from '../components/EntryCard';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const COLORS = { 
  happy: '#f9c74f', sad: '#577590', anxious: '#f4845f', 
  angry: '#e63946', calm: '#43aa8b', excited: '#f77f00', 
  neutral: '#adb5bd' 
};

export default function Dashboard() {
  const [entries, setEntries] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    Promise.all([getEntries(), getStats()])
      .then(([entriesData, statsData]) => {
        setEntries(entriesData);
        setStats(statsData);
      })
      .catch((err) => {
        console.error('Failed to load dashboard data:', err);
        toast.error('Failed to load entries');
      })
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this entry?')) return;
    try {
      await deleteEntry(id);
      setEntries(prev => prev.filter(e => e._id !== id));
      const updatedStats = await getStats();
      setStats(updatedStats);
      toast.success('Entry deleted');
    } catch (err) {
      toast.error('Failed to delete entry');
    }
  };

  // pie data calculations
  const pieData = useMemo(() => {
    if (!stats?.moodCounts) return [];
    return Object.entries(stats.moodCounts).map(([name, value]) => ({ name, value }));
  }, [stats]);

  if (loading) {
    return (
      <div style={styles.loader}>
        Loading....
      </div>
    );
  }

  const hasEntries = entries.length > 0;

  return (
    <div style={styles.page}>
      {/* Hero Section */}
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Good to see you, {user?.name?.split(' ')[0]} ✦</h1>
        <p style={styles.heroSub}>What's on your mind today?</p>
        <Link to="/new" className="btn btn-primary" style={styles.ctaButton}>
          + Express yourself
        </Link>
      </div>

      {/* Analytics / Stats Breakdown  */}
      {stats && stats.total > 0 && (
        <div style={styles.statsGrid}>
          <div className="card" style={styles.statCard}>
            <div style={styles.statNum}>{stats.total}</div>
            <div style={styles.statLabel}>Total entries</div>
          </div>
          <div className="card" style={styles.statCard}>
            <div style={styles.statNum}>{stats.avgScore ?? '–'}</div>
            <div style={styles.statLabel}>Avg mood score</div>
          </div>
          <div className="card" style={{ ...styles.statCard, gridColumn: 'span 2' }}>
            <div style={styles.statLabel}>Mood breakdown</div>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie 
                  data={pieData} 
                  dataKey="value" 
                  nameKey="name" 
                  cx="50%" 
                  cy="50%" 
                  outerRadius={70} 
                  label={({ name }) => name}
                >
                  {pieData.map(entry => (
                    <Cell key={entry.name} fill={COLORS[entry.name] || '#aaa'} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    background: 'var(--surface)', 
                    border: '1px solid var(--border)', 
                    borderRadius: 8 
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Entry History Section */}
      <h2 style={styles.sectionTitle}>Your entries</h2>
      
      {!hasEntries ? (
        <div style={styles.empty}>
          <p style={styles.emptyText}>No entries yet. Start your journey and express yourself.</p>
        </div>
      ) : (
        <div style={styles.grid}>
          {entries.map(e => (
            <EntryCard key={e._id} entry={e} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { maxWidth: 960, margin: '0 auto', padding: '40px 20px' },
  loader: { padding: 40, textAlign: 'center', color: 'var(--text-muted)' },
  hero: { textAlign: 'center', padding: '48px 0 40px' },
  heroTitle: { fontSize: 36, fontFamily: 'var(--font-serif)', fontWeight: 600 },
  heroSub: { fontSize: 16, color: 'var(--text-muted)', marginTop: 8 },
  ctaButton: { display: 'inline-block', marginTop: 16, textDecoration: 'none' },
  statsGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 48 },
  statCard: { textAlign: 'center', padding: '24px 16px' },
  statNum: { fontSize: 40, fontWeight: 700, color: 'var(--accent)', fontFamily: 'var(--font-serif)' },
  statLabel: { fontSize: 13, color: 'var(--text-muted)', marginTop: 4 },
  sectionTitle: { fontSize: 20, fontWeight: 600, marginBottom: 20 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: 20 },
  empty: { 
    border: '2px dashed var(--border)', 
    borderRadius: '12px', 
    textAlign: 'center', 
    padding: '60px 32px', 
    backgroundColor: 'var(--surface-muted)' 
  },
  emptyText: { color: 'var(--text-muted)', marginBottom: 16, fontSize: '1rem' },
};