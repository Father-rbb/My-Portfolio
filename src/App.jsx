import { useState, useEffect, useRef } from 'react'
import './App.css'
import vscodImg from '/Images/Vscode.jpg'

/* ── Network Canvas Background ── */
function NetworkBg() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let W, H, dots, animId

    const init = () => {
      W = canvas.width = canvas.offsetWidth
      H = canvas.height = canvas.offsetHeight
      dots = Array.from({ length: 60 }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2.5 + 1,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark'
      const dotColor = isDark ? 'rgba(99,102,241,0.45)' : 'rgba(99,102,241,0.25)'
      const lineColor = isDark ? 'rgba(99,102,241,0.12)' : 'rgba(99,102,241,0.08)'

      dots.forEach(d => {
        d.x += d.vx; d.y += d.vy
        if (d.x < 0 || d.x > W) d.vx *= -1
        if (d.y < 0 || d.y > H) d.vy *= -1
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fillStyle = dotColor
        ctx.fill()
      })

      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x
          const dy = dots[i].y - dots[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(dots[i].x, dots[i].y)
            ctx.lineTo(dots[j].x, dots[j].y)
            ctx.strokeStyle = lineColor
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }
      animId = requestAnimationFrame(draw)
    }

    init()
    draw()
    const ro = new ResizeObserver(init)
    ro.observe(canvas.parentElement)
    return () => { cancelAnimationFrame(animId); ro.disconnect() }
  }, [])

  return (
    <div className="net-bg" aria-hidden>
      <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
    </div>
  )
}

/* ── Skill Bar with IntersectionObserver ── */
function SkillBar({ pct }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.style.width = pct + '%'; obs.disconnect() }
    }, { threshold: 0.4 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [pct])
  return <div className="sk-bar"><div ref={ref} className="sk-fill" style={{ width: 0 }} /></div>
}

const skills = [
  { icon: '⚛️', name: 'React', level: 'Strong', pct: 80 },
  { icon: '⚡', name: 'Vite', level: 'Proficient', pct: 72 },
  { icon: '🎨', name: 'CSS3', level: 'Strong', pct: 82 },
  { icon: '🟨', name: 'JavaScript', level: 'Proficient', pct: 79 },
  { icon: '🐙', name: 'Git / GitHub', level: 'Strong', pct: 84 },
  { icon: '🚀', name: 'Vercel', level: 'Comfortable', pct: 70 },
  { icon: '🖼️', name: 'Figma', level: 'Learning', pct: 52 },
  { icon: '🐍', name: 'Python', level: 'Basics', pct: 40 },
]

