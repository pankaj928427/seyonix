import { useEffect, useState } from 'react'
import './App.css'

const services = [
  {
    number: '01',
    title: 'AI & Intelligent Systems',
    description:
      'AI systems, assistants and intelligent workflows designed around real business problems.',
    tags: ['AI Systems', 'Automation', 'LLM Integration'],
  },
  {
    number: '02',
    title: 'Software & SaaS',
    description:
      'Scalable web platforms and SaaS products engineered from idea to production.',
    tags: ['SaaS', 'Web Apps', 'APIs'],
  },
  {
    number: '03',
    title: 'Digital Engineering',
    description:
      'High-performance digital experiences, internal tools and business infrastructure.',
    tags: ['Websites', 'Dashboards', 'Infrastructure'],
  },
]

const work = [
  {
    number: '01',
    type: 'AI PRODUCT / HEALTHCARE',
    title: 'DrNova AI',
    description:
      'An intelligent medical assistant experience designed to help clinics deliver faster, smarter patient interactions.',
    metric: 'AI assistant',
    visual: 'pulse',
    link: 'https://drnova-ai-demo.vercel.app/',
  },
  {
    number: '02',
    type: 'DIGITAL EXPERIENCE / INTERIORS',
    title: 'Sharma Decor',
    description:
      'A premium digital experience for an interior and furniture business, designed to turn visitors into enquiries.',
    metric: 'Web experience',
    visual: 'grid',
    link: 'https://sharmadecor-ze86.vercel.app/',
  },
  {
    number: '03',
    type: 'AI INFRASTRUCTURE / RESEARCH',
    title: 'AI Evaluation Engine',
    description:
      'An evaluation system designed to assess AI outputs and create a more measurable development workflow.',
    metric: 'Evaluation system',
    visual: 'nodes',
   link: 'research',
  },
]

const technologies = [
  'Artificial Intelligence',
  'Python',
  'React',
  'Next.js',
  'Node.js',
  'APIs',
  'Cloud',
  'Automation',
]

function Mark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  )
}

function Logo() {
  return (
    <img
      className="brand-logo"
      src="/seyonix.logo.png"
      alt="Seyonix Groups"
      style={{
        width: '132px',
        height: 'auto',
        display: 'block',
        objectFit: 'contain',
      }}
    />
  )
}

function Arrow({ external = false }) {
  return (
    <span className="arrow" aria-hidden="true">
      {external ? '↗' : '→'}
    </span>
  )
}

