import { useState } from 'react';
import { motion } from 'framer-motion';
import Reveal, { SectionTitle } from '../components/Reveal.jsx';
import Tilt from '../components/Tilt.jsx';
import Typewriter from '../components/Typewriter.jsx';
import Counter from '../components/Counter.jsx';
import { profile, education, skillGroups, internship, achievements, projects, languages } from '../data.js';

const page = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.5 } },
  exit: { opacity: 0, transition: { duration: 0.25 } },
};

const stagger = { show: { transition: { staggerChildren: 0.12 } } };
const rise = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.7 } } };

function Hero() {
  return (
    <section className="hero" id="home">
      <motion.div className="hero-text" variants={stagger} initial="hidden" animate="show">
        <motion.span variants={rise} className="hello">👋 Hello, I'm</motion.span>
        <motion.h1 variants={rise}>
          <span className="grad">{profile.name}</span>
        </motion.h1>
        <motion.h3 variants={rise}>
          I'm a <Typewriter words={profile.roles} />
        </motion.h3>
        <motion.p variants={rise} className="lead">
          B.Tech AI &amp; Data Science student turning raw data into meaningful insights with Python, SQL and Machine Learning.
        </motion.p>
        <motion.div variants={rise} className="cta">
          <button className="btn primary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            Get in touch <span>→</span>
          </button>
          <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </motion.div>
        <motion.div variants={rise} className="stats">
          <div><b><Counter to={2028} /></b><small>Graduating</small></div>
          <div><b><Counter to={2} /></b><small>Certs &amp; honours</small></div>
          <div><b><Counter to={3} /></b><small>Core tools</small></div>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-photo"
        initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1, delay: 0.3, type: 'spring', bounce: 0.35 }}
      >
        <div className="ring r1" /><div className="ring r2" />
        <div className="photo-wrap"><img src="/nithin.jpg" alt="Nithin Joshva" /></div>
        <motion.span className="float f1" animate={{ y: [0, -14, 0] }} transition={{ repeat: Infinity, duration: 4 }}>🐍 Python</motion.span>
        <motion.span className="float f2" animate={{ y: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 5 }}>🗄️ SQL</motion.span>
        <motion.span className="float f3" animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4.5 }}>🤖 ML</motion.span>
      </motion.div>
      <div className="scroll-hint"><i /></div>
    </section>
  );
}

