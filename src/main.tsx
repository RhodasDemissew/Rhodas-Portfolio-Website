import React from 'react';
import ReactDOM from 'react-dom/client';
import { certifications, experience, profile, projects, recommendations, services } from './content';
import './styles.css';
import './enhancements.css';

const contactAccessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>;
}

function SocialIcon({ kind }: { kind: 'github' | 'linkedin' }) {
  return kind === 'github' ? <svg className="social-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.12.68-3.78-1.33-3.78-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 .1.59 2.1 2.3 2.4.88.15 1.7-.31 2.1-.6.1-.73.39-1.23.71-1.52-2.49-.28-5.1-1.25-5.1-5.54 0-1.22.44-2.22 1.15-3-.11-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.8 10.8 0 0 1 5.6 0c2.14-1.45 3.07-1.15 3.07-1.15.61 1.54.23 2.68.12 2.96.72.78 1.14 1.78 1.14 3.01 0 4.3-2.61 5.24-5.11 5.52.4.35.75 1.04.75 2.1v3.1c0 .3.21.65.77.54A11.2 11.2 0 0 0 12 .8Z" /></svg> : <svg className="social-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8.04 18.7H4.76V9.1h3.28v9.6ZM6.4 7.78a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8Zm12.3 10.92h-3.27v-4.67c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.75H8.82V9.1h3.14v1.31H12c.44-.83 1.5-1.56 3.1-1.56 3.32 0 3.6 2.18 3.6 5.01v4.84Z" /></svg>;
}

