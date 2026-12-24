import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { business as b } from './business'

export type Mode = 'preview' | 'live'
interface Props { mode: Mode }

const cityLine = `${b.address.city}, ${b.address.region} ${b.address.postalCode}`

function CallButton({ children, className = '' }: { children?: ReactNode; className?: string }) {
  return (
    <a className={`button ${className}`} href={b.phone.href}>
      <Phone size={19} aria-hidden /> {children ?? `Call ${b.phone.display}`}
    </a>
  )
}

function GoogleLink({ children }: { children: ReactNode }) {
  return (
    <a className="text-link" href={b.googleProfile} target="_blank" rel="noopener">
      {children} <ArrowUpRight size={17} aria-hidden />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

/** Marks a gap in the preview build. Never rendered in the live build. */
function Pending({ mode, children }: Props & { children: ReactNode }) {
  return mode === 'preview' ? <p className="pending">{children}</p> : null
}

function PreviewBar({ mode }: Props) {
  if (mode === 'live') return null
  return (
    <p className="preview-bar">
      Design preview, not an official website. Dashed notes mark details the owner still needs to confirm.
    </p>
  )
}

function Header({ home = '' }: { home?: string }) {
  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="brand" href={home || '#top'}>
          <strong>K&amp;K</strong> <span>Handyman Services</span>
        </a>
        <nav aria-label="Main">
          <a href={`${home}#services`}>Services</a>
          <a href={`${home}#before-you-call`}>Before you call</a>
          <a href={`${home}#reviews`}>Reviews</a>
          <a href={`${home}#contact`}>Contact</a>
        </nav>
        <a className="header-call" href={b.phone.href}>
          <Phone size={18} aria-hidden />
          <span className="sr-only">Call </span>
          {b.phone.display}
        </a>
      </div>
    </header>
  )
}

function Hero({ hasForm }: { hasForm: boolean }) {
  return (
    <section className="hero">
      <div className="hero-copy">
        <h1>Your Knoxville handyman for jobs around the house</h1>
        <p className="lead">
          Something broken, unfinished or overdue? Call K&amp;K Handyman Services, tell us what needs doing, and ask
          for an estimate.
        </p>
        <div className="actions">
          <CallButton />
          {hasForm && <a className="button secondary" href="#estimate">Request an estimate</a>}
        </div>
      </div>
      <figure className="hero-photo">
        <img
          src="/images/porch-1000.jpg"
          srcSet="/images/porch-640.jpg 640w, /images/porch-1000.jpg 1000w, /images/porch-1500.jpg 1500w"
          sizes="(max-width: 820px) 100vw, 50vw"
          width="1000"
          height="1140"
          alt="Front steps leading up to a white-railed porch and a wooden front door"
          fetchPriority="high"
        />
        <figcaption>Stock photo</figcaption>
      </figure>
    </section>
  )
}

function Services({ mode }: Props) {
  const services = b.services.filter((s) => s.confirmed || mode === 'preview')
  return (
    <section id="services" className="section">
      <div className="wrap split">
        <div>
          <h2>{services.length > 0 ? 'What we can help with' : 'Tell us about the job'}</h2>
          <p>
            Not sure whether your job is a fit? Call, describe it, and ask.
          </p>
          <CallButton className="secondary" />
        </div>
        <div>
          {services.length > 0 && (
            <ul className="services">
              {services.map((s) => (
                <li key={s.name}>
                  <h3>{s.name}</h3>
                  <p>{s.detail}</p>
                  {!s.confirmed && <Pending mode={mode}>Owner to confirm</Pending>}
                </li>
              ))}
            </ul>
          )}
          {services.length === 0 && (
            <p className="lead">
              K&amp;K is a Knoxville-based handyman service. The quickest way to find out about your project is
              to call {b.phone.display}.
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

const checklist = [
  ['What and where', 'The job, and which room or side of the house it’s in.'],
  ['Rough sizes', 'A quick tape measure is plenty: the gap, the wall, the height.'],
  ['A photo or two', 'One close up, one from further back.'],
  ['Parts you already have', 'Paint, hardware, or the box it came in.'],
  ['Your timing', 'Any deadline, and when someone will be home.'],
]

function BeforeYouCall() {
  return (
    <section id="before-you-call" className="section navy">
      <div className="wrap split photo-split">
        <figure>
          <img
            src="/images/hinge-900.jpg"
            srcSet="/images/hinge-500.jpg 500w, /images/hinge-900.jpg 900w"
            sizes="(max-width: 820px) 100vw, 40vw"
            width="900"
            height="1035"
            loading="lazy"
            decoding="async"
            alt="Hands using a cordless driver to fasten a metal hinge to a white frame, with a hammer on the bench"
          />
          <figcaption>Stock photo</figcaption>
        </figure>
        <div>
          <h2>Handy to have ready before you call</h2>
          <p>You don’t need all of it. Each one just makes your job easier to picture over the phone.</p>
          <dl className="checklist">
            {checklist.map(([term, detail]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

function WhyUs({ mode }: Props) {
  return (
    <section id="reviews" className="section">
      <div className="wrap">
        <h2>Local, and easy to look up</h2>
        <div className="facts">
          {b.rating && (
            <div>
              <p className="figure">{b.rating.value} on Google</p>
              <p>
                Our Google rating as of {b.rating.checked}. Read what customers wrote, in their own words, on our
                profile.
              </p>
              <GoogleLink>Read our Google reviews</GoogleLink>
            </div>
          )}
          <div>
            <p className="figure">Based in Knoxville</p>
            <p>
              We’re in the {b.address.postalCode} area of Knoxville. If your home is outside the city, call and ask
              whether we can come to you.
            </p>
            {!b.rating && <GoogleLink>Find us on Google</GoogleLink>}
            <Pending mode={mode}>Owner to confirm how far they travel</Pending>
          </div>
        </div>
      </div>
    </section>
  )
}

function EstimateForm({ mode }: Props) {
  return (
    <form
      id="estimate"
      className="form"
      method="post"
      action={b.formEndpoint ?? undefined}
      data-endpoint={b.formEndpoint ?? ''}
      data-phone={b.phone.display}
      noValidate
    >
      <h3>Request an estimate</h3>
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" autoComplete="name" required maxLength={100} aria-describedby="name-error" />
        <p className="error" id="name-error" hidden />
      </div>
      <div className="field">
        <label htmlFor="phone">Phone number</label>
        <input
          id="phone" name="phone" type="tel" autoComplete="tel" required maxLength={30} aria-describedby="phone-error"
        />
        <p className="error" id="phone-error" hidden />
      </div>
      <div className="field">
        <label htmlFor="job">What needs doing?</label>
        <textarea id="job" name="job" rows={4} required maxLength={2000} aria-describedby="job-error" />
        <p className="error" id="job-error" hidden />
      </div>
      <div className="field">
        <label htmlFor="time">Best time to call you <span>(optional)</span></label>
        <input id="time" name="best_time" maxLength={100} />
      </div>
      <div className="trap" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="button" type="submit">Send request</button>
      <p className="form-status" role="status" tabIndex={-1} />
      <p className="small">
        We’ll use these details to reply about your job. <a href="/privacy.html">Privacy</a>
      </p>
      {!b.formEndpoint && <Pending mode={mode}>Not connected yet. This form can’t send messages.</Pending>}
    </form>
  )
}

function Contact({ mode, hasForm }: Props & { hasForm: boolean }) {
  return (
    <section id="contact" className="section contact">
      <div className={`wrap split ${hasForm ? '' : 'single'}`}>
        <div>
          <h2>Call about your project</h2>
          <a className="big-phone" href={b.phone.href}>{b.phone.display}</a>
          <ul className="details">
            <li>
              <Clock size={21} aria-hidden />
              <div>
                {b.hours.map((h) => <p key={h.days}><strong>{h.days}</strong> {h.label}</p>)}
                {b.hours.length === 0 && <GoogleLink>See today’s hours on Google</GoogleLink>}
                {b.hours.length === 0 && (
                  <Pending mode={mode}>Google shows 8 AM–8 PM on Wednesday. Owner to confirm the other days.</Pending>
                )}
              </div>
            </li>
            <li>
              <MapPin size={21} aria-hidden />
              <div>
                {b.showAddress && <address>{b.address.street}<br />{cityLine}</address>}
                {!b.showAddress && <p>{cityLine}</p>}
                <GoogleLink>View on Google Maps</GoogleLink>
              </div>
            </li>
          </ul>
        </div>
        {hasForm && <EstimateForm mode={mode} />}
      </div>
    </section>
  )
}

function Footer({ home = '' }: { home?: string }) {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <div>
          <p className="footer-name">{b.name}</p>
          <p>{b.showAddress && <>{b.address.street}, </>}{cityLine}</p>
          <p><a href={b.phone.href}>{b.phone.display}</a></p>
        </div>
        <nav aria-label="Footer">
          <a href={`${home}#services`}>Services</a>
          <a href={`${home}#reviews`}>Reviews</a>
          <a href={`${home}#contact`}>Contact</a>
          <a href="/privacy.html">Privacy</a>
          <a href={b.googleProfile} target="_blank" rel="noopener">
            Google profile<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </nav>
      </div>
    </footer>
  )
}

function CallBar({ estimateHref }: { estimateHref: string | null }) {
  return (
    <div className="call-bar">
      <CallButton>Call now</CallButton>
      {estimateHref && <a className="button secondary" href={estimateHref}>Estimate</a>}
    </div>
  )
}

export function HomePage({ mode }: Props) {
  const hasForm = mode === 'preview' || Boolean(b.formEndpoint)
  return (
    <div id="top">
      <a className="skip" href="#main">Skip to content</a>
      <PreviewBar mode={mode} />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero hasForm={hasForm} />
        <Services mode={mode} />
        <BeforeYouCall />
        <WhyUs mode={mode} />
        <Contact mode={mode} hasForm={hasForm} />
      </main>
      <Footer />
      <CallBar estimateHref={hasForm ? '#estimate' : null} />
    </div>
  )
}

export function PrivacyPage({ mode }: Props) {
  return (
    <div id="top">
      <a className="skip" href="#main">Skip to content</a>
      <PreviewBar mode={mode} />
      <Header home="/" />
      <main id="main" tabIndex={-1} className="section">
        <div className="wrap prose">
          <h1>Privacy</h1>
          <p>This website does not use cookies, advertising trackers or analytics.</p>
          {(b.formEndpoint || mode === 'preview') && (
            <>
              <h2>The estimate form</h2>
              <p>
                The form asks for your name, phone number, a description of the job and, if you like, a good time to
                call. We use those details to reply to you about the job. A form-delivery service passes the message
                to us.
              </p>
              <Pending mode={mode}>Name the form service here, and how long messages are kept, once both are chosen.</Pending>
            </>
          )}
          <h2>Hosting and links</h2>
          <p>
            The company that hosts this site may keep standard server logs, such as IP addresses. Links to Google open
            Google’s own site, which has its own privacy policy.
          </p>
          <h2>Questions</h2>
          <p>Call <a href={b.phone.href}>{b.phone.display}</a>.</p>
        </div>
      </main>
      <Footer home="/" />
      <CallBar estimateHref={null} />
    </div>
  )
}
