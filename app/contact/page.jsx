import ContactForm from "./contact-form";

export const metadata = {
  title: "Plan your journey — Praxis Holidays",
  description:
    "Tell Praxis Holidays where you dream of going. Start planning a thoughtful, tailor-made holiday with a personal travel designer.",
};

export default function ContactPage() {
  return (
    <div className="contact-page">
      <header className="contact-header">
        <div className="nav-shell">
          <a className="brand brand-inverse" href="/" aria-label="Praxis Holidays home">
            <span className="brand-mark">P</span>
            <span className="brand-name"><strong>PRAXIS</strong><small>HOLIDAYS</small></span>
          </a>
          <nav className="main-nav" aria-label="Main navigation">
            <a href="/#about">About Us</a>
            <a href="/#destinations">Destinations</a>
            <a href="/#tours">Tours</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="contact-hero">
          <div className="page-width contact-hero-inner">
            <p className="eyebrow eyebrow-light"><span /> YOUR NEXT JOURNEY STARTS HERE</p>
            <h1>Tell us what you&apos;re <em>dreaming of.</em></h1>
            <p>Big plans, half-formed ideas, or just a feeling you want to follow. We&apos;re listening.</p>
          </div>
        </section>

        <section className="contact-content page-width">
          <aside className="contact-aside">
            <p className="eyebrow"><span /> LET&apos;S MAKE A PLAN</p>
            <h2>A good trip begins with a <em>hello.</em></h2>
            <p>Share a few details and one of our travel designers will be in touch to start shaping something just for you.</p>
            <div className="contact-detail">
              <span>WRITE TO US</span>
              <a href="mailto:hello@praxisholidays.com">hello@praxisholidays.com <span aria-hidden="true">↗</span></a>
            </div>
            <div className="contact-detail">
              <span>WHAT HAPPENS NEXT</span>
              <p>We&apos;ll get back to you personally and take it from there — no pressure, just a good conversation.</p>
            </div>
            <div className="contact-note">
              <span aria-hidden="true">✳</span>
              <p>Every great itinerary starts with listening. Tell us the details that matter to you.</p>
            </div>
          </aside>
          <div className="contact-form-wrap">
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="site-footer contact-footer">
        <div className="footer-bottom">
          <a className="brand brand-inverse" href="/" aria-label="Praxis Holidays home">
            <span className="brand-mark">P</span>
            <span className="brand-name"><strong>PRAXIS</strong><small>HOLIDAYS</small></span>
          </a>
          <p>© 2026 Praxis Holidays. Made for going places.</p>
          <a href="/">Back to the journeys <span aria-hidden="true">↗</span></a>
        </div>
      </footer>
    </div>
  );
}