function ExternalLink({ children, title, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a {...props} target="_blank" rel="noopener noreferrer" title={title ?? 'Opens in a new tab'}>{children}<span className="link-sr-only"> (opens in a new tab)</span></a>;
}

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [theme, setTheme] = React.useState<'light' | 'dark'>(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  const manualTheme = React.useRef(false);
  const toggleTheme = () => {
    manualTheme.current = true;
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try { localStorage.setItem('rhodas-theme', next); } catch { /* Theme still works when storage is unavailable. */ }
  };
  React.useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const followSystem = () => {
      if (manualTheme.current) return;
      try { const saved = localStorage.getItem('rhodas-theme'); if (saved === 'light' || saved === 'dark') return; } catch { /* Follow the system when storage is unavailable. */ }
      const next = media.matches ? 'dark' : 'light';
      document.documentElement.dataset.theme = next;
      setTheme(next);
    };
    media.addEventListener('change', followSystem);
    return () => media.removeEventListener('change', followSystem);
  }, []);
  React.useEffect(() => {
    document.documentElement.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101c1f' : '#f5f3ee');
  }, [theme]);
  React.useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches || !('IntersectionObserver' in window)) return;
    const elements = document.querySelectorAll<HTMLElement>('.section-heading, .intro-grid, .project-study, .service-card, .timeline-item, .recommendation-link, .education-content, .contact-intro');
    const showAll = () => elements.forEach(el => { el.classList.remove('motion-pending'); el.classList.add('motion-visible'); });
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove('motion-pending');
      entry.target.classList.add('motion-visible');
      observer.unobserve(entry.target);
    }), { threshold: 0, rootMargin: '0px 0px -24px 0px' });
    elements.forEach(el => {
      if (el.getBoundingClientRect().bottom > 0 && el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add('motion-pending');
      observer.observe(el);
    });
    const revealFocused = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      const element = event.target.closest('.motion-pending');
      if (!element) return;
      element.classList.remove('motion-pending');
      element.classList.add('motion-visible');
      observer.unobserve(element);
    };
    document.addEventListener('focusin', revealFocused);
    const motionChanged = () => { if (media.matches) { observer.disconnect(); showAll(); } };
    media.addEventListener('change', motionChanged);
    return () => { observer.disconnect(); showAll(); media.removeEventListener('change', motionChanged); document.removeEventListener('focusin', revealFocused); };
  }, []);
  const [contactStatus, setContactStatus] = React.useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [preview, setPreview] = React.useState<{ src: string; alt: string; title: string } | null>(null);
  const previewDialog = React.useRef<HTMLDialogElement>(null);
  const closeMenu = () => setMenuOpen(false);
  React.useEffect(() => {
    const dialog = previewDialog.current;
    if (!dialog) return;
    if (preview && !dialog.open) dialog.showModal();
    if (!preview && dialog.open) dialog.close();
  }, [preview]);
  const handleContact = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!contactAccessKey) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const fullName = `${data.get('firstName')} ${data.get('lastName')}`.trim();
    setContactStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: contactAccessKey,
          name: fullName,
          email: data.get('email'),
          message: data.get('message'),
          subject: `Portfolio inquiry from ${fullName}`,
          botcheck: data.get('botcheck')
        })
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error('Submission failed');
      form.reset();
      setContactStatus('sent');
    } catch {
      setContactStatus('error');
    }
  };

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <div className="container header-inner">
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'} <span aria-hidden="true">{menuOpen ? '×' : '+'}</span></button>
        <nav id="primary-nav" className={menuOpen ? 'nav open' : 'nav'} aria-label="Primary navigation">
          <a href="#work" onClick={closeMenu}>Work</a><a href="#services" onClick={closeMenu}>Services</a><a href="#experience" onClick={closeMenu}>Experience</a><a href="#about" onClick={closeMenu}>About</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Get in touch <Arrow diagonal /></a>
        </nav>
        <button className="theme-toggle" type="button" onClick={toggleTheme} aria-pressed={theme === 'dark'} aria-label="Dark mode" title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
          {theme === 'dark' ? <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" /></svg>}
          <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
        </button>
      </div>
    </header>

    <main id="main">
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-identity"><p className="hero-name">{profile.fullName}</p><p className="eyebrow">FULL-STACK DEVELOPER &middot; AI ENTHUSIAST &middot; ADDIS ABABA</p></div>
            <h1 id="hero-title">{profile.headline}</h1>
            <p className="hero-lede">I’m {profile.name}. I turn business and organizational needs into dependable web applications, APIs, and learning platforms.</p>
            <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <Arrow /></a><ExternalLink className="text-link" href={profile.cv}>View my CV <Arrow diagonal /></ExternalLink><a className="text-link" href={profile.cv} download="Rhodas_Demissew_CV.pdf">Download CV <span aria-hidden="true">&darr;</span></a></div>
            <div className="hero-bottom"><span className="availability-dot" /> Open to freelance work, ongoing support & collaboration</div>
          </div>
          <div className="hero-visual"><div className="portrait-frame"><img src={profile.portrait} alt="Portrait of Rhodas Demissew Tadesse" fetchPriority="high" /></div></div>
        </div>
      </section>

      <section className="intro section" id="about" aria-labelledby="intro-title">
        <div className="container intro-grid">
          <div className="about-heading"><p className="section-kicker">ABOUT ME</p><h2 id="intro-title">{profile.aboutHeadline}</h2></div>
          <div className="intro-body">
            {[profile.introduction, ...profile.about].map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            <div className="skill-row" aria-label="Core technologies"><span>.NET &amp; C#</span><span>Angular &amp; React</span><span>Laravel</span><span>Moodle</span><span>Node.js</span><span>SQL &amp; MongoDB</span></div>
          </div>
        </div>
      </section>

      <section className="work section" id="work" aria-labelledby="work-title">
        <div className="container">
          <div className="section-heading">
            <div><p className="section-kicker">SELECTED WORK</p><h2 id="work-title">Built for real workflows.</h2></div>
          </div>
          <div className="projects">
            {projects.map(project => <article className="project project-study" key={project.number} aria-labelledby={`project-${project.number}`}>
              <div className={`project-top${project.image ? '' : ' project-top-text'}`}>
                <div className="project-summary">
                  <p className="project-overline">{project.number} / {project.category}</p>
                  <h3 id={`project-${project.number}`}>{project.title}</h3>
                  <p className="project-role">{project.role}</p>
                  <p className="project-description">{project.description}</p>
                </div>
                {project.image && <div className="project-visual">
                  <img src={project.image} alt={project.imageAlt} loading="lazy" />
                  <button className="image-hint" type="button" onClick={() => setPreview({ src: project.image!, alt: project.imageAlt, title: project.title })} aria-label={`View larger image of ${project.title}`} title="View larger image">
                    <svg className="zoom-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21M10.5 7.5v6M7.5 10.5h6" /></svg>
                  </button>
                </div>}
              </div>
              <div className="project-details">
                <section className="work-challenge"><h4><span aria-hidden="true">01</span> The challenge</h4><p>{project.challenge}</p></section>
                <section className="work-approach"><h4><span aria-hidden="true">02</span> The approach</h4><ul>{project.approach.map(item => <li key={item}>{item}</li>)}</ul></section>
                <section className="work-benefits"><h4><span aria-hidden="true">03</span> Why it matters</h4><ul>{project.benefits.map(item => <li key={item}>{item}</li>)}</ul></section>
              </div>
              <footer className="project-foot">
                <div className="project-meta"><div className="tags" aria-label="Technologies">{project.stack.map(item => <span key={item}>{item}</span>)}</div>{project.note && <p className="project-note">{project.note}</p>}</div>
                {project.repository && <ExternalLink className="project-repo" href={project.repository}><SocialIcon kind="github" /> View code <Arrow diagonal /></ExternalLink>}
              </footer>
            </article>)}
          </div>
        </div>
      </section>

      <section className="services section" id="services" aria-labelledby="services-title"><div className="container"><div className="section-heading light"><div><p className="section-kicker">HOW I CAN HELP</p><h2 id="services-title">The right help, from build to upkeep.</h2></div></div><div className="service-grid">{services.map(service => <article className="service-card" key={service.number}><span>{service.number} /</span><h3>{service.title}</h3><p>{service.description}</p><span className="service-arrow" aria-hidden="true">↗</span></article>)}</div></div></section>

      <section className="experience section" id="experience" aria-labelledby="experience-title">
        <div className="container experience-grid">
          <div className="experience-heading"><p className="section-kicker">EXPERIENCE</p><h2 id="experience-title">Work shaped by the people who use it.</h2></div>
          <div className="timeline">
            {experience.map(job => <article className="timeline-item" key={job.organization}>
              <header className="timeline-item-header">
                <div><h3>{job.role}</h3><p className="timeline-org">{job.organization}</p><p className="timeline-location">{job.location}</p></div>
                <p className="timeline-period">{job.period}</p>
              </header>
              <p className="experience-overview">{job.overview}</p>
              <div className="experience-breakdown">
                <section className="experience-row"><h4>The problem</h4><p>{job.problem}</p></section>
                <section className="experience-row"><h4>My contribution</h4><ul>{job.contributions.map(item => <li key={item}>{item}</li>)}</ul></section>
                <section className="experience-row experience-outcomes"><h4>What it improves</h4><ul>{job.improvements.map(item => <li key={item}>{item}</li>)}</ul></section>
              </div>
              <div className="tags experience-stack" aria-label="Technologies used">{job.stack.map(item => <span key={item}>{item}</span>)}</div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="recommendations section" id="recommendations" aria-labelledby="recommendations-title"><div className="container recommendations-grid"><div><p className="section-kicker">RECOMMENDATIONS</p><h2 id="recommendations-title">In the words of people I’ve worked with.</h2><p>Read the full letters in Google Docs.</p></div><div className="recommendation-list">{recommendations.map(item => <ExternalLink className="recommendation-link" key={item.source} href={item.url}><span><strong>{item.source}</strong><small>{item.context}</small></span><Arrow diagonal /></ExternalLink>)}</div></div></section>

      <section className="education section" aria-labelledby="education-title"><div className="container education-grid"><div><p className="section-kicker">EDUCATION & CERTIFICATIONS</p><h2 id="education-title">A foundation to keep building on.</h2></div><div className="education-content"><div className="degree"><span className="small-label">EDUCATION</span><h3>BSc in Computer Science</h3><p>HiLCoE School of Computer Science & Technology</p><p>2021–2025 · GPA 3.52</p></div><div className="cert-list"><span className="small-label">CERTIFICATIONS</span><ul>{certifications.map(item => <li key={item.title}><ExternalLink href={item.url}>{item.title} <Arrow diagonal /></ExternalLink></li>)}</ul></div></div></div></section>

      <section className="contact section" id="contact" aria-labelledby="contact-title"><div className="container contact-grid"><div className="contact-intro"><p className="section-kicker">CONTACT</p><h2 id="contact-title">Have a project in mind?<br /><em>Let’s make it useful.</em></h2><p>Tell me what you’re working on and what you’d like to improve.</p><div className="contact-call"><span>Prefer to talk?</span><span className="contact-phone">{profile.phone}</span></div><div className="contact-socials"><ExternalLink href={profile.github}><SocialIcon kind="github" /> GitHub <Arrow diagonal /></ExternalLink><ExternalLink href={profile.linkedin}><SocialIcon kind="linkedin" /> LinkedIn <Arrow diagonal /></ExternalLink></div></div><form className="contact-form" onSubmit={handleContact}><h3>Send an inquiry</h3><p>Enter your details and send your message directly from this page.</p><div className="form-row"><div className="form-field"><label htmlFor="first-name">First name</label><input id="first-name" name="firstName" autoComplete="given-name" required maxLength={80} /></div><div className="form-field"><label htmlFor="last-name">Last name</label><input id="last-name" name="lastName" autoComplete="family-name" required maxLength={80} /></div></div><div className="form-field"><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={160} /></div><div className="form-field"><label htmlFor="contact-message">How can I help?</label><textarea id="contact-message" name="message" rows={5} required minLength={10} maxLength={3000} /></div><div className="form-honeypot" aria-hidden="true"><label htmlFor="contact-website">Leave this field empty</label><input id="contact-website" name="botcheck" tabIndex={-1} autoComplete="off" /></div><button className="button button-primary" type="submit" disabled={!contactAccessKey || contactStatus === 'sending'}>{contactStatus === 'sending' ? 'Sending...' : 'Send email'} <Arrow /></button><p className="form-status" role="status" aria-live="polite">{contactStatus === 'sent' ? 'Message sent. Thanks for reaching out!' : contactStatus === 'error' ? 'The message could not be sent. Please try again or call me.' : !contactAccessKey ? 'The contact form is being set up. Please call me for now.' : ''}</p></form></div></section>
    </main>
    <dialog className="image-dialog" ref={previewDialog} onClose={() => setPreview(null)} onClick={event => { if (event.target === previewDialog.current) previewDialog.current?.close(); }} aria-label={preview ? `Image preview: ${preview.title}` : 'Image preview'}>
      {preview && <div className="image-dialog-inner"><div className="image-dialog-bar"><strong>{preview.title}</strong><button type="button" onClick={() => previewDialog.current?.close()} aria-label="Close image preview" title="Close image preview">&times;</button></div><img src={preview.src} alt={preview.alt} /></div>}
    </dialog>
    <footer className="footer"><div className="container footer-inner"><span>© {new Date().getFullYear()} {profile.name}</span><a href="#top">Back to top ↑</a></div></footer>
  </>;
}

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
