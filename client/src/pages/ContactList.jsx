import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionTitle } from '../components/Reveal.jsx';

const KEY = 'nj_admin_key';

export default function ContactList() {
  const [key, setKey] = useState(() => sessionStorage.getItem(KEY) || '');
  const [input, setInput] = useState('');
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState('');

  const load = useCallback(async (k) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/contacts', { headers: { 'x-admin-key': k || '' } });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw Object.assign(new Error(data.error || 'Failed to load'), { status: res.status });
      sessionStorage.setItem(KEY, k || '');
      setRows(data);
    } catch (e) {
      setRows(null);
      if (e.status === 401) { sessionStorage.removeItem(KEY); setKey(''); if (k) setError('Wrong passcode'); }
      else setError(e.message);
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { load(key); /* eslint-disable-next-line */ }, []);

  const unlock = (e) => { e.preventDefault(); setKey(input); load(input); };
  const remove = async (id) => {
    if (!confirm('Delete this contact?')) return;
    await fetch(`/api/contacts/${id}`, { method: 'DELETE', headers: { 'x-admin-key': key } });
    setRows((r) => r.filter((x) => x._id !== id));
  };

  const filtered = (rows || []).filter((r) =>
    [r.name, r.college, r.city, r.district, r.email, r.phone].join(' ').toLowerCase().includes(q.toLowerCase())
  );

  const locked = !rows;

  return (
    <motion.main className="list-page" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <SectionTitle kicker="Contact List" title="People who want to connect" />

      {locked ? (
        <form className="card glass lock" onSubmit={unlock}>
          <div className="big-icon">🔐</div>
          <p>This list contains visitors' personal details, so it's protected. Enter the owner passcode to view it.</p>
          <input type="password" placeholder="Passcode" value={input} onChange={(e) => setInput(e.target.value)} />
          <button className="btn primary" disabled={loading}>{loading ? 'Checking…' : 'Unlock'}</button>
          {error && <p className="note err">⚠️ {error}</p>}
        </form>
      ) : (
        <>
          <div className="list-bar">
            <input placeholder="🔎 Search name, college, city, email…" value={q} onChange={(e) => setQ(e.target.value)} />
            <span className="badge">{filtered.length} contact{filtered.length === 1 ? '' : 's'}</span>
            <button className="btn ghost" onClick={() => load(key)}>↻ Refresh</button>
          </div>
          {filtered.length === 0 ? (
            <p className="empty">No contacts yet. Submitted details will appear here.</p>
          ) : (
            <div className="cards">
              <AnimatePresence>
                {filtered.map((c, i) => (
                  <motion.div
                    key={c._id}
                    layout
                    className="card glass person"
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ delay: Math.min(i * 0.05, 0.5) }}
                    whileHover={{ y: -6 }}
                  >
                    <div className="avatar">{c.name.charAt(0).toUpperCase()}</div>
                    <div className="who">
                      <h3>{c.name}</h3>
                      <small>{c.college} · Age {c.age}</small>
                    </div>
                    <ul>
                      <li>📍 {c.city}, {c.district}</li>
                      <li><a href={`mailto:${c.email}`}>✉️ {c.email}</a></li>
                      <li><a href={`tel:${c.phone}`}>📞 {c.phone}</a></li>
                      <li className="muted">🕒 {new Date(c.createdAt).toLocaleString()}</li>
                    </ul>
                    <button className="del" onClick={() => remove(c._id)} aria-label="Delete">🗑</button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </>
      )}
    </motion.main>
  );
}
