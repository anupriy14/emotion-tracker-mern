import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getEntry, deleteEntry } from '../utils/api';
import MoodBadge from '../components/MoodBadge';
import toast from 'react-hot-toast';

export default function EntryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [entry, setEntry] = useState(null);

  useEffect(() => {
    getEntry(id).then(setEntry).catch(()=>{ toast.error('Entry not found'); navigate('/'); });
  }, [id]);

  const handleDelete = async () => {
    if (!confirm('Delete this entry?')) return;
    await deleteEntry(id);
    toast.success('Entry deleted');
    navigate('/');
  };

  if (!entry) return <div style={{padding:40,textAlign:'center',color:'var(--text-muted)'}}>Loading…</div>;

  const date = new Date(entry.createdAt).toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'});

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <button className="btn btn-ghost" onClick={()=>navigate('/')} style={{marginBottom:24,fontSize:13}}>← Back</button>
        <div style={styles.meta}>
          <MoodBadge mood={entry.mood} size="lg" />
          <span style={styles.date}>{date}</span>
          {entry.moodScore && <span style={styles.score}>Score: {entry.moodScore}/10</span>}
        </div>
        <p style={styles.content}>{entry.content}</p>
        {entry.aiInsight && (
          <div style={styles.insight}>
            <div style={styles.insightHeader}>✦ AI Insight</div>
            <p style={styles.insightText}>{entry.aiInsight}</p>
          </div>
        )}
        {entry.tags?.length > 0 && (
          <div style={styles.tags}>
            {entry.tags.map(t=><span key={t} style={styles.tag}>#{t}</span>)}
          </div>
        )}
        <button className="btn btn-danger" onClick={handleDelete} style={{marginTop:32}}>Delete entry</button>
      </div>
    </div>
  );
}
const styles = {
  page:{padding:'40px 20px',minHeight:'100vh'},
  container:{maxWidth:700,margin:'0 auto'},
  meta:{display:'flex',alignItems:'center',gap:16,marginBottom:28,flexWrap:'wrap'},
  date:{color:'var(--text-muted)',fontSize:14},
  score:{fontSize:13,color:'var(--accent)',background:'var(--accent-glow)',padding:'4px 10px',borderRadius:100},
  content:{fontSize:17,lineHeight:1.9,fontFamily:'var(--font-serif)',color:'var(--text)',whiteSpace:'pre-wrap'},
  insight:{background:'var(--accent-glow)',border:'1px solid rgba(124,106,247,0.3)',borderRadius:12,padding:24,marginTop:28},
  insightHeader:{fontSize:12,fontWeight:700,color:'var(--accent)',marginBottom:10,letterSpacing:1},
  insightText:{fontSize:15,color:'var(--text)',lineHeight:1.8,fontFamily:'var(--font-serif)',fontStyle:'italic'},
  tags:{display:'flex',flexWrap:'wrap',gap:8,marginTop:20},
  tag:{fontSize:13,color:'var(--accent)',background:'var(--accent-glow)',padding:'4px 12px',borderRadius:100},
};
