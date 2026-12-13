import { useState } from 'react'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Code2,
  Compass,
  Database,
  Download,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  Menu,
  Radio,
  ShieldCheck,
  X,
} from 'lucide-react'

const githubUrl = 'https://github.com/Ramya0405'
const linkedinUrl =
  'https://www.linkedin.com/in/ramya-satya-sree-devi-097672418'
const emailAddress = 'ramyadwarampudi2004@gmail.com'
const resumeUrl = `${import.meta.env.BASE_URL}ramya-satya-sree-devi-dwarampudi-resume.docx`

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
]

const skillGroups = [
  { title: 'Programming', skills: ['Java', 'SQL'], icon: Code2 },
  {
    title: 'Backend',
    skills: [
      'JDBC',
      'Spring Framework',
      'Spring Boot',
      'REST APIs',
      'Hibernate',
      'JPA',
      'Spring Security',
      'JWT',
    ],
    icon: Layers3,
  },
  { title: 'Database', skills: ['MySQL'], icon: Database },
  { title: 'Build tools', skills: ['Maven'], icon: Code2 },
  { title: 'Testing', skills: ['JUnit', 'Mockito'], icon: Check },
  { title: 'Cloud & DevOps', skills: ['AWS', 'Docker', 'Linux'], icon: Radio },
  { title: 'Version control', skills: ['Git', 'GitHub'], icon: Code2 },
]

const projectTechnologies = [
  'Java 25',
  'Spring Boot',
  'MySQL',
  'JPA',
  'Flyway',
  'JWT',
  'Ed25519',
  'JUnit',
]

