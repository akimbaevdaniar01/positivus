import { useRef, useState } from 'react'
import type { CSSProperties, FormEvent, ReactNode } from 'react'
import { caseStudies, navLinks, partners, process, services, team, testimonial } from './content'
import { assetUrl, Brand, Graphic } from './graphics'

function NavLinks({ close, requestQuote }: { close?: () => void; requestQuote: () => void }) {
  return navLinks.map(link => (
    'href' in link
      ? <a key={link.label} href={link.href} onClick={() => {
        if (link.label === 'Pricing') requestQuote()
        close?.()
      }}>{link.label}</a>
      : <span key={link.label} aria-disabled="true">{link.label}</span>
  ))
}

function Landing({ requestQuote }: { requestQuote: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  return (
    <div className="container landing">
      <header className="site-header flex items-center justify-between" onKeyDown={event => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false)
          menuButton.current?.focus()
        }
      }}>
        <Brand />
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-controls="main-menu" aria-expanded={menuOpen} ref={menuButton} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
        <nav id="main-menu" aria-label="Main navigation" className={`site-nav ${menuOpen ? 'is-open' : ''}`}>
          <NavLinks close={() => setMenuOpen(false)} requestQuote={requestQuote} />
          <a className="button button-outline" href="#contact" onClick={() => {
            requestQuote()
            setMenuOpen(false)
          }}>Request a quote</a>
        </nav>
      </header>
      <div className="hero">
        <h1>Navigating the digital landscape for success</h1>
        <Graphic name="hero" width={600.457} height={515} className="hero-art" />
        <p>Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.</p>
        <a className="button hero-button" href="#contact">Book a consultation</a>
      </div>
      <ul className="partners" aria-label="Our partners">
        {partners.map(partner => {
          const src = assetUrl(partner.asset)
          return <li key={partner.asset}>{src
            ? <img src={src} alt={partner.name} width={partner.width} height="48" />
            : <span className={`partner-text partner-${partner.asset}`} style={{ width: partner.width }}>{partner.name}</span>}</li>
        })}
      </ul>
    </div>
  )
}

function Section({ id, title, description, width, children }: {
  id: string
  title: string
  description: string
  width: number
  children: ReactNode
}) {
  return (
    <section className={`container section section-${id}`} id={id} aria-labelledby={`${id}-title`}>
      <header className="section-heading">
        <h2 id={`${id}-title`}><span className="highlight">{title}</span></h2>
        <p style={{ maxWidth: width }}>{description}</p>
      </header>
      {children}
    </section>
  )
}

function Services({ requestQuote }: { requestQuote: () => void }) {
  return (
    <>
      <Section id="services" title="Services" width={580}
        description="At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:">
        <div className="services-grid grid gap-[40px]">
          {services.map(service => (
            <article key={service.art} className={`service-card outlined-card service-${service.color}`}>
              <h3>{service.lines.map(line => <span className={`highlight highlight-${service.label}`} key={line}>{line}</span>)}</h3>
              <Graphic className="service-art" name={service.art} width={210} height={service.height} />
              <a className="service-link" href="#contact" aria-label={`Learn more about ${service.lines.join(' ')}`}>
                {assetUrl(service.color === 'ink' ? 'service-arrow-light' : 'service-arrow')
                  ? <Graphic name={service.color === 'ink' ? 'service-arrow-light' : 'service-arrow'} width={41} height={41} />
                  : <span className="service-arrow" aria-hidden="true">↗</span>}
                <span className="service-link-label">Learn more</span>
              </a>
            </article>
          ))}
        </div>
      </Section>
      <aside className="container proposal" aria-labelledby="proposal-title">
        <div className="proposal-panel">
          <div className="proposal-copy flex flex-col items-start gap-[26px]">
            <h3 id="proposal-title">Let’s make things happen</h3>
            <p>Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.</p>
            <a className="button" href="#contact" onClick={requestQuote}>Get your free proposal</a>
          </div>
          <Graphic name="cta" className="proposal-art" width={494} height={395} />
        </div>
      </aside>
    </>
  )
}

function Cases() {
  const [selected, setSelected] = useState<(typeof caseStudies)[number]>(caseStudies[0])
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <Section id="use-cases" title="Case Studies" width={580}
      description="Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies">
      <div className="case-panel inset-panel" tabIndex={0} aria-label="Case studies">
        {caseStudies.map(study => (
          <article className="case-study" key={study.title}>
            <p>{study.description}</p>
            <button className="case-link" type="button" aria-label={`Learn more: ${study.title}`}
              onClick={() => { setSelected(study); dialog.current?.showModal() }}>
              Learn more
              {assetUrl('case-arrow') ? <Graphic name="case-arrow" width={20.32} height={19.534} /> : <span aria-hidden="true">↗</span>}
            </button>
          </article>
        ))}
      </div>
      <dialog className="case-dialog" ref={dialog} aria-labelledby="case-dialog-title">
        <h3 id="case-dialog-title">{selected.title}</h3>
        <p>{selected.description}</p>
        <form method="dialog"><button className="button" type="submit">Close</button></form>
      </dialog>
    </Section>
  )
}

