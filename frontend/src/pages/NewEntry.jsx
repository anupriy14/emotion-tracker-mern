import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createEntry } from '../utils/api';
import toast from 'react-hot-toast';

export default function NewEntry() {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return toast.error('Write something first!');
    
    setLoading(true);
    try {
      // Send only the text. The backend AI determines mood, score, and insight.
      await createEntry({ content });
      toast.success('Entry saved & analyzed by AI ✦');
      navigate('/');
    } catch (err) {
      toast.error('Failed to save entry');
    } finally { 
      setLoading(false); 
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>New Journal Entry</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          
          <div style={styles.field}>
            <label style={styles.label}>What's on your mind?</label>
            <textarea 
              className="input" 
              rows={10} 
              placeholder="Write freely… AI will automatically find your mood and generate insights."
              value={content} 
              onChange={e => setContent(e.target.value)}
              style={{resize:'vertical', lineHeight:1.8, fontFamily:'var(--font-serif)', fontSize:15}} 
            />
          </div>

          <div style={{display:'flex', gap:12, marginTop: 8}}>
            <button className="btn btn-primary" type="submit" disabled={loading} style={{flex:1, justifyContent:'center'}}>
              {loading ? '✦ Analyzing mood & generating insight…' : 'Save & Analyze Entry'}
            </button>
            <button className="btn btn-ghost" type="button" onClick={()=>navigate('/')}>Cancel</button>
          </div>

        </form>
      </div>
    </div>
  );
}

const styles = {
  page:{padding:'40px 20px', minHeight:'100vh'},
  container:{maxWidth:680, margin:'0 auto'},
  title:{fontSize:26, fontFamily:'var(--font-serif)', marginBottom:28},
  form:{display:'flex', flexDirection:'column', gap:24},
  field:{display:'flex', flexDirection:'column', gap:8},
  label:{fontSize:13, fontWeight:500, color:'var(--text-muted)'},
};