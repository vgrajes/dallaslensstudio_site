const { useEffect, useMemo, useState } = React;

function useHashRoute() {
  const [route, setRoute] = useState(() => window.location.hash || '#/');

  useEffect(() => {
    const onHashChange = () => setRoute(window.location.hash || '#/');
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const path = route.replace(/^#/, '') || '/';
  return path;
}

function NavLink({ to, children }) {
  const path = useHashRoute();
  const active = path === to;
  return (
    <a href={`#${to}`} className={active ? 'active' : ''}>
      {children}
    </a>
  );
}

function Navbar() {
  return (
    <header className="nav">
      <div className="navInner">
        <div className="brand">
          <span className="brandMark" />
          <span className="brandName">DallasLensStudio</span>
          <span className="brandTag">Photography • Dallas, TX</span>
        </div>
        <nav className="navLinks">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/gallery">Gallery</NavLink>
          <NavLink to="/events">Events</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footerInner">
        <div>© {year} DallasLensStudio</div>
        <div>Enquiries: dallaslensstudio@gmail.com</div>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <div className="grid" style={{ gap: 18 }}>
      <section className="card hero">
        <div className="heroTop">
          <div>
            <h1>Modern photography for real moments.</h1>
            <p style={{ maxWidth: 720 }}>
              DallasLensStudio captures weddings, birthdays, graduations, corporate events, and portraits with a clean,
              cinematic look. Fast delivery. True-to-life color. A calm, guided experience.
            </p>
          </div>
          <div className="heroActions">
            <a className="btn primary" href="#/contact">Book a shoot</a>
            <a className="btn" href="#/gallery">View gallery</a>
          </div>
        </div>

        <div className="card kpis">
          <div className="grid three">
            <div className="kpi">
              <b>Portraits</b>
              <span style={{ color: 'var(--muted)' }}>Graduation, family, branding</span>
            </div>
            <div className="kpi">
              <b>Events</b>
              <span style={{ color: 'var(--muted)' }}>Weddings, birthdays, corporate</span>
            </div>
            <div className="kpi">
              <b>Fast delivery</b>
              <span style={{ color: 'var(--muted)' }}>Preview in 48–72 hrs*</span>
            </div>
          </div>
        </div>

        <p style={{ marginTop: 10, fontSize: 12 }}>*Timelines vary by package & season.</p>
      </section>

      <section className="grid two">
        <div className="card" style={{ padding: 18 }}>
          <h2>Signature style</h2>
          <p>
            Natural skin tones, crisp detail, and a soft cinematic finish. We focus on storytelling — candid moments plus
            a few guided portraits so you look your best.
          </p>
          <div style={{ marginTop: 10, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <a className="btn" href="#/events">See event coverage</a>
            <a className="btn" href="#/contact">Ask about pricing</a>
          </div>
        </div>

        <div className="card" style={{ padding: 18 }}>
          <h2>What you get</h2>
          <ul style={{ color: 'var(--muted)', lineHeight: 1.8, marginTop: 8 }}>
            <li>Pre‑shoot planning (location, timing, outfit guidance)</li>
            <li>High‑resolution edited photos</li>
            <li>Private gallery delivery</li>
            <li>Optional prints + albums</li>
          </ul>
        </div>
      </section>
    </div>
  );
}

function Gallery() {
  const items = [
    { id: 1, title: 'Golden Hour', category: 'Portrait', caption: 'Soft light, clean tones, natural smiles.' },
    { id: 2, title: 'The Vows', category: 'Wedding', caption: 'Candid storytelling from aisle to dance floor.' },
    { id: 3, title: 'Milestone', category: 'Graduation', caption: 'Classic cap & gown with modern edits.' },
    { id: 4, title: 'Night Lights', category: 'Event', caption: 'Flash + ambient balance for rich colors.' },
    { id: 5, title: 'Family Day', category: 'Family', caption: 'Warm, timeless portraits you’ll print.' },
    { id: 6, title: 'Branding', category: 'Business', caption: 'Headshots and lifestyle for your brand.' }
  ];

  return (
    <div className="grid" style={{ gap: 14 }}>
      <div>
        <h2>Gallery</h2>
        <p>Replace these placeholders with your real images later.</p>
      </div>
      <div className="grid three">
        {items.map((it) => (
          <div key={it.id} className="card" style={{ padding: 12 }}>
            <div className="thumb" aria-label={it.title}>
              <div className="thumbLabel">{it.title}</div>
            </div>
            <div style={{ padding: '10px 6px 4px' }}>
              <div style={{ fontWeight: 650 }}>{it.category}</div>
              <p style={{ margin: '6px 0 0' }}>{it.caption}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Events() {
  const events = [
    { id: 1, title: 'Weddings', details: 'Full-day coverage, getting-ready to reception. Second shooter available.' },
    { id: 2, title: 'Birthdays & Parties', details: 'Candids, décor, cake-cutting, family photos, and highlight moments.' },
    { id: 3, title: 'Graduations', details: 'Campus portraits, family groupings, and quick turnaround for announcements.' },
    { id: 4, title: 'Corporate', details: 'Conferences, speaking events, team headshots, and brand assets.' }
  ];

  return (
    <div className="grid" style={{ gap: 14 }}>
      <div>
        <h2>Events</h2>
        <p>Coverage options tailored to your schedule, venue lighting, and deliverables.</p>
      </div>

      <div className="grid two">
        {events.map((e) => (
          <div key={e.id} className="card" style={{ padding: 18 }}>
            <h2 style={{ marginBottom: 6 }}>{e.title}</h2>
            <p style={{ margin: 0 }}>{e.details}</p>
          </div>
        ))}
      </div>

      <div className="card" style={{ padding: 18 }}>
        <h2>Need a quote?</h2>
        <p style={{ marginTop: 6 }}>Tell us the date, location, start/end time, and what you need.</p>
        <a className="btn primary" href="#/contact">Contact us</a>
      </div>
    </div>
  );
}

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'General',
    eventDate: '',
    message: ''
  });

  const [status, setStatus] = useState({ state: 'idle', msg: '' });

  function update(key, value) {
    setForm((p) => ({ ...p, [key]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ state: 'loading', msg: 'Sending…' });

    try {
      const res = await fetch('/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus({ state: 'error', msg: data?.error || 'Failed to send.' });
        return;
      }

      setStatus({ state: 'ok', msg: 'Sent! We’ll get back to you soon.' });
      setForm({ name: '', email: '', phone: '', eventType: 'General', eventDate: '', message: '' });
    } catch {
      setStatus({ state: 'error', msg: 'Network error. Please try again.' });
    }
  }

  return (
    <div className="grid" style={{ gap: 14 }}>
      <div>
        <h2>Contact</h2>
        <p>Send an enquiry and we’ll reply by email.</p>
      </div>

      <div className="grid two">
        <form className="card" style={{ padding: 18 }} onSubmit={onSubmit}>
          <div className="grid" style={{ gap: 12 }}>
            <div className="field">
              <label>Your name</label>
              <input value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Full name" required />
            </div>

            <div className="field">
              <label>Email</label>
              <input value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="you@email.com" required />
            </div>

            <div className="field">
              <label>Phone (optional)</label>
              <input value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="(xxx) xxx‑xxxx" />
            </div>

            <div className="grid two">
              <div className="field">
                <label>Event type</label>
                <select value={form.eventType} onChange={(e) => update('eventType', e.target.value)}>
                  <option>General</option>
                  <option>Wedding</option>
                  <option>Birthday</option>
                  <option>Graduation</option>
                  <option>Corporate</option>
                  <option>Portrait</option>
                </select>
              </div>

              <div className="field">
                <label>Event date (optional)</label>
                <input type="date" value={form.eventDate} onChange={(e) => update('eventDate', e.target.value)} />
              </div>
            </div>

            <div className="field">
              <label>Message</label>
              <textarea
                value={form.message}
                onChange={(e) => update('message', e.target.value)}
                placeholder="Tell us the location, timing, and what you need…"
                required
              />
            </div>

            <button className="btn primary" type="submit" disabled={status.state === 'loading'}>
              {status.state === 'loading' ? 'Sending…' : 'Send'}
            </button>

            {status.state === 'ok' && <div className="notice ok">{status.msg}</div>}
            {status.state === 'error' && <div className="notice err">{status.msg}</div>}
          </div>
        </form>

        <div className="card" style={{ padding: 18 }}>
          <h2>DallasLensStudio</h2>
          <p style={{ marginTop: 6 }}>Based in Dallas–Fort Worth. Available for travel by request.</p>
          <div style={{ marginTop: 12, display: 'grid', gap: 10 }}>
            <div className="notice">Email: dallaslensstudio@gmail.com</div>
            <div className="notice">Typical response time: within 24 hours</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div className="card" style={{ padding: 18 }}>
      <h2>Page not found</h2>
      <p>Go back to <a className="btn" href="#/">Home</a></p>
    </div>
  );
}

function Router() {
  const path = useHashRoute();
  if (path === '/') return <Home />;
  if (path === '/gallery') return <Gallery />;
  if (path === '/events') return <Events />;
  if (path === '/contact') return <Contact />;
  return <NotFound />;
}

function App() {
  return (
    <div className="appShell">
      <Navbar />
      <main className="container">
        <Router />
      </main>
      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
