import React, { useEffect, useState } from 'react';

export default function App() {
  const [name, setName] = useState('');
  const [course, setCourse] = useState('');

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_BASE = 'http://localhost:5000';

  async function fetchStudents() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/students`);
      if (!res.ok) throw new Error(`GET /students failed: ${res.status}`);
      const data = await res.json();
      setStudents(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch students');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchStudents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    try {
      const payload = { name, course };

      const res = await fetch(`${API_BASE}/students`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => null);
        throw new Error(errData?.message || `POST /students failed: ${res.status}`);
      }

      // Reset form, then refetch list
      setName('');
      setCourse('');
      await fetchStudents();
    } catch (err) {
      setError(err.message || 'Failed to save student');
    }
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>MERN Data Flow Walkthrough</h1>

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.field}>
          <label style={styles.label}>
            Student Name
            <input
              style={styles.input}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., John"
              required
            />
          </label>
        </div>

        <div style={styles.field}>
          <label style={styles.label}>
            Course
            <input
              style={styles.input}
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              placeholder="e.g., React"
              required
            />
          </label>
        </div>

        <button style={styles.button} type="submit">
          Submit
        </button>
      </form>

      <div style={styles.status}>
        {loading && <p style={styles.muted}>Loading...</p>}
        {error && <p style={styles.error}>{error}</p>}
      </div>

      <h2 style={styles.subtitle}>Students</h2>

      <ul style={styles.list}>
        {students.map((s) => (
          <li key={s._id} style={styles.listItem}>
            <strong>{s.name}</strong> — <span style={styles.muted}>{s.course}</span>
          </li>
        ))}
      </ul>

      <p style={styles.note}>
        Tip: After submitting, the UI refetches from <code>/students</code> so new entries
        appear immediately.
      </p>
    </div>
  );
}

const styles = {
  page: {
    fontFamily:
      'system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif',
    padding: '2rem',
    maxWidth: 900,
    margin: '0 auto',
  },
  title: { margin: 0, fontSize: '1.8rem' },
  subtitle: { marginTop: '2rem', fontSize: '1.25rem' },
  form: {
    marginTop: '1rem',
    padding: '1rem',
    border: '1px solid #ddd',
    borderRadius: 12,
    display: 'grid',
    gap: '0.75rem',
  },
  field: { display: 'grid', gap: 6 },
  label: { display: 'grid', gap: 6, fontWeight: 600 },
  input: {
    padding: '0.65rem 0.8rem',
    borderRadius: 10,
    border: '1px solid #ccc',
    fontSize: '1rem',
  },
  button: {
    padding: '0.75rem 1rem',
    borderRadius: 10,
    border: 'none',
    background: '#2563eb',
    color: 'white',
    fontWeight: 700,
    cursor: 'pointer',
  },
  status: { minHeight: 24 },
  muted: { color: '#555' },
  error: { color: '#b91c1c', fontWeight: 600 },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'grid',
    gap: '0.6rem',
  },
  listItem: {
    padding: '0.8rem 0.9rem',
    border: '1px solid #e5e7eb',
    borderRadius: 12,
    background: '#f9fafb',
  },
  note: { marginTop: '1rem', color: '#666', fontSize: '0.95rem' },
};