function Process() {
  const [active, setActive] = useState<number | null>(() => matchMedia('(max-width: 767px)').matches ? null : 0)

  return (
    <Section id="process" title="Our Working Process" width={292}
      description="Step-by-Step Guide to Achieving Your Business Goals">
      <div className="process-list inset-panel flex flex-col gap-[30px]">
        {process.map((step, index) => {
          const expanded = active === index
          const icon = expanded ? 'process-minus' : 'process-plus'
          return (
            <article className="process-card outlined-card" data-expanded={expanded} key={step.title}>
              <h3>
                <button type="button" className="process-toggle" aria-expanded={expanded} aria-controls={`step-${index + 1}`}
                  onClick={() => setActive(expanded ? null : index)}>
                  <span className="process-number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="process-name">{step.title}</span>
                  {assetUrl(icon)
                    ? <Graphic name={icon} className="process-icon" width={58} height={58} />
                    : <span className="process-icon process-icon-fallback" aria-hidden="true">{expanded ? '−' : '+'}</span>}
                </button>
              </h3>
              <p className="process-description" id={`step-${index + 1}`} hidden={!expanded}>{step.description}</p>
            </article>
          )
        })}
      </div>
    </Section>
  )
}

function Team() {
  const [showAll, setShowAll] = useState(false)
  return (
    <Section id="team" title="Team" width={473}
      description="Meet the skilled and experienced team behind our successful digital marketing strategies">
      <div className="team-grid" id="team-grid" data-show-all={showAll}>
        {team.map(member => (
          <article className="team-card outlined-card" key={member.name}>
            <div className="team-person">
              <Graphic className="team-photo" name={member.photo} width={member.photo === 'john' ? 105.64 : 102.823} height={102.823} />
              <div className="team-names">
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
              {assetUrl('team-linkedin')
                ? <Graphic className="team-social" name="team-linkedin" width={34} height={34} />
                : <span className="team-social team-social-fallback" aria-label="LinkedIn">in</span>}
            </div>
            <p className="team-bio">{member.bio}</p>
          </article>
        ))}
      </div>
      <div className="team-action flex justify-end">
        <button type="button" className="button team-button" aria-controls="team-grid" aria-expanded={showAll}
          onClick={() => { if (matchMedia('(max-width: 767px)').matches) setShowAll(!showAll); else document.getElementById('team-grid')?.scrollIntoView({ block: 'start', behavior: 'smooth' }) }}>
          {showAll ? 'See less' : 'See all team'}
        </button>
      </div>
    </Section>
  )
}

const slideCount = 5
const slidePositions = Array.from({ length: slideCount + 2 }, (_, index) => index - 1)