function App() {
  const [contactSent, setContactSent] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showResearch, setShowResearch] = useState(false)

  useEffect(() => {
    const hero = document.querySelector('.hero')
    const orbit = document.querySelector('.hero-orbit')

    if (!hero || !orbit) return

    const desktopQuery = window.matchMedia(
      '(min-width: 1101px) and (pointer: fine)'
    )

    if (!desktopQuery.matches) return

    let frame = null

    const handleMouseMove = (event) => {
      const rect = hero.getBoundingClientRect()

      const x =
        (event.clientX - (rect.left + rect.width / 2)) / rect.width

      const y =
        (event.clientY - (rect.top + rect.height / 2)) / rect.height

      const primaryX = x * 22
      const primaryY = y * 16

      const secondaryX = x * -34
      const secondaryY = y * -25

      const panelX = x * -12
      const panelY = y * -9

      if (frame) {
        cancelAnimationFrame(frame)
      }

      frame = requestAnimationFrame(() => {
        orbit.style.setProperty('--primary-x', `${primaryX}px`)
        orbit.style.setProperty('--primary-y', `${primaryY}px`)

        orbit.style.setProperty('--secondary-x', `${secondaryX}px`)
        orbit.style.setProperty('--secondary-y', `${secondaryY}px`)

        orbit.style.setProperty('--panel-x', `${panelX}px`)
        orbit.style.setProperty('--panel-y', `${panelY}px`)
      })
    }

    const handleMouseLeave = () => {
      if (frame) {
        cancelAnimationFrame(frame)
      }

      frame = requestAnimationFrame(() => {
        orbit.style.setProperty('--primary-x', '0px')
        orbit.style.setProperty('--primary-y', '0px')

        orbit.style.setProperty('--secondary-x', '0px')
        orbit.style.setProperty('--secondary-y', '0px')

        orbit.style.setProperty('--panel-x', '0px')
        orbit.style.setProperty('--panel-y', '0px')
      })
    }

    hero.addEventListener('mousemove', handleMouseMove)
    hero.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      if (frame) {
        cancelAnimationFrame(frame)
      }

      hero.removeEventListener('mousemove', handleMouseMove)
      hero.removeEventListener('mouseleave', handleMouseLeave)
    }
      }, [])

      useEffect(() => {
        const sections = document.querySelectorAll('.section')

        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible')
                observer.unobserve(entry.target)
              }
            })
          },
          {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px',
          }
        )

        sections.forEach((section) => {
          observer.observe(section)
        })

        return () => {
          observer.disconnect()
        }
      }, [])

      const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setContactSent(true)
  }
  if (showResearch) {
  return (
    <div className="research-page">
      <button
        className="research-back"
        onClick={() => setShowResearch(false)}
      >
        ← Back to Seyonix
      </button>

      <main className="research-content">
        <div className="research-hero">
          <span className="eyebrow">SEYONIX RESEARCH</span>

          <h1>
            Exploring the systems
            <br />
            <span>behind intelligence.</span>
          </h1>

          <p className="research-intro">
            Research, experiments and technical explorations from Seyonix
            Groups — exploring new ideas in artificial intelligence,
            intelligent systems and software engineering.
          </p>
        </div>

        <div className="research-divider" />

        <section className="research-list">

          {/* RESEARCH 01 */}
          <article className="research-item">
            <div className="research-index">01</div>

            <div className="research-main">
              <span className="research-type">
                AI INFRASTRUCTURE / RESEARCH
              </span>

              <h2>AI Evaluation Engine</h2>

              <p>
                An evaluation system designed to assess AI outputs and create
                a more measurable development workflow.
              </p>

              <button className="research-link">
                Read research
                <Arrow external />
              </button>
            </div>

            <div className="research-status">
              <span className="research-status-dot" />
              RESEARCH
            </div>
          </article>

          {/* RESEARCH 02 */}
          <article className="research-item">
            <div className="research-index">02</div>

            <div className="research-main">
              <span className="research-type">
                ARTIFICIAL INTELLIGENCE / RESEARCH
              </span>

              <h2>BrainAGI</h2>

              <p>
                An ongoing research direction exploring hybrid cognitive
                architectures and new approaches to intelligent systems.
              </p>

              <button className="research-link">
                Read research
                <Arrow external />
              </button>
            </div>

            <div className="research-status">
              <span className="research-status-dot" />
              IN DEVELOPMENT
            </div>
          </article>

          {/* COMING NEXT */}
          <article className="research-item research-coming-soon">
            <div className="research-index">03</div>

            <div className="research-main">
              <span className="research-type">
                SEYONIX RESEARCH
              </span>

              <h2>More research</h2>

              <p>
                New experiments, technical explorations and engineering
                findings will be published here as they develop.
              </p>
            </div>

            <div className="research-status">
              UPCOMING
            </div>
          </article>

        </section>
        <div className="research-contact">
  <div>
    <span className="research-contact-label">
      RESEARCH / COLLABORATION
    </span>

    <h3>Interested in what we're researching?</h3>

    <p>
      Want to contribute, collaborate, or explore research and investment
      opportunities with Seyonix Groups?
    </p>
  </div>

  <a
    href="mailto:seyonixdevelopers.pvt@gmail.com?subject=Seyonix%20Research%20Enquiry"
    className="research-contact-link"
  >
    Get in touch
    <Arrow external />
  </a>
</div>
      </main>
    </div>
  )
}

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container nav-wrap">
        <div className="nav-brand-spacer" aria-hidden="true" />

<nav className="desktop-nav" aria-label="Primary navigation">
  <button onClick={() => scrollTo('services')}>Services</button>
  <button onClick={() => scrollTo('work')}>Work</button>
  <button onClick={() => scrollTo('spark')}>Spark App</button>
  <button onClick={() => scrollTo('process')}>Process</button>
  <button onClick={() => scrollTo('about')}>About</button>
