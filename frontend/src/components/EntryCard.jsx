import { Link } from 'react-router-dom';
import MoodBadge from './MoodBadge';

export default function EntryCard({ entry, onDelete }) {
  console.log("Entry", entry);
  const date = new Date(entry.createdAt).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  });

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <MoodBadge mood={entry.mood} />
        <span style={styles.date}>{date}</span>
      </div>
      <p style={styles.content}>{entry.content.slice(0, 160)}{entry.content.length > 160 ? '…' : ''}</p>
      {entry.aiInsight && (
        <div style={styles.insight}>
          <span style={styles.insightIcon}>✦ AI Insight</span>
          <p style={styles.insightText}>{entry.aiInsight.slice(0, 120)}…</p>
        </div>
      )}
      {entry.tags?.length > 0 && (
        <div style={styles.tags}>
          {entry.tags.map(t => <span key={t} style={styles.tag}>#{t}</span>)}
        </div>
      )}
      <div style={styles.actions}>
        <Link to={`/entry/${entry._id}`} className="btn btn-ghost" style={{ fontSize: 13, padding: '6px 14px' }}>
          Read more
        </Link>
        <button onClick={() => onDelete(entry._id)} className="btn btn-danger" style={{ fontSize: 13, padding: '6px 14px' }}>
          Delete
        </button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    padding: 24, display: 'flex', flexDirection: 'column', gap: 14,
    transition: 'border-color 0.2s',
  },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  date: { fontSize: 12, color: 'var(--text-muted)' },
  content: { fontSize: 14, color: 'var(--text)', lineHeight: 1.7, fontFamily: 'var(--font-serif)' },
  insight: {
    background: 'var(--accent-glow)',
    border: '1px solid rgba(124,106,247,0.3)',
    borderRadius: 8, padding: '10px 14px',
  },
  insightIcon: { fontSize: 11, color: 'var(--accent)', fontWeight: 700, display: 'block', marginBottom: 4 },
  insightText: { fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6 },
  tags: { display: 'flex', flexWrap: 'wrap', gap: 6 },
  tag: { fontSize: 12, color: 'var(--accent)', background: 'var(--accent-glow)', padding: '2px 8px', borderRadius: 100 },
  actions: { display: 'flex', gap: 8 },
};
