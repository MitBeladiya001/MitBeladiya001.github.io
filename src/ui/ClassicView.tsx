import type { Profile } from '../data/profile'

/** A plain, fast, readable version of the same data, for recruiters and accessibility. */
export function ClassicView({ profile: p, onPlay }: { profile: Profile; onPlay: () => void }) {
  return (
    <div className="classic">
      <header className="classic-head">
        <button className="btn" onClick={onPlay}>
          ▶ Play the journey
        </button>
      </header>
      <main className="classic-main">
        <section className="classic-hero">
          <div className="classic-kicker">{p.title} · {p.location}</div>
          <h1>{p.name}</h1>
          <p className="classic-tagline">{p.tagline}</p>
          <p>{p.bio}</p>
          <div className="btns">
            {p.contact.email && <a className="btn" href={`mailto:${p.contact.email}`}>✉ {p.contact.email}</a>}
            {p.contact.github && <a className="btn ghost" href={p.contact.github} target="_blank" rel="noreferrer">GitHub</a>}
            {p.contact.linkedin && <a className="btn ghost" href={p.contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            {p.contact.leetcode && <a className="btn ghost" href={p.contact.leetcode} target="_blank" rel="noreferrer">LeetCode</a>}
            {p.contact.codeforces && <a className="btn ghost" href={p.contact.codeforces} target="_blank" rel="noreferrer">Codeforces</a>}
            {p.contact.resume && <a className="btn ghost" href={p.contact.resume} target="_blank" rel="noreferrer">Resume</a>}
          </div>
        </section>

        <section>
          <h2>Skills</h2>
          {[...new Set(p.skills.map((s) => s.group))].map((g) => (
            <div className="skill-group" key={g}>
              <div className="skill-group-name">{g}</div>
              <div className="chips">
                {p.skills.filter((s) => s.group === g).map((s) => (
                  <span className="chip" key={s.name}>{s.name}</span>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section>
          <h2>Projects</h2>
          <div className="classic-grid">
            {p.projects.map((pr) => (
              <article className="classic-card" key={pr.name} style={{ borderTopColor: pr.color }}>
                {pr.image && <img src={pr.image} alt="" />}
                <h3>{pr.name}</h3>
                <p>{pr.description}</p>
                <ul className="classic-bullets">{pr.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
                <div className="chips">{pr.tech.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
                <div className="btns">
                  {pr.live && <a className="btn small" href={pr.live} target="_blank" rel="noreferrer">Live</a>}
                  {pr.repo && <a className="btn small ghost" href={pr.repo} target="_blank" rel="noreferrer">Code</a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        {p.timeline.length > 0 && (
          <section>
            <h2>Journey</h2>
            <ol className="classic-timeline">
              {p.timeline.map((m) => (
                <li key={m.year + m.title}>
                  <span className="classic-year">{m.year}</span>
                  <div>
                    <strong>{m.title}</strong> · {m.org}
                    {m.place && <div className="classic-place">{m.place}</div>}
                    <p>{m.detail}</p>
                    {m.points && <ul className="classic-bullets">{m.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {p.achievements.length > 0 && (
          <section>
            <h2>Achievements</h2>
            <ul className="classic-list">
              {p.achievements.map((a) => (
                <li key={a.title}>
                  🏆 <strong>{a.title}</strong>{a.year && ` (${a.year})`}: {a.detail}
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <footer className="classic-foot">© {new Date().getFullYear()} {p.name}</footer>
    </div>
  )
}
