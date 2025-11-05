import React from 'react'
import DATA from './data.js'
import './styles.css'

const IconCheck = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
    <path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/>
  </svg>
)

const Badge = ({ children }) => <span className="badge">{children}</span>

const Section = ({ title, right, children }) => (
  <section className="section reveal">
    <div className="section-head">
      <h2>{title}</h2>
      {right}
    </div>
    {children}
  </section>
)

const ProjectCard = ({ p }) => (
  <article className="project reveal">
    <img src={p.image} alt={p.title} />
    <div className="project-body">
      <h3>{p.title}</h3>
      <p className="muted">{p.desc}</p>
      <div className="row wrap" style={{display:'flex',gap:10,flexWrap:'wrap'}}>
        {p.stack.map((s,i)=><Badge key={i}>{s}</Badge>)}
      </div>
    </div>
  </article>
)

export default function App(){
  return (
    <div className="wrapper">
      {/* NAV */}
      <header className="topbar">
        <nav className="nav">
          <div className="brand">
            <div className="logo"><IconCheck/></div>
            <div>
              <div className="brand-title">{DATA.name}</div>
              <div className="muted small">{DATA.role}</div>
            </div>
          </div>
          <div className="actions">
            <a className="btn" href={`mailto:${DATA.contact.email}`}>✉️ Email</a>
            <a className="btn ghost" href="#projects">Projects</a>
            <a className="btn primary" href="/Resume_JagathM.pdf" download>⬇️ Resume</a>
          </div>
        </nav>
      </header>

      {/* MAIN */}
      <main className="container grid">
        {/* HERO */}
        <div className="card hero reveal">
          <div>
            <h1>Hi, I’m <span className="grad">{DATA.name}</span></h1>
            <p className="lead">{DATA.about}</p>
            <div style={{display:'flex',gap:10,flexWrap:'wrap',marginTop:10}}>
              <a className="btn primary" href="#contact">Hire Me</a>
              <a className="btn" href="#projects">See Work</a>
            </div>
            <div style={{display:'flex',gap:8,flexWrap:'wrap',marginTop:14}}>
              <span className="badge">📍 {DATA.contact.address}</span>
              <a className="badge" href={`tel:${DATA.contact.phone}`}>📞 {DATA.contact.phone}</a>
              <a className="badge" href={`mailto:${DATA.contact.email}`}>✉️ {DATA.contact.email}</a>
            </div>
          </div>
          <div style={{display:'flex',flexDirection:'column',alignItems:'center'}}>
            <img className="avatar" src="/images/temp/profile.jpeg" alt="Your Photo"/>
            <div className="hint"></div>
          </div>
        </div>

        {/* SKILLS */}
        <div className="grid-2">
          <div className="card">
            <Section title="Technical Skills">
              <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
                {DATA.skills.tech.map((s,i)=><Badge key={i}>{s}</Badge>)}
              </div>
            </Section>
            <Section title="Tools">
              <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
                {DATA.skills.tools.map((s,i)=><Badge key={i}>{s}</Badge>)}
              </div>
            </Section>
            <Section title="Video / Media">
              <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
                {DATA.skills.media.map((s,i)=><Badge key={i}>{s}</Badge>)}
              </div>
            </Section>
          </div>
          <div className="card">
            <Section title="Soft Skills">
              <ul className="bullets">
                {DATA.soft.map((s,i)=><li key={i}>{s}</li>)}
              </ul>
            </Section>
            <Section title="Languages">
              <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
                {DATA.languages.map((s,i)=><Badge key={i}>{s}</Badge>)}
              </div>
            </Section>
            <Section title="Links">
              <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
                {DATA.socials.map((s,i)=><a key={i} className="btn" href={s.href} target="_blank" rel="noreferrer">{s.label}</a>)}
              </div>
            </Section>
          </div>
        </div>

        {/* PROJECTS */}
        <div id="projects" className="card">
          <Section title="Projects" right={<a className="btn ghost small" href="#contact">Work with me →</a>}>
            <div className="projects">
              {DATA.projects.map((p,i)=><ProjectCard p={p} key={i}/>)}
            </div>
          </Section>
        </div>

        {/* EDUCATION */}
        <div className="card">
          <Section title="Education">
            <div className="edu">
              {DATA.education.map((e,i)=>(
                <div key={i} className="edu-row reveal">
                  <div className="dot"></div>
                  <div className="edu-body">
                    <div className="edu-title">{e.title}</div>
                    <div className="muted">{e.school}</div>
                    <div className="muted small">{e.meta}</div>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        </div>

        {/* CONTACT */}
        <div id="contact" className="card">
          <Section title="Contact">
            <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
              {DATA.socials.map((s,i)=><a className="btn" key={i} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>)}
              <a className="btn primary" href={`mailto:${DATA.contact.email}`}>Let's Talk</a>
            </div>
          </Section>
        </div>
      </main>

      <footer className="footer">
        <div>© {new Date().getFullYear()} All Rights Reserved {DATA.name}</div>
        <div className="muted small"></div>
      </footer>
    </div>
  )
}
