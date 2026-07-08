import { portfolio, type Link } from './data/portfolio'

const navItems = [
  { label: '소개', href: '#about' },
  { label: '기술', href: '#skills' },
  { label: '프로젝트', href: '#projects' },
  { label: '경험', href: '#experience' },
  { label: '연락', href: '#contact' },
]

function ExternalLink({ link }: { link: Link }) {
  return (
    <a href={link.href} target="_blank" rel="noreferrer">
      {link.label}
    </a>
  )
}

function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label={`${portfolio.name} 홈`}>
          {portfolio.name}
        </a>
        <nav className="site-nav" aria-label="주요 섹션">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">{portfolio.availability}</p>
              <h1 id="hero-title">{portfolio.name}</h1>
              <p className="hero-role">{portfolio.role}</p>
              <p className="hero-tagline">{portfolio.tagline}</p>
              <div className="hero-actions" aria-label="주요 링크">
                <a className="button primary" href={`mailto:${portfolio.email}`}>
                  이메일 보내기
                </a>
                <a className="button secondary" href="#projects">
                  프로젝트 보기
                </a>
              </div>
            </div>

            <aside className="profile-panel" aria-label="프로필 요약">
              <div>
                <span className="panel-label">Based in</span>
                <strong>{portfolio.location}</strong>
              </div>
              <div>
                <span className="panel-label">Focus</span>
                <strong>Readable UI, Reliable Delivery</strong>
              </div>
              <div>
                <span className="panel-label">Contact</span>
                <a href={`mailto:${portfolio.email}`}>{portfolio.email}</a>
              </div>
            </aside>
          </div>
        </section>

        <section id="about" className="section" aria-labelledby="about-title">
          <div className="container split-section">
            <div>
              <p className="section-kicker">About</p>
              <h2 id="about-title">문제를 명확한 화면과 흐름으로 바꿉니다.</h2>
            </div>
            <p className="lead">{portfolio.summary}</p>
          </div>
        </section>

        <section id="skills" className="section muted" aria-labelledby="skills-title">
          <div className="container">
            <div className="section-heading">
              <p className="section-kicker">Skills</p>
              <h2 id="skills-title">제품을 끝까지 완성하는 기술 스택</h2>
            </div>
            <div className="skill-grid">
              {portfolio.skills.map((group) => (
                <article className="skill-card" key={group.title}>
                  <h3>{group.title}</h3>
                  <ul className="tag-list">
                    {group.items.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section" aria-labelledby="projects-title">
          <div className="container">
            <div className="section-heading">
              <p className="section-kicker">Projects</p>
              <h2 id="projects-title">작게 만들고 빠르게 검증한 프로젝트</h2>
            </div>
            <div className="project-grid">
              {portfolio.projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                  <p className="project-impact">{project.impact}</p>
                  <ul className="tag-list">
                    {project.stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="card-links">
                    {project.links.map((link) => (
                      <ExternalLink key={link.href} link={link} />
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="experience"
          className="section muted"
          aria-labelledby="experience-title"
        >
          <div className="container split-section">
            <div>
              <p className="section-kicker">Experience</p>
              <h2 id="experience-title">협업과 배포를 염두에 둔 개발 경험</h2>
            </div>
            <div className="timeline">
              {portfolio.experience.map((item) => (
                <article className="timeline-item" key={`${item.period}-${item.role}`}>
                  <p>{item.period}</p>
                  <h3>
                    {item.role} · {item.company}
                  </h3>
                  <span>{item.description}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section contact" aria-labelledby="contact-title">
          <div className="container contact-inner">
            <div>
              <p className="section-kicker">Contact</p>
              <h2 id="contact-title">함께 만들 제품 이야기를 들려주세요.</h2>
              <p>
                프로젝트 협업, 채용 제안, 코드 리뷰 요청 모두 환영합니다. 가장 빠른
                연락은 이메일입니다.
              </p>
            </div>
            <div className="contact-actions">
              <a className="button primary" href={`mailto:${portfolio.email}`}>
                {portfolio.email}
              </a>
              <div className="social-links" aria-label="소셜 링크">
                {portfolio.links.map((link) => (
                  <ExternalLink key={link.href} link={link} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} {portfolio.name}. Built with React, Vite, and GitHub Pages.</p>
      </footer>
    </div>
  )
}

export default App
