"use client";

const topDestinations = ["Singapore", "India", "Tanzania", "Sri Lanka", "South Africa", "Bhutan"];

const usefulLinks = [
  ["Destinations", "/#destinations"],
  ["Tours", "/#tours"],
  ["Experiences", "/#experiences"],
  ["About Us", "/#about"],
  ["Contact Us", "/contact"],
  ["FAQs", "/contact"],
];

export default function SiteFooter({ compact = false }) {
  return (
    <footer className={`site-footer${compact ? " contact-footer" : ""}`}>
      {!compact && (
        <div className="footer-cta reveal-on-scroll">
          <div>
            <p className="eyebrow eyebrow-light"><span /> YOUR NEXT CHAPTER STARTS HERE</p>
            <h2>Let&apos;s make it <em>unforgettable.</em></h2>
          </div>
          <a href="/contact">Tell us what you&apos;re dreaming of <span aria-hidden="true">↗</span></a>
        </div>
      )}

      <div className="footer-grid">
        <div className="footer-brand-column reveal-on-scroll">
          <a className="brand brand-inverse" href="/" aria-label="Praxis Holidays home">
            <img className="brand-logo" src="/praxis-logo.webp" alt="Praxis Holidays" />
          </a>
          <p className="footer-description">
            Thoughtfully curated luxury journeys, designed around the way you want to feel.
          </p>
          <div className="footer-accreditation" aria-label="Accreditation">
            <span>IATO</span>
            <small>Trusted travel partner</small>
          </div>
        </div>

        <div className="footer-column reveal-on-scroll">
          <h3>Top Destinations</h3>
          <ul>
            {topDestinations.map((destination) => (
              <li key={destination}><a href="/#destinations">{destination}</a></li>
            ))}
          </ul>
          <a className="footer-view-all" href="/#destinations">View all <span aria-hidden="true">↗</span></a>
        </div>

        <div className="footer-column reveal-on-scroll">
          <h3>Useful Links</h3>
          <ul>
            {usefulLinks.map(([label, href]) => (
              <li key={label}><a href={href}>{label}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer-column footer-reach reveal-on-scroll">
          <h3>Reach Us</h3>
          <a href="tel:+919499961806" className="footer-contact"><span>Phone</span>+91 94999 61806</a>
          <a href="mailto:hello@praxisholidays.com" className="footer-contact"><span>Email</span>hello@praxisholidays.com</a>
          <address>
            <span>Chennai</span>
            Anna Nagar, Chennai 600 040
          </address>
          <div className="footer-social" aria-label="Social media">
            <a href="https://www.facebook.com/praxisholidays/" target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
            <a href="https://in.linkedin.com/company/praxis-holidays" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
            <a href="https://www.instagram.com/praxisholidays/" target="_blank" rel="noreferrer" aria-label="Instagram">ig</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Praxis Holidays LLP. All rights reserved.</p>
        <nav aria-label="Legal links">
          <a href="/contact">Privacy Policy</a>
          <a href="/contact">Terms &amp; Conditions</a>
          <a href="/contact">Refund Policy</a>
        </nav>
        <a className="back-to-top" href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}
