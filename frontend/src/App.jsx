import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'https://refactored-space-guacamole-v655r544pprjc695q-3000.app.github.dev/guestbook';

function App() {
  const [entries, setEntries] = useState([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.backgroundColor = "#F5EFEB"; 
    document.body.style.display = "flex";
    document.body.style.justifyContent = "center";
    document.body.style.minHeight = "100vh";
    document.body.style.fontFamily = '"Georgia", serif';
  }, []);

  const fetchEntries = async () => {
    try {
      const res = await axios.get(API_URL);
      setEntries(Array.isArray(res.data) ? res.data : []);
      setError(null);
    } catch (err) {
      setError("Connection issue. Check if Port 3000 is Public.");
    }
  };

  useEffect(() => { fetchEntries(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, { message });
        setEditingId(null);
      } else {
        await axios.post(API_URL, { name, message });
      }
      setName(''); setMessage(''); fetchEntries();
    } catch (err) { alert("Error saving message"); }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this message?")) {
      await axios.delete(`${API_URL}/${id}`);
      fetchEntries();
    }
  };

  const formatDate = (dateString) => {
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.avatar}>✨</div>
        <h1 style={styles.title}>Neichaela Padilla</h1>
        <p style={styles.subtitle}>FULLSTACK DEVELOPER</p>
        <p style={styles.bio}>This is my sample <strong>Guestbook</strong>.</p>
        
        <div style={styles.skillsContainer}>
          {['React', 'NestJS', 'PostgreSQL', 'TypeScript'].map(skill => (
            <span key={skill} style={styles.skillBadge}>{skill}</span>
          ))}
        </div>
      </header>

      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Guestbook</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input 
            style={styles.input}
            placeholder="Your Name" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            disabled={!!editingId}
            required 
          />
          <textarea 
            style={{...styles.input, minHeight: '80px'}}
            placeholder="Leave a note..." 
            value={message} 
            onChange={(e) => setMessage(e.target.value)} 
            required 
          />
          <button type="submit" style={styles.button}>
            {editingId ? 'Update Message' : 'Post Message'}
          </button>
        </form>
      </section>

      <section style={styles.listSection}>
        <h3 style={styles.listTitle}>Signatures ({entries.length})</h3>
        {entries.map((entry) => (
          <div key={entry.id} style={styles.card}>
            <div style={styles.cardHeader}>
              <span style={styles.cardName}>{entry.name}</span>
              <span style={styles.cardDate}>{formatDate(entry.created_at)}</span>
            </div>
            <p style={styles.msgText}>{entry.message}</p>
            <div style={styles.actions}>
              <button onClick={() => {setEditingId(entry.id); setName(entry.name); setMessage(entry.message);}} style={styles.editBtn}>Edit</button>
              <button onClick={() => handleDelete(entry.id)} style={styles.deleteBtn}>Delete</button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

const styles = {
  container: { 
    width: '100%',
    maxWidth: '800px', 
    padding: '60px 20px', 
    backgroundColor: '#F5EFEB', 
    color: '#2F4156',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    boxSizing: 'border-box'
  },
  header: { textAlign: 'center', marginBottom: '50px', width: '100%' },
  avatar: { fontSize: '50px', marginBottom: '10px' },
  title: { fontSize: '3.5rem', fontWeight: '400', color: '#2F4156', margin: '0', letterSpacing: '-1px' },
  subtitle: { fontSize: '1rem', letterSpacing: '4px', color: '#567C8D', textTransform: 'uppercase', marginTop: '10px' },
  bio: { fontSize: '1.2rem', color: '#2F4156', margin: '20px 0', fontFamily: 'sans-serif' },
  skillsContainer: { display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' },
  skillBadge: { padding: '8px 16px', background: '#567C8D', borderRadius: '4px', fontSize: '0.8rem', color: '#FFFFFF', fontFamily: 'sans-serif' },
  section: { 
    background: '#FFFFFF', 
    padding: '40px', 
    borderRadius: '8px', 
    border: '1px solid #C8D9E6', 
    marginBottom: '40px',
    width: '100%', 
    boxSizing: 'border-box',
    boxShadow: '0 10px 25px rgba(0,0,0,0.05)'
  },
  sectionTitle: { color: '#2F4156', marginTop: '0', fontSize: '2rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '15px' },
  input: { padding: '15px', border: '1px solid #C8D9E6', fontSize: '1rem', width: '100%', boxSizing: 'border-box' },
  button: { padding: '15px', background: '#2F4156', color: '#F5EFEB', border: 'none', cursor: 'pointer', fontWeight: 'bold', textTransform: 'uppercase' },
  listSection: { width: '100%' },
  listTitle: { color: '#567C8D', fontSize: '1.2rem', borderBottom: '1px solid #C8D9E6', paddingBottom: '10px' },
  card: { padding: '20px 0', borderBottom: '1px solid #C8D9E6' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  cardName: { fontWeight: 'bold', color: '#2F4156', fontSize: '1.1rem' },
  cardDate: { fontSize: '0.75rem', color: '#567C8D' },
  msgText: { fontSize: '1.1rem', color: '#2F4156', marginTop: '10px' },
  actions: { display: 'flex', gap: '15px', marginTop: '10px' },
  editBtn: { background: 'none', border: 'none', color: '#567C8D', cursor: 'pointer', textDecoration: 'underline' },
  deleteBtn: { background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', opacity: '0.8' },
};

export default App;