</nav>

<button
  className="nav-cta"
  onClick={() => {
    setMobileMenuOpen(false)
    scrollTo('contact')
  }}
>
  Start a project
  <Arrow />
</button>


<button
  className={`mobile-menu-button ${mobileMenuOpen ? 'is-open' : ''}`}
  onClick={() => setMobileMenuOpen((open) => !open)}
  aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
  aria-expanded={mobileMenuOpen}
>
  <span />
  <span />
</button>

<div className={`mobile-menu ${mobileMenuOpen ? 'is-open' : ''}`}>
  <button
    onClick={() => {
      setMobileMenuOpen(false)
      scrollTo('services')
    }}
  >
    <span>01</span>
    Services
  </button>

  <button
    onClick={() => {
      setMobileMenuOpen(false)
      scrollTo('work')
    }}
  >
    <span>02</span>
    Work
  </button>

  <button
    onClick={() => {
      setMobileMenuOpen(false)
      scrollTo('spark')
    }}
  >
    <span>03</span>
    Spark App
  </button>

  <button
    onClick={() => {
      setMobileMenuOpen(false)
      scrollTo('process')
    }}
  >
    <span>04</span>
    Process
  </button>

  <button
    onClick={() => {
      setMobileMenuOpen(false)
      scrollTo('about')
    }}
  >
    <span>05</span>
    About
  </button>

  <button
    className="mobile-menu-contact"
    onClick={() => {
      setMobileMenuOpen(false)
      scrollTo('contact')
    }}
  >
    Start a project
    <Arrow />
  </button>
</div>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero section">
          <div className="hero-grid" aria-hidden="true" />

          <div className="container hero-content">
            <div className="hero-kicker">
              <span className="status-dot" />
              DEEP-TECH / AI / SOFTWARE
            </div>

<div className="hero-title-row">
  <h1>
    We engineer
    <br />
    <span>intelligence.</span>
  </h1>

  <img
    className="hero-brand-logo"
    src="/seyonix.logo.png"
    alt="Seyonix Groups"
  />
</div>

            <p className="hero-description">
              Seyonix Groups builds intelligent systems, software products
              and digital infrastructure for businesses ready to move faster.
            </p>

            <div className="hero-actions">
              <button
                className="button button-primary"
                onClick={() => scrollTo('contact')}
              >
                Build with Seyonix
                <Arrow />
              </button>

              <button
                className="button button-secondary"
                onClick={() => scrollTo('work')}
              >
                Explore our work
                <Arrow />
              </button>
            </div>

            <div className="hero-meta">
              <div>
                <span>01</span>
                AI Systems
              </div>
              <div>
                <span>02</span>
                Software
              </div>
              <div>
                <span>03</span>
                Automation
              </div>
            </div>

<div className="hero-orbit" aria-hidden="true">

  {/* PRIMARY SYSTEM */}
  <div className="orbit-system orbit-system-primary">
    <div className="orbit orbit-one" />
    <div className="orbit orbit-two" />
    <div className="orbit orbit-three" />

    <div className="orbit-core">
      <Mark />
    </div>
  </div>


  {/* SECONDARY SYSTEM */}
  <div className="orbit-system orbit-system-secondary">
    <div className="secondary-orbit secondary-orbit-one" />
    <div className="secondary-orbit secondary-orbit-two" />
    <div className="secondary-orbit secondary-orbit-three" />

    <div className="secondary-core">
      <span className="secondary-dot" />
    </div>

    <span className="secondary-label">
      AUX / 02
    </span>
  </div>


  {/* SYSTEM ARCHITECTURE PANEL */}
  <div className="hero-system-panel">

    <div className="system-panel-header">
      <span>SYSTEM ARCHITECTURE</span>

      <span className="system-live">
        <i />
        LIVE
      </span>
    </div>


    <div className="system-panel-line" />


    <div className="system-module">
      <div className="module-index">
        01
      </div>

      <div className="module-content">
        <strong>INTELLIGENCE</strong>
        <span>AI / COGNITION</span>
      </div>

      <div className="module-status" />
    </div>


    <div className="system-module">
      <div className="module-index">
        02
      </div>

      <div className="module-content">
        <strong>AUTOMATION</strong>
        <span>WORKFLOW / AGENTS</span>
      </div>

      <div className="module-status" />
    </div>


    <div className="system-module">
      <div className="module-index">
        03
      </div>

      <div className="module-content">
        <strong>INFRASTRUCTURE</strong>
        <span>SOFTWARE / CLOUD</span>
      </div>

      <div className="module-status" />
    </div>


    <div className="system-panel-footer">
      <span>SEYONIX / CORE</span>
      <span>v2.0</span>
    </div>

  </div>