function Testimonials() {
  const [slide, setSlide] = useState(0)
  const touchStart = useRef<number | null>(null)
  const bubble = assetUrl('bubble')

  function move(direction: number) {
    setSlide(current => Math.min(slideCount - 1, Math.max(0, current + direction)))
  }

  return (
    <Section id="testimonials" title="Testimonials" width={473}
      description="Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services">
      <div className="testimonials-panel" aria-roledescription="carousel" aria-label="Client testimonials"
        onKeyDown={event => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            move(event.key === 'ArrowLeft' ? -1 : 1)
          }
        }}>
        <div className="testimonial-window"
          onTouchStart={event => { touchStart.current = event.touches[0].clientX }}
          onTouchEnd={event => {
            if (touchStart.current === null) return
            const distance = event.changedTouches[0].clientX - touchStart.current
            if (Math.abs(distance) > 45) move(distance > 0 ? -1 : 1)
            touchStart.current = null
          }}>
          <div className="testimonial-track" style={{ '--slide': slide } as CSSProperties}>
            {slidePositions.map(index => (
              <figure key={index} className="testimonial-slide" aria-hidden={index !== slide || undefined}>
                <blockquote className={`testimonial-bubble ${bubble ? 'has-bubble-art' : ''}`} style={bubble ? { backgroundImage: `url("${bubble}")` } : undefined}>
                  <p>{testimonial.quote}</p>
                </blockquote>
                <figcaption>
                  <b>{testimonial.author}</b>
                  <span>{testimonial.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className="testimonial-controls">
          <button className="carousel-arrow" type="button" aria-label="Previous testimonial" disabled={slide === 0} onClick={() => move(-1)}>
            {assetUrl('prev') ? <Graphic name="prev" width={24} height={24} /> : <span aria-hidden="true">⟵</span>}
          </button>
          <div className="testimonial-dots">
            {Array.from({ length: slideCount }, (_, index) => (
              <button type="button" className="testimonial-dot" key={index} aria-label={`Show testimonial ${index + 1}`}
                aria-current={index === slide ? 'true' : undefined} onClick={() => setSlide(index)} />
            ))}
          </div>
          <button className="carousel-arrow" type="button" aria-label="Next testimonial" disabled={slide === slideCount - 1} onClick={() => move(1)}>
            {assetUrl('next') ? <Graphic name="next" width={24} height={24} /> : <span aria-hidden="true">⟶</span>}
          </button>
        </div>
        <p className="sr-only" aria-live="polite">Testimonial {slide + 1} of {slideCount}</p>
      </div>
    </Section>
  )
}

type Inquiry = 'hello' | 'quote'

function Contact({ inquiry, setInquiry }: { inquiry: Inquiry; setInquiry: (value: Inquiry) => void }) {
  const [status, setStatus] = useState('')
  const checkedRadio = assetUrl('radio-checked')

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('The form is ready, but message delivery hasn’t been connected.')
  }

  return (
    <Section id="contact" title="Contact Us" width={323} description="Connect with Us: Let's Discuss Your Digital Marketing Needs">
      <div className="contact-panel">
        <form className="contact-form" onSubmit={onSubmit} onInput={() => setStatus('')}>
          <fieldset className={`contact-kind ${checkedRadio ? 'has-radio-art' : ''}`}
            style={checkedRadio ? { '--radio-art': `url("${checkedRadio}")` } as CSSProperties : undefined}>
            <legend className="sr-only">What can we help you with?</legend>
            <label><input type="radio" name="kind" value="hello" checked={inquiry === 'hello'} onChange={() => setInquiry('hello')} />Say Hi</label>
            <label><input type="radio" name="kind" value="quote" checked={inquiry === 'quote'} onChange={() => setInquiry('quote')} />Get a Quote</label>
          </fieldset>
          <div className="contact-fields flex flex-col gap-[25px]">
            <label>Name<input type="text" name="name" autoComplete="name" placeholder="Name" /></label>
            <label>Email*<input type="email" name="email" autoComplete="email" placeholder="Email" required /></label>
            <label>Message*<textarea name="message" placeholder="Message" required /></label>
          </div>
          <button className="button contact-submit" type="submit">Send Message</button>
          {status && <p className="form-status" role="status">{status}</p>}
        </form>
        <Graphic name="contact" className="contact-art" width={691.57} height={648} />
      </div>
    </Section>
  )
}

function Footer({ requestQuote }: { requestQuote: () => void }) {
  const [status, setStatus] = useState('')

  return (
    <footer className="container footer">
      <div className="footer-panel">
        <div className="footer-top">
          <Brand light />
          <nav aria-label="Footer navigation"><NavLinks requestQuote={requestQuote} /></nav>
        </div>
        <div className="footer-content">
          <div className="footer-address">
            <h2 className="highlight">Contact us:</h2>
            <address>
              <p>Email: <a href="mailto:info@positivus.com">info@positivus.com</a></p>
              <p>Phone: <a href="tel:+15555678901">555-567-8901</a></p>
              <p>Address: 1234 Main St<br />Moonstone City, Stardust State 12345</p>
            </address>
          </div>
          <form className="footer-form" onInput={() => setStatus('')} onSubmit={event => {
            event.preventDefault()
            setStatus('Newsletter delivery hasn’t been connected.')
          }}>
            <label className="sr-only" htmlFor="newsletter-email">Email</label>
            <input id="newsletter-email" type="email" name="email" autoComplete="email" placeholder="Email" required />
            <button className="button button-green" type="submit">Subscribe to news</button>
            {status && <p className="form-status" role="status">{status}</p>}
          </form>
        </div>
        <div className="footer-social" aria-hidden="true">
          <Graphic name="footer-linkedin" width={30} height={30} />
          <Graphic name="footer-facebook" width={30} height={30} />
          <Graphic name="footer-twitter" width={30} height={30} />
        </div>
        <div className="footer-legal">
          <p>© 2023 Positivus. All Rights Reserved.</p>
          <span className="underline" aria-disabled="true">Privacy Policy</span>
        </div>
      </div>
    </footer>
  )
}

export function App() {
  const [inquiry, setInquiry] = useState<Inquiry>('hello')
  const requestQuote = () => setInquiry('quote')

  return (
    <div id="top">
      <main>
        <Landing requestQuote={requestQuote} />
        <Services requestQuote={requestQuote} />
        <Cases />
        <Process />
        <Team />
        <Testimonials />
        <Contact inquiry={inquiry} setInquiry={setInquiry} />
      </main>
      <Footer requestQuote={requestQuote} />
    </div>
  )
}
