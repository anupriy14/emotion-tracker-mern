import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      toast.success('Account created!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.box}>
        <div style={styles.header}>
          <span style={styles.icon}>✦</span>
          <h1 style={styles.title}>Create Account</h1>
          <p style={styles.sub}>Start your journaling journey</p>
        </div>
        <form onSubmit={handleSubmit} style={styles.form}>
          {['name','email','password'].map(field => (
            <div key={field} style={styles.field}>
              <label style={styles.label}>{field.charAt(0).toUpperCase()+field.slice(1)}</label>
              <input className="input" type={field==='password'?'password':field==='email'?'email':'text'}
                placeholder={field==='name'?'Your name':field==='email'?'you@example.com':'••••••••'}
                value={form[field]} onChange={e=>setForm({...form,[field]:e.target.value})} required />
            </div>
          ))}
          <button className="btn btn-primary" type="submit" disabled={loading} style={{width:'100%',justifyContent:'center'}}>
            {loading ? 'Creating…' : 'Create account'}
          </button>
        </form>
        <p style={styles.switch}>Already have an account? <Link to="/login" style={{color:'var(--accent)'}}>Sign in</Link></p>
      </div>
    </div>
  );
}
const styles = {
  page:{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:20},
  box:{width:'100%',maxWidth:420,background:'var(--surface)',border:'1px solid var(--border)',borderRadius:'var(--radius)',padding:40},
  header:{textAlign:'center',marginBottom:32},
  icon:{fontSize:32,color:'var(--accent)',display:'block',marginBottom:8},
  title:{fontSize:28,fontFamily:'var(--font-serif)',fontWeight:600},
  sub:{fontSize:14,color:'var(--text-muted)',marginTop:6},
  form:{display:'flex',flexDirection:'column',gap:18},
  field:{display:'flex',flexDirection:'column',gap:6},
  label:{fontSize:13,fontWeight:500,color:'var(--text-muted)'},
  switch:{textAlign:'center',marginTop:24,fontSize:14,color:'var(--text-muted)'},
};