</div>
          </div>
        </section>

        {/* SPARK APP */}
        <section id="spark" className="section spark-section">
          <div className="container">
            <div className="spark-panel">
              <div className="spark-copy">
                <div className="spark-kicker">
                  <span>SEYONIX PRODUCT / 01</span>
                  <span className="spark-availability"><i /> AVAILABLE NOW</span>
                </div>
                <span className="eyebrow">ANDROID APP / VERSION 1.0.1</span>
                <h2>Meet Spark.<br /><span>Learn by doing.</span></h2>
                <p className="spark-description">
                  A coding-practice app designed to help students build consistency
                  through bite-sized questions, track progress, and explore
                  programming and AI one step at a time.
                </p>
                <div className="spark-topics" aria-label="Available learning tracks">
                  <span>C</span><span>C++</span><span>Python</span>
                  <span>Web Technologies</span><span>AI &amp; AI Agents</span>
                </div>
                <div className="spark-actions">
                  <a className="spark-download-button"
                    href="https://github.com/pankaj928427/seyonix/releases/download/v1.0.1/app-release.apk" download>
                    <span className="spark-download-icon" aria-hidden="true">↓</span>
                    Download Spark APK <Arrow external />
                  </a>
                  <a className="spark-release-link"
                    href="https://github.com/pankaj928427/seyonix/releases/tag/v1.0.1"
                    target="_blank" rel="noreferrer">
                    View release details <Arrow external />
                  </a>
                </div>
                <p className="spark-store-note">
                  <strong>Coming soon to Google Play.</strong> Until then, download Spark directly from this official Seyonix website. Android may show a security prompt for apps installed outside Play Store. Check that the download is from seyonix.vercel.app before proceeding.
                </p>
                <p className="spark-install-note">
                  Android APK · v1.0.1 · 11.1 MB. Existing v1.0.0 users must uninstall the previous app before installing this release. Sign in again after installation.
                </p>
              </div>
              <div className="spark-art" aria-hidden="true">
                <div className="spark-art-orbit spark-art-orbit-one" />
                <div className="spark-art-orbit spark-art-orbit-two" />
                <div className="spark-art-orbit spark-art-orbit-three" />
                <div className="spark-app-mark">
                  <img className="spark-app-logo" src="/spark-app-icon.webp" alt="Spark app icon" />
                </div>
                <div className="spark-art-caption"><span>SPARK / ANDROID</span><span>V 1.0.1</span></div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="section services-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">WHAT WE BUILD</span>
                <h2>
                  Technology with
                  <br />
                  <span>purpose.</span>
                </h2>
              </div>

              <p>
                We combine engineering, AI and product thinking to create
                systems that solve meaningful business problems.
              </p>
            </div>

            <div className="services-list">
              {services.map((service) => (
                <article className="service-row" key={service.number}>
                  <div className="service-number">{service.number}</div>

                  <div className="service-main">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>

                    <div className="tag-list">
                      {service.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>

                  <div className="service-arrow">
                    <Arrow />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WORK */}
        <section id="work" className="section work-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">SELECTED WORK</span>
                <h2>
                  Built to
                  <br />
                  <span>move.</span>
                </h2>
              </div>

              <p>
                A selection of products, digital experiences and intelligent
                systems we have designed and engineered.
              </p>
            </div>

            <div className="work-grid">
              {work.map((item) => {
                const isResearch = item.link === 'research'
                const Card = item.link && !isResearch ? 'a' : 'article'

                return (
                  <Card
                    key={item.number}
                    className={`work-card work-${item.visual}`}
                    href={!isResearch ? item.link || undefined : undefined}
                    target={!isResearch && item.link ? '_blank' : undefined}
                    rel={!isResearch && item.link ? 'noreferrer' : undefined}
                    onClick={isResearch ? () => setShowResearch(true) : undefined}
                  >
                    <div className="work-visual">
                      {item.visual === 'pulse' && (
                        <div className="pulse-visual">
                          <div className="pulse-line" />
                          <div className="pulse-point point-one" />
                          <div className="pulse-point point-two" />
                          <div className="pulse-point point-three" />
                        </div>
                      )}

                      {item.visual === 'grid' && (
                        <div className="grid-visual">
                          {Array.from({ length: 16 }).map((_, index) => (
                            <span key={index} />
                          ))}
                        </div>
                      )}

                      {item.visual === 'nodes' && (
                        <div className="nodes-visual">
                          <span className="node node-one" />
                          <span className="node node-two" />
                          <span className="node node-three" />
                          <span className="node node-four" />

                          <span className="connection connection-one" />
                          <span className="connection connection-two" />
                          <span className="connection connection-three" />
                        </div>
                      )}
                    </div>

                    <div className="work-content">
                      <div className="work-topline">
                        <span>{item.number}</span>
                        <span>{item.type}</span>
                      </div>

                      <h3>{item.title}</h3>

                      <p>{item.description}</p>

                      <div className="work-bottom">
                        <span>{item.metric}</span>

{isResearch ? (
  <span className="work-link">
    Read research
    <Arrow external />
  </span>
) : item.link ? (
  <span className="work-link">
    View project
    <Arrow external />
  </span>
) : (
  <span className="work-link muted-link">
    Case study
  </span>
)}
                      </div>
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section id="process" className="section process-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">HOW WE WORK</span>
                <h2>
                  From idea
                  <br />
                  <span>to impact.</span>
                </h2>
              </div>

              <p>
                A focused engineering process that keeps strategy, design and
                technology moving together.
              </p>
            </div>

            <div className="process-grid">
              <article>
                <span>01</span>
                <h3>Understand</h3>
                <p>
                  We identify the real problem, users, constraints and
                  opportunities before writing code.
                </p>
              </article>

              <article>
                <span>02</span>
                <h3>Architect</h3>
                <p>
                  We design the technical foundation, system architecture and
                  product direction around the outcome.
                </p>
              </article>

              <article>
                <span>03</span>
                <h3>Engineer</h3>
                <p>
                  We build, integrate and iterate rapidly while keeping the
                  system maintainable and scalable.
                </p>
              </article>

              <article>
                <span>04</span>
                <h3>Launch</h3>
                <p>
                  We take the system into production and continue improving it
                  based on real-world feedback.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* TECHNOLOGY */}
        <section className="section technology-section">
          <div className="container">
            <div className="technology-layout">
              <div>
                <span className="eyebrow">OUR STACK</span>
                <h2>
                  Built with
                  <br />
                  <span>modern primitives.</span>
                </h2>
              </div>

              <div className="technology-list">
                {technologies.map((technology, index) => (
                  <div className="technology-item" key={technology}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <strong>{technology}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

{/* ABOUT */}
<section id="about" className="section about-section">
  <div className="container">

    <div className="about-header">
      <div>
        <span className="eyebrow">ABOUT SEYONIX</span>

        <h2>
          We build the systems
          <br />
          <span>behind what's next.</span>
        </h2>
      </div>

      <div className="about-intro">
        <p>
          Seyonix Groups is a Pune-based technology company focused on
          artificial intelligence, software engineering and digital systems.
        </p>

        <p>
          We work with businesses, founders and teams to turn difficult
          ideas into useful technology — from intelligent automation and
          AI systems to SaaS platforms and digital experiences.
        </p>
      </div>
    </div>


    <div className="about-divider" />


    <div className="about-lower">

      {/* BRAND SYSTEM */}
      <div className="about-identity">

        <div className="about-identity-mark">
          <Mark />
        </div>

        <div>
          <strong>SEYONIX GROUPS</strong>
          <span>ENGINEERING INTELLIGENCE</span>
        </div>

      </div>


      {/* PRINCIPLES */}
      <div className="about-principles">

        <div className="about-principle">
          <span>01</span>

          <div>
            <h3>Understand deeply.</h3>
            <p>
              We start with the problem, the people and the outcome —
              not with technology for its own sake.
            </p>
          </div>
        </div>


        <div className="about-principle">
          <span>02</span>

          <div>
            <h3>Engineer precisely.</h3>
            <p>
              We design the right architecture and build systems that
              are practical, maintainable and ready to evolve.
            </p>
          </div>
        </div>


        <div className="about-principle">
          <span>03</span>

          <div>
            <h3>Create real value.</h3>
            <p>
              Technology should solve meaningful problems and create
              measurable value for the people using it.
            </p>
          </div>
        </div>

      </div>

    </div>


    <div className="about-footer">

      <div>
        <span>FOCUS</span>
        <strong>AI · SOFTWARE · AUTOMATION</strong>
      </div>

      <div>
        <span>BASE</span>
        <strong>PUNE, INDIA</strong>
      </div>

      <div>
        <span>APPROACH</span>
        <strong>RESEARCH-LED ENGINEERING</strong>
      </div>

      <div>
        <span>STATUS</span>
        <strong>
          <i className="about-status-dot" />
          BUILDING
        </strong>
      </div>

    </div>

  </div>
        </section>

        {/* CONTACT */}
<section id="contact" className="section contact-section">
  <div className="container">
    <div className="contact-grid">

      <div className="contact-intro">
        <span className="eyebrow">START A PROJECT</span>

        <h2>
          Have a problem
          <br />
          <span>worth solving?</span>
        </h2>

        <p>
          Tell us what you are building, what is not working, or where
          you want to go next. We will figure out the technology with you.
        </p>

        <a
          className="contact-primary"
          href="https://wa.me/919284279988"
          target="_blank"
          rel="noreferrer"
        >
          <span>Start a conversation</span>
          <span>↗</span>
        </a>
      </div>

      <div className="contact-details">

        <a
          className="contact-detail"
          href="https://wa.me/919284279988"
          target="_blank"
          rel="noreferrer"
        >
          <div>
            <span className="contact-label">WHATSAPP</span>
            <strong>Direct conversation</strong>
          </div>

          <span className="contact-arrow">↗</span>
        </a>

        <a
          className="contact-detail"
          href="mailto:seyonixdevelopers.pvt@gmail.com"
        >
          <div>
            <span className="contact-label">EMAIL</span>
            <strong>seyonixdevelopers.pvt@gmail.com</strong>
          </div>

          <span className="contact-arrow">↗</span>
        </a>

        <div className="contact-detail contact-location">
          <div>
            <span className="contact-label">LOCATION</span>
            <strong>Pune Division, India</strong>
          </div>

          <span className="contact-status">
            <i />
            AVAILABLE
          </span>
        </div>

      </div>

    </div>
  </div>
</section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <button
              className="logo-button footer-logo"
              onClick={() =>
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }
              aria-label="Seyonix Groups home"
            >
              <Logo />
            </button>

            <p>
              Engineering intelligent systems
              <br />
              for modern businesses.
            </p>
          </div>

          <div className="footer-grid">
            <div>
              <span className="footer-label">EXPLORE</span>

              <button onClick={() => scrollTo('services')}>
                Services
              </button>

              <button onClick={() => scrollTo('work')}>
                Work
              </button>

              <button onClick={() => scrollTo('spark')}>
                Spark App
              </button>

              <button onClick={() => scrollTo('process')}>
                Process
              </button>

              <button onClick={() => scrollTo('about')}>
                About
              </button>
            </div>

            <div>
              <span className="footer-label">CONNECT</span>

              <button onClick={() => scrollTo('contact')}>
                Contact
              </button>

              <a
                href="https://www.instagram.com/seyoni.x/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
                <Arrow external />
              </a>
            </div>

            <div>
              <span className="footer-label">LOCATION</span>

              <span>Pune, Maharashtra</span>
              <span>India</span>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Seyonix Groups</span>
            <span>Built for what comes next.</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App