function About() {
  return (
    <section id="about">
      <SectionTitle kicker="01 — About" title="Who am I?" />
      <div className="grid two">
        <Reveal x={-40} y={0}>
          <Tilt className="card glass">
            <p className="about-text">{profile.about}</p>
            <div className="chips">
              {languages.map((l) => <span key={l} className="chip">🗣️ {l}</span>)}
            </div>
          </Tilt>
        </Reveal>
        <Reveal x={40} y={0} delay={0.1}>
          <Tilt className="card glass">
            <h4>🎓 Education</h4>
            <p className="strong">{education.degree}</p>
            <p>{education.college}</p>
            <p className="muted">{education.graduation}</p>
            <span className="badge">{education.status}</span>
            <hr />
            <h4>📍 Based in</h4>
            <p>{profile.location}</p>
          </Tilt>
        </Reveal>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills">
      <SectionTitle kicker="02 — Skills" title="My toolkit" />
      <div className="grid three">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.12}>
            <Tilt className="card glass skill-card">
              <h4>{g.title}</h4>
              <div className="chips">
                {g.items.map((s, k) => (
                  <motion.span
                    key={s}
                    className="chip glow"
                    whileHover={{ scale: 1.12, rotate: -2 }}
                    initial={{ opacity: 0, scale: 0.6 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + k * 0.08, type: 'spring' }}
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
      <Reveal className="marquee-wrap">
        <div className="marquee">
          {[...Array(2)].map((_, r) => (
            <div key={r} className="track" aria-hidden={r === 1}>
              {['Python', 'SQL', 'Data Analysis', 'Machine Learning', 'Java', 'C++', 'HTML', 'Data Visualization'].map((s) => (
                <span key={s + r}>✦ {s}</span>
              ))}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience">
      <SectionTitle kicker="03 — Experience" title="Internship & projects" />
      <div className="timeline">
        <Reveal x={-40} y={0}>
          <div className="t-item">
            <span className="dot" />
            <Tilt className="card glass">
              <small className="muted">Domain: {internship.domain}</small>
              <h3>{internship.title}</h3>
              <p className="strong">{internship.company}</p>
              <ul>{internship.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </Tilt>
          </div>
        </Reveal>
      </div>
      <div className="grid two" style={{ marginTop: 28 }}>
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.12}>
            <Tilt className="card glass project">
              <div className="p-icon">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <div className="chips">{p.tags.map((t) => <span key={t} className="chip small">{t}</span>)}</div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section id="achievements">
      <SectionTitle kicker="04 — Achievements" title="Certifications & honours" />
      <div className="grid two">
        {achievements.map((a, i) => (
          <Reveal key={a.title} delay={i * 0.15}>
            <Tilt className="card glass ach">
              <motion.div className="big-icon" whileHover={{ rotate: 360 }} transition={{ duration: 0.8 }}>{a.icon}</motion.div>
              <h3>{a.title}</h3>
              <small className="muted">{a.meta}</small>
              <p>{a.text}</p>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const empty = { name: '', college: '', age: '', city: '', district: '', email: '', phone: '', website: '' };

function ContactSection() {
  const [form, setForm] = useState(empty);
  const [state, setState] = useState({ status: 'idle', msg: '' });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setState({ status: 'loading', msg: '' });
    try {
      const res = await fetch('/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Something went wrong');
      setState({ status: 'ok', msg: `Thanks ${form.name.split(' ')[0]}! Your details were saved — I'll contact you soon.` });
      setForm(empty);
    } catch (err) {
      setState({ status: 'err', msg: err.message });
    }
  };

  const fields = [
    ['name', 'Full name', 'text', 'Your name'],
    ['college', 'College / Organisation', 'text', 'Your college'],
    ['age', 'Age', 'number', 'e.g. 21'],
    ['city', 'City', 'text', 'Your city'],
    ['district', 'District', 'text', 'Your district'],
    ['email', 'Email', 'email', 'you@example.com'],
    ['phone', 'Phone number', 'tel', '+91 98765 43210'],
  ];

  return (
    <section id="contact">
      <SectionTitle kicker="05 — Contact" title="Want to connect? Leave your details" />
      <div className="grid contact-grid">
        <Reveal x={-40} y={0}>
          <div className="card glass info">
            <h3>Let's talk 🚀</h3>
            <p>Fill in the form and I'll reach out to you. You can also contact me directly:</p>
            <a href={`mailto:${profile.email}`}>✉️ {profile.email}</a>
            <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>📞 {profile.phone}</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">🔗 LinkedIn</a>
            <span>📍 {profile.location}</span>
          </div>
        </Reveal>
        <Reveal x={40} y={0} delay={0.1}>
          <form className="card glass form" onSubmit={submit}>
            {fields.map(([k, label, type, ph]) => (
              <label key={k} className={['email','name','phone'].includes(k) ? 'wide' : ''}>
                <span>{label}</span>
                <input type={type} value={form[k]} onChange={set(k)} placeholder={ph} required min={type === 'number' ? 5 : undefined} max={type === 'number' ? 100 : undefined} />
              </label>
            ))}
            {/* honeypot */}
            <input className="hp" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} aria-hidden="true" />
            <motion.button className="btn primary wide" disabled={state.status === 'loading'} whileTap={{ scale: 0.97 }}>
              {state.status === 'loading' ? 'Saving…' : 'Submit details'} <span>→</span>
            </motion.button>
            {state.msg && (
              <motion.p className={`note ${state.status}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                {state.status === 'ok' ? '✅ ' : '⚠️ '}{state.msg}
              </motion.p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <motion.main {...page}>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Achievements />
      <ContactSection />
      <footer>
        <p>© {new Date().getFullYear()} {profile.name} · Built with MongoDB, Express, React &amp; Node</p>
      </footer>
    </motion.main>
  );
}