function SectionHeading({
  number,
  eyebrow,
  title,
}: {
  number: string
  eyebrow: string
  title: string
}) {
  return (
    <div className="section-heading">
      <span className="section-number">{number}</span>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Ramya Dwarampudi, home">
          <span className="wordmark-mark">R<span>.</span></span>
          <span className="wordmark-name">RAMYA DWARAMPUDI</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav
          className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let&apos;s talk <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </nav>
      </header>

      <main id="main">
        <section className="hero page-width" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="availability">
              <span className="availability-dot" aria-hidden="true" />
              FOCUSING ON BACKEND ENGINEERING
            </p>
            <p className="hero-kicker">ASPIRING JAVA BACKEND ENGINEER · EARLY CAREER</p>
            <h1 id="hero-title">
              Building the
              <br />
              <span>logic behind</span>
              <br />
              better products.
            </h1>
            <p className="hero-name">Ramya Satya Sree Devi Dwarampudi</p>
            <p className="hero-intro">
              I&apos;m Ramya — an aspiring Java Backend Engineer focused on
              building secure, dependable applications with Java, Spring Boot,
              REST APIs, and SQL.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowDownRight size={16} aria-hidden="true" />
              </a>
              <a
                className="button button-quiet"
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Code2 size={16} aria-hidden="true" /> GitHub
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a
                className="button button-quiet"
                href={resumeUrl}
                download
              >
                <Download size={15} aria-hidden="true" /> Download resume
              </a>
            </div>
            <div className="hero-meta">
              <span><MapPin size={14} aria-hidden="true" /> Andhra Pradesh, India</span>
              <a href={`mailto:${emailAddress}`}>
                <Mail size={14} aria-hidden="true" /> Get in touch
              </a>
            </div>
          </div>

          <aside className="hero-card" aria-label="Engineering focus">
            <div className="hero-card-top">
              <span className="card-label"><span className="tiny-square" /> ENGINEERING FOCUS</span>
              <span className="card-index">01 / 04</span>
            </div>
            <div className="focus-graphic" aria-hidden="true">
              <div className="focus-orbit orbit-outer" />
              <div className="focus-orbit orbit-inner" />
              <div className="focus-center"><Code2 size={26} strokeWidth={1.5} /></div>
              <span className="orbit-node node-top"><Database size={15} /></span>
              <span className="orbit-node node-right"><ShieldCheck size={15} /></span>
              <span className="orbit-node node-bottom"><Layers3 size={15} /></span>
            </div>
            <div className="focus-copy">
              <p className="eyebrow">MY APPROACH</p>
              <h2>Reliable by design.<br />Thoughtful in every detail.</h2>
              <p>From data integrity to secure APIs, I care about how a system behaves beneath the interface.</p>
            </div>
            <div className="hero-card-bottom">
              <span>JAVA</span><span>SPRING BOOT</span><span>API DESIGN</span>
            </div>
          </aside>
          <a className="scroll-cue" href="#about" aria-label="Scroll to about section">
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </section>

        <section className="about-section section-shell" id="about">
          <div className="page-width">
            <SectionHeading number="01" eyebrow="A LITTLE ABOUT ME" title="Engineering with intent." />
            <div className="about-grid">
              <p className="about-lead">
                I enjoy solving the parts of software users don&apos;t always see —
                the systems that make an experience <span>work, reliably.</span>
              </p>
              <div className="about-detail">
                <p>
                  I&apos;m an aspiring backend engineer with hands-on experience
                  building Java applications and cloud-backed services. My work
                  spans REST API design, data persistence, authentication, and
                  thoughtful testing.
                </p>
                <p>
                  I&apos;m especially interested in backend engineering, system
                  reliability, and secure application design — and in learning
                  from a team that takes good engineering seriously.
                </p>
                <a className="text-link" href="#contact">
                  A role in mind? Let&apos;s connect <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="principle-row">
              <div className="principle"><span>01</span><p>Clear, dependable APIs</p></div>
              <div className="principle"><span>02</span><p>Data integrity first</p></div>
              <div className="principle"><span>03</span><p>Tested, maintainable code</p></div>
            </div>
          </div>
        </section>

        <section className="skills-section section-shell" id="skills">
          <div className="page-width">
            <SectionHeading number="02" eyebrow="TOOLS OF THE TRADE" title="Technical toolkit." />
            <p className="section-intro">
              Technologies I&apos;ve worked with across backend development,
              databases, and cloud.
            </p>
            <div className="skills-grid">
              {skillGroups.map(({ title, skills, icon: Icon }) => (
                <article className="skill-card" key={title}>
                  <div className="skill-card-heading">
                    <span className="skill-icon"><Icon size={16} aria-hidden="true" /></span>
                    <h3>{title}</h3>
                  </div>
                  <ul className="skill-tags">
                    {skills.map((skill) => <li key={skill}>{skill}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="experience-section section-shell" id="experience">
          <div className="page-width">
            <SectionHeading number="03" eyebrow="WHERE I'VE CONTRIBUTED" title="Experience." />
            <article className="experience-card">
              <div className="experience-overview">
                <span className="experience-icon"><BriefcaseBusiness size={19} aria-hidden="true" /></span>
                <div>
                  <p className="eyebrow">INTERNSHIP · REMOTE</p>
                  <h3>Tynoc Tech</h3>
                  <p className="experience-role">Cloud Engineer Intern</p>
                </div>
                <p className="experience-date">AUG — SEP 2026</p>
              </div>
              <div className="experience-details">
                <ul className="achievement-list">
                  <li>Engineered a serverless task management application using AWS S3, CloudFront, API Gateway, Lambda, DynamoDB, and CloudWatch.</li>
                  <li>Implemented POST and GET REST API operations using Lambda, API Gateway, and DynamoDB.</li>
                  <li>Developed a CloudOps Status Dashboard covering 5 AWS services, 4 infrastructure metrics, and automated 30-second refresh.</li>
                </ul>
                <div className="experience-tech" aria-label="Technologies used">
                  {['AWS', 'Lambda', 'API Gateway', 'DynamoDB', 'CloudWatch'].map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="projects-section section-shell" id="projects">
          <div className="page-width">
            <SectionHeading number="04" eyebrow="SELECTED WORK" title="Built to solve real problems." />
            <article className="project-card">
              <div className="project-topline">
                <span className="project-label"><span className="tiny-square" /> FEATURED PROJECT</span>
                <a
                  className="project-github"
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="View Ramya's GitHub profile"
                >
                  <Code2 size={17} aria-hidden="true" /> View on GitHub
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
              <div className="project-heading">
                <div>
                  <p className="project-overline">OFFLINE-FIRST PAYMENT SYSTEM</p>
                  <h3>OfflinePay<span>.</span></h3>
                  <p className="project-subtitle">Offline-First Digital Payment Simulation and Transaction Reconciliation Engine</p>
                </div>
                <span className="project-status"><span /> PERSONAL PROJECT</span>
              </div>

              <div className="architecture-panel">
                <div className="architecture-heading">
                  <span><Layers3 size={14} aria-hidden="true" /> SYSTEM FLOW</span>
                  <span>OFFLINE → SYNCHRONIZED</span>
                </div>
                <div className="flow-diagram" role="img" aria-label="OfflinePay flow: device creates an offline transaction, signs it with Ed25519, sends it through authenticated sync, and reconciles it with the MySQL ledger using duplicate detection and database locking.">
                  <div className="flow-node">
                    <span className="flow-icon"><Radio size={17} aria-hidden="true" /></span>
                    <strong>Device wallet</strong>
                    <small>Offline transaction</small>
                  </div>
                  <span className="flow-connector"><ArrowRight size={15} aria-hidden="true" /><small>Ed25519</small></span>
                  <div className="flow-node">
                    <span className="flow-icon"><ShieldCheck size={17} aria-hidden="true" /></span>
                    <strong>Secure sync</strong>
                    <small>JWT · signature check</small>
                  </div>
                  <span className="flow-connector"><ArrowRight size={15} aria-hidden="true" /><small>reconcile</small></span>
                  <div className="flow-node">
                    <span className="flow-icon"><Database size={17} aria-hidden="true" /></span>
                    <strong>MySQL ledger</strong>
                    <small>Lock · deduplicate</small>
                  </div>
                </div>
                <div className="flow-caption">
                  <span>TRANSACTION RECONCILIATION</span>
                  <span>INTEGRITY AT EVERY STEP</span>
                </div>
              </div>

              <div className="project-information">
                <div className="project-description">
                  <p>
                    A simulation of payment flows that can continue offline,
                    then reconcile securely when devices reconnect. Designed
                    around multi-device spending limits and duplicate
                    transaction detection.
                  </p>
                  <div className="project-highlights">
                    <h4>Engineering challenges</h4>
                    <div className="challenge-row">
                      <span className="challenge-index">01</span>
                      <p><strong>Preventing double-spend</strong><br />Multi-device spending limits and database locking during synchronization.</p>
                    </div>
                    <div className="challenge-row">
                      <span className="challenge-index">02</span>
                      <p><strong>Trusting an offline transaction</strong><br />Ed25519 signatures and JWT authentication for secure synchronization.</p>
                    </div>
                    <div className="challenge-row">
                      <span className="challenge-index">03</span>
                      <p><strong>Reconciling safely</strong><br />Duplicate detection across wallet, device, merchant, and ledger modules.</p>
                    </div>
                  </div>
                </div>
                <div className="project-facts">
                  <div className="project-fact">
                    <span>QUALITY CHECK</span>
                    <strong><Check size={15} aria-hidden="true" /> 7 / 7 tests passing</strong>
                  </div>
                  <div className="project-fact">
                    <span>API DOCUMENTATION</span>
                    <strong>18 REST endpoints</strong>
                  </div>
                  <div className="project-fact">
                    <span>CORE MODULES</span>
                    <strong>Wallet · Device · Merchant · Ledger</strong>
                  </div>
                  <div className="project-fact">
                    <span>TECHNOLOGIES</span>
                    <div className="project-tags">
                      {projectTechnologies.map((technology) => <span key={technology}>{technology}</span>)}
                    </div>
                  </div>
                </div>
              </div>
              <div className="project-footer">
                <a className="text-link" href={githubUrl} target="_blank" rel="noreferrer">
                  Explore the project on GitHub <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <span>DESIGNED &amp; BUILT BY RAMYA</span>
              </div>
            </article>
          </div>
        </section>

        <section className="education-section section-shell" id="education">
          <div className="page-width">
            <SectionHeading number="05" eyebrow="EDUCATION & INITIATIVES" title="Grounded in learning." />
            <div className="education-grid">
              <article className="education-card">
                <span className="education-icon"><GraduationCap size={19} aria-hidden="true" /></span>
                <p className="eyebrow">B.TECH · 2022—2026</p>
                <h3>Avanthi Institute of Engineering and Technology</h3>
                <p className="degree-title">Computer Science and Engineering (Data Science)</p>
                <div className="academic-facts">
                  <div><span>CGPA</span><strong>8.5</strong></div>
                  <div><span>ACADEMICS</span><strong>Top 5%</strong></div>
                </div>
                <p className="msme-note">Represented the college in the MSME program, earning Top 5% participant recognition.</p>
              </article>
              <div className="initiative-column">
                <article className="initiative-card">
                  <span className="initiative-icon"><Compass size={17} aria-hidden="true" /></span>
                  <p className="eyebrow">BUILDING IN COMMUNITY</p>
                  <h3>Skillora</h3>
                  <p>Building a student-focused learning community for doubt resolution and practical skill development.</p>
                </article>
                <article className="initiative-card open-source-card">
                  <span className="initiative-icon"><Code2 size={17} aria-hidden="true" /></span>
                  <p className="eyebrow">GROWING IN PUBLIC</p>
                  <h3>Open source</h3>
                  <p>Actively exploring open-source development and community-driven contributions.</p>
                  <a className="text-link" href={githubUrl} target="_blank" rel="noreferrer">
                    Find me on GitHub <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section section-shell" id="contact">
          <div className="page-width contact-inner">
            <div className="contact-copy">
              <p className="eyebrow"><span className="tiny-square" /> HAVE A ROLE OR PROJECT IN MIND?</p>
              <h2>Let&apos;s build something <span>reliable.</span></h2>
              <p>I&apos;m open to early-career backend engineering opportunities and thoughtful conversations about building better software.</p>
              <a className="button button-primary contact-cta" href={`mailto:${emailAddress}`}>
                <Mail size={16} aria-hidden="true" /> Email me
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
            <div className="contact-links">
              <a href={`mailto:${emailAddress}`}>
                <span className="contact-link-icon"><Mail size={16} aria-hidden="true" /></span>
                <span><small>EMAIL</small><strong>{emailAddress}</strong></span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a href="tel:+919390468189">
                <span className="contact-link-icon"><Radio size={16} aria-hidden="true" /></span>
                <span><small>PHONE</small><strong>+91 9390468189</strong></span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a href={linkedinUrl} target="_blank" rel="noreferrer">
                <span className="contact-link-icon"><BriefcaseBusiness size={16} aria-hidden="true" /></span>
                <span><small>LINKEDIN</small><strong>Connect with me</strong></span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a href={githubUrl} target="_blank" rel="noreferrer">
                <span className="contact-link-icon"><Code2 size={16} aria-hidden="true" /></span>
                <span><small>GITHUB</small><strong>Explore my work</strong></span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer page-width">
        <a className="wordmark footer-wordmark" href="#home">
          <span className="wordmark-mark">R<span>.</span></span>
          <span className="wordmark-name">RAMYA DWARAMPUDI</span>
        </a>
        <p>Designed with care. Built with intention.</p>
        <a className="back-to-top" href="#home">BACK TO TOP <ChevronDown size={13} aria-hidden="true" /></a>
      </footer>
    </>
  )
}

export default App