export default function App() {
  const [theme, setTheme] = useState('light')
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    const data = new FormData(e.target)
    await fetch('https://formspree.io/f/xqeoprer', {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' }
    })
    setSending(false)
    setSubmitted(true)
  }

  return (
    <div className="page">

      {/* ── Nav ── */}
      <nav className="nav">
        <div className="nav-inner">
          <a href="#" className="nav-logo">
            <span className="nav-logo-icon">&lt;/&gt;</span>
            <span>Father<span className="accent">RBB</span></span>
          </a>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="hero" id="home">
        <NetworkBg />
        <div className="hero-inner">
          <div className="hero-left">
            <p className="hero-eyebrow">Welcome to my world</p>
            <h1 className="hero-hi">Hi, I'm <span className="grad">a</span></h1>
            <h1 className="hero-role">Developer</h1>
            <p className="hero-sub-role">Frontend &amp; React Specialist</p>
            <p className="hero-desc">
              TS Academy graduate and team lead with hands-on experience building
              collaborative React apps. I turn ideas into clean, deployed interfaces.
            </p>
            <div className="hero-btns">
              <a href="#projects" className="btn btn-grad">View Projects →</a>
              <a href="#contact" className="btn btn-outline">Hire Me</a>
            </div>
          </div>

          <div className="hero-right">
            <div className="photo-wrap">
              <div className="photo-blob" />
              <img src="/profile.jpeg" alt="Abdulsamad" className="photo-img" />
              <div className="stat-card top-right">
                <div className="stat-num">12+</div>
                <div className="stat-lbl">Team Members Led</div>
              </div>
              <div className="stat-card bottom-left">
                <div className="stat-num">2+</div>
                <div className="stat-lbl">Year Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section className="section" id="about">
        <div className="wrap">
          <div className="about-grid">
            <div className="about-photo-wrap">
             <img src={vscodImg} alt="VSCode Workspace" className="about-photo" />
              <div className="about-badge">
                <div className="about-badge-num">TS</div>
                <div className="about-badge-lbl">Academy Graduate</div>
              </div>
            </div>
            <div>
              <div className="sec-header">
                <p className="sec-tag">About Me</p>
                <h2 className="sec-title">Frontend Developer<br />based in Ibadan, Nigeria</h2>
              </div>
              <div className="about-text">
                <p>
                  I'm a <strong>frontend developer</strong> and proud graduate of TS Academy,
                  where I sharpened my skills building real-world React applications with real teams.
                </p>
                <p>
                  For my capstone project <strong>Phoenix</strong>, I stepped up as team lead
                  for 12 developers — managing GitHub workflows, resolving merge conflicts, reviewing
                  pull requests, and deploying the final product to Vercel.
                </p>
                <p>
                  I'm passionate about writing clean, maintainable code and building interfaces
                  that are as pleasant to use as they are to look at. Currently <strong>open to roles</strong>.
                </p>
              </div>
              <div className="about-stats">
                {[
                  {num: '2+', lbl: 'Years Experience' },
                  { num: '12', lbl: 'Team Members Led' },
                  { num: '2+', lbl: 'Projects Shipped' },
                  { num: '2', lbl: 'Books Published' },

                ].map(s => (
                  <div key={s.lbl} className="astat">
                    <div className="astat-num">{s.num}</div>
                    <div className="astat-lbl">{s.lbl}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Skills ── */}
      <section className="section skills-bg" id="skills">
        <div className="wrap">
          <div className="sec-header">
            <p className="sec-tag">What I Work With</p>
            <h2 className="sec-title">Skills &amp; Technologies</h2>
            <p className="sec-sub">Tools I reach for when building web interfaces</p>
          </div>
          <div className="skills-grid">
            {skills.map(s => (
              <div key={s.name} className="skill-card">
                <div className="sk-icon">{s.icon}</div>
                <div className="sk-name">{s.name}</div>
                <div className="sk-level">{s.level}</div>
                <SkillBar pct={s.pct} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Projects ── */}
      <section className="section" id="projects">
        <div className="wrap">
          <div className="sec-header">
            <p className="sec-tag">My Work</p>
            <h2 className="sec-title">Featured Projects</h2>
            <p className="sec-sub">Things I've built and shipped</p>
          </div>
          <div className="projects-grid">
            <div className="proj-card">
              <div className="proj-visual">
                <div className="proj-visual-inner">
                  <div className="planet-system">
                    <div className="pl pl2" />
                    <div className="pl pl1" />
                    <div className="pl pl4" />
                    <div className="pl pl3" />
                    <div className="pl pl5" />
                  </div>
                  <div className="proj-visual-title">Phoenix · Planetary Explorer</div>
                </div>
              </div>
              <div className="proj-info">
                <p className="proj-badge">Capstone · Team Lead · 2026</p>
                <h3 className="proj-name">Phoenix</h3>
                <p className="proj-desc">
                  A planetary explorer web app built by a 12-person team at TS Academy.
                  I led the GitHub workflow — setting up branch protection rules, reviewing
                  PRs, resolving merge conflicts, and deploying to Vercel. The app fetches
                  live planetary data from an external API and renders interactive planet facts.
                </p>
                <div className="proj-stack">
                  {['React', 'Vite', 'JavaScript', 'CSS3', 'REST API', 'GitHub', 'Vercel'].map(t => (
                    <span key={t} className="pill">{t}</span>
                  ))}
                </div>
                <div className="proj-links">
                  <a href="https://phoenix-tsa.vercel.app" target="_blank" rel="noreferrer" className="proj-link primary">↗ Live Site</a>
                  <a href="https://github.com/Father-rbb/Phoenix-TSA" target="_blank" rel="noreferrer" className="proj-link ghost">⌥ GitHub</a>
                </div>
                <p className="proj-team">Built with <strong>12 developers</strong> · TS Academy Capstone</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section className="section contact-bg" id="contact">
        <div className="wrap">
          <div className="sec-header">
            <p className="sec-tag">Get In Touch</p>
            <h2 className="sec-title">Let's Work Together</h2>
            <p className="sec-sub">Open to frontend roles, freelance projects, and collaborations</p>
          </div>
          <div className="contact-grid">
            <div className="contact-form-wrap">
              {submitted ? (
                <div style={{
                  textAlign: 'center', padding: '3rem 2rem',
                  background: 'var(--card-bg)', borderRadius: '12px',
                  border: '1px solid rgba(99,102,241,0.3)'
                }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
                  <h3 style={{ fontWeight: 700, marginBottom: '0.6rem', color: 'var(--text)', fontSize: '1.2rem' }}>
                    Message Sent!
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7 }}>
                    Thank you for contacting us, we will get back to you.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn btn-outline"
                    style={{ marginTop: '1.5rem' }}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Your Name</label>
                      <input type="text" name="name" placeholder="Your Name" required />
                    </div>
                    <div className="form-group">
                      <label>Email</label>
                      <input type="email" name="email" placeholder="your.email.com" required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Subject</label>
                    <input type="text" name="subject" placeholder="Project inquiry..." required />
                  </div>
                  <div className="form-group">
                    <label>Message</label>
                    <textarea name="message" rows="5" placeholder="Tell me about your project..." required />
                  </div>
                  <button type="submit" className="btn btn-grad" style={{ alignSelf: 'flex-start' }} disabled={sending}>
                    {sending ? 'Sending...' : 'Send Message →'}
                  </button>
                </form>
              )}
            </div>
            <div className="contact-info">
              {[
                { icon: '🐙', label: 'GitHub', val: 'github.com/Father-rbb', href: 'https://github.com/Father-rbb' },
                { icon: '📞', label: 'Phone', val: '+234 8158570185', href: 'tel:+2348158570185' },
                { icon: '📍', label: 'Location', val: 'Ibadan, Oyo State, Nigeria', href: '#' },
                { icon: '✉️', label: 'Email', val: 'samaddolapo18@gmail.com', href: 'mailto:samaddolapo18@gmail.com' },
              ].map(c => (
                <a key={c.label} href={c.href} target="_blank" rel="noreferrer" className="cinfo-item">
                  <div className="cinfo-icon">{c.icon}</div>
                  <div>
                    <div className="cinfo-label">{c.label}</div>
                    <div className="cinfo-val">{c.val}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer">
        <div className="wrap">
          <p className="footer-text">
            © 2026 <span>Abdulsamad</span>. Built with React + Vite. Designed with ❤️
          </p>
        </div>
      </footer>

    </div>
  )
}
