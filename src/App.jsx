import { useEffect, useState } from "react";
import { profile, stats, experience, projects, skills, education } from "./data.js";

function Clock({ city, zone }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);
  const time = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: zone }).format(now);
  return (
    <div className="clock">
      <span className="clock-time">{time}</span>
      <span className="clock-city">{city}</span>
    </div>
  );
}

function Nav() {
  return (
    <header className="nav">
      <a className="nav-name" href="#top">Morris Tebo</a>
      <nav aria-label="Sections">
        <a href="#work">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
      <a className="btn btn-small" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero wrap" id="top">
      <div className="hero-text">
        <p className="kicker">{profile.name}</p>
        <h1>I turn manual processes into connected, automated services.</h1>
        <p className="lede">
          {profile.role} at the Office of the UN High Commissioner for Human Rights in Geneva. I build workflow
          automations, API integrations and enterprise platforms with HR, Operations, ICT and UNICC.
        </p>
        <div className="actions">
          <a className="btn" href="#projects">See my projects</a>
          <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a>
        </div>
        <div className="clocks" aria-label="Local times">
          <Clock city="Geneva" zone="Europe/Zurich" />
          <Clock city="Nairobi" zone="Africa/Nairobi" />
        </div>
      </div>
      <div className="hero-photo">
        <img src="/morris.png" alt="Portrait of Morris Omondi Tebo in a grey suit" width="408" height="612" />
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="stats wrap" aria-label="Key results">
      {stats.map((s) => (
        <div key={s.value}>
          <p className="stat-value">{s.value}</p>
          <p className="stat-label">{s.label}</p>
        </div>
      ))}
    </section>
  );
}

function Experience() {
  return (
    <section className="section wrap" id="work">
      <h2>Experience</h2>
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.title + job.when}>
            <p className="when">{job.when}</p>
            <div>
              <h3>{job.title}</h3>
              <p className="org">{job.org}</p>
              <ul>
                {job.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Projects() {
  return (
    <section className="section wrap" id="projects">
      <h2>Projects</h2>
      <div className="project-grid">
        {projects.map((p) => (
          <article className="project" key={p.name}>
            <p className="org">{p.org}</p>
            <h3>{p.name}</h3>
            <p>{p.text}</p>
            <p className="result">{p.result}</p>
            <ul className="tags">
              {p.tags.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section wrap" id="skills">
      <h2>Skills and education</h2>
      <div className="skills">
        {skills.map((g) => (
          <div key={g.group}>
            <h3>{g.group}</h3>
            <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>
      <div className="edu">
        {education.map((e) => (
          <div key={e.title}>
            <h3>{e.title}</h3>
            <p className="org">{e.where} · {e.when}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap contact-inner">
        <h2>Available for international assignments and UN system roles.</h2>
        <p>The quickest way to reach me is LinkedIn. Email works too.</p>
        <div className="actions">
          <a className="btn btn-light" href={profile.linkedin} target="_blank" rel="noopener noreferrer">Message me on LinkedIn</a>
          <a className="btn btn-outline" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a className="btn btn-outline" href={profile.resume} download>Download resume</a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="footer wrap">
        <p>© {new Date().getFullYear()} {profile.name}. Geneva, Switzerland / Nairobi, Kenya.</p>
      </footer>
    </>
  );
}
