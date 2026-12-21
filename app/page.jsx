"use client";

import { useEffect, useMemo, useState } from "react";

const destinations = [
  {
    name: "South Africa",
    details: "Wildlife · Coast · Culture",
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1100&q=85",
    number: "01",
  },
  {
    name: "Bhutan",
    details: "Himalayas · Heritage · Calm",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1100&q=85",
    number: "02",
  },
  {
    name: "Peru",
    details: "History · Highlands · Adventure",
    image:
      "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1100&q=85",
    number: "03",
  },
  {
    name: "Sri Lanka",
    details: "Islands · Tea · Wildlife",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1100&q=85",
    number: "04",
  },
];

const journeys = [
  {
    title: "Dubai & Abu Dhabi",
    location: "DUBAI · ABU DHABI",
    duration: "7 days",
    price: "₹145,000",
    destination: "Dubai",
    style: "Culture",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=85",
    alt: "Dubai skyline at sunset",
  },
  {
    title: "Luxury Turkey",
    location: "ISTANBUL · CAPPADOCIA · ANTALYA",
    duration: "9 days",
    price: "₹149,000",
    destination: "Turkey",
    style: "Adventure",
    image:
      "https://images.unsplash.com/photo-1570939274717-7eda259b50ed?auto=format&fit=crop&w=1200&q=85",
    alt: "Hot air balloons above Cappadocia",
  },
  {
    title: "Thailand in Wonder",
    location: "BANGKOK · CHIANG MAI · PHUKET",
    duration: "10 days",
    price: "₹175,000",
    destination: "Thailand",
    style: "Relaxation",
    image:
      "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200&q=85",
    alt: "Golden temple in Thailand",
  },
  {
    title: "Exotic Sri Lanka",
    location: "KANDY · ELLA · GALLE",
    duration: "8 days",
    price: "₹125,000",
    destination: "Sri Lanka",
    style: "Adventure",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
    alt: "Lush green hills in Sri Lanka",
  },
];

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}

function Brand({ inverse = false }) {
  return (
    <a className={`brand${inverse ? " brand-inverse" : ""}`} href="#top" aria-label="Praxis Holidays home">
      <span className="brand-mark">P</span>
      <span className="brand-name">
        <strong>PRAXIS</strong>
        <small>HOLIDAYS</small>
      </span>
    </a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [destination, setDestination] = useState("");
  const [travelStyle, setTravelStyle] = useState("");
  const [duration, setDuration] = useState("");
  const [activeFilter, setActiveFilter] = useState("");
  const [journeyOffset, setJourneyOffset] = useState(0);

  useEffect(() => {
    const items = document.querySelectorAll(".reveal-on-scroll");
    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const filteredJourneys = useMemo(() => {
    let result = journeys;
    if (activeFilter) {
      result = result.filter(
        (journey) =>
          journey.destination.toLowerCase() === activeFilter.toLowerCase(),
      );
    }
    if (travelStyle) {
      result = result.filter((journey) => journey.style === travelStyle);
    }
    if (duration) {
      result = result.filter((journey) => {
        const days = Number.parseInt(journey.duration, 10);
        return duration === "short" ? days <= 7 : days >= 8;
      });
    }
    return result;
  }, [activeFilter, duration, travelStyle]);

  const visibleJourneys = useMemo(() => {
    if (filteredJourneys.length < 2) return filteredJourneys;
    const offset = journeyOffset % filteredJourneys.length;
    return [...filteredJourneys.slice(offset), ...filteredJourneys.slice(0, offset)];
  }, [filteredJourneys, journeyOffset]);

  function searchJourneys(event) {
    event.preventDefault();
    setActiveFilter(destination);
    document.getElementById("tours")?.scrollIntoView({ behavior: "smooth" });
  }

  function moveJourneys(direction) {
    setJourneyOffset((current) =>
      (current + direction + Math.max(filteredJourneys.length, 1)) %
      Math.max(filteredJourneys.length, 1),
    );
  }

  return (
    <>
      <header className="site-header">
        <div className="nav-shell">
          <Brand inverse />
          <button
            className={`menu-toggle${menuOpen ? " is-open" : ""}`}
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
          <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
            {[
              ["About Us", "#about"],
              ["Destinations", "#destinations"],
              ["Tours", "#tours"],
              ["Experiences", "#experiences"],
            ].map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-backdrop" />
          <div className="hero-inner page-width">
            <div className="hero-copy reveal-on-scroll">
              <p className="eyebrow eyebrow-light"><span /> BESPOKE JOURNEYS WORLDWIDE</p>
              <h1>
                Travel beyond
                <br />
                <em>the ordinary.</em>
              </h1>
              <p className="hero-description">
                Thoughtfully curated journeys, designed around the way you want to feel.
              </p>
            </div>

            <div className="hero-art reveal-on-scroll" aria-label="An animated 3D globe surrounded by a travel route">
              <div className="orbital orbital-one" />
              <div className="orbital orbital-two" />
              <div className="globe-shadow" />
              <div className="travel-globe">
                <div className="globe-shine" />
              </div>
              <div className="orbit-pin pin-one"><span>✦</span></div>
              <div className="orbit-pin pin-two"><span>✦</span></div>
              <div className="float-note note-top"><span className="note-icon">↗</span><span>YOUR NEXT<br /><strong>GREAT ESCAPE</strong></span></div>
              <div className="float-note note-bottom"><span className="avatar-stack">✺</span><span>Made for you,<br /><strong>down to the detail.</strong></span></div>
              <span className="art-coordinate">20° 35&apos; N&nbsp; 72° 56&apos; E</span>
            </div>
            <div className="hero-index reveal-on-scroll"><strong>01</strong><span /> 03 <small>SCROLL TO EXPLORE</small></div>
          </div>
          <form className="journey-search page-width" onSubmit={searchJourneys}>
            <label className="search-field">
              <span><small>DESTINATION</small>
                <select value={destination} onChange={(event) => setDestination(event.target.value)} aria-label="Choose a destination">
                  <option value="">Where to?</option>
                  <option>Dubai</option>
                  <option>Turkey</option>
                  <option>Thailand</option>
                  <option>Sri Lanka</option>
                </select>
              </span>
            </label>
            <label className="search-field">
              <span><small>TRAVEL STYLE</small>
                <select value={travelStyle} onChange={(event) => setTravelStyle(event.target.value)} aria-label="Choose a travel style">
                  <option value="">Any style</option>
                  <option>Adventure</option>
                  <option>Culture</option>
                  <option>Relaxation</option>
                </select>
              </span>
            </label>
            <label className="search-field">
              <span><small>TRIP LENGTH</small>
                <select value={duration} onChange={(event) => setDuration(event.target.value)} aria-label="Choose a trip length">
                  <option value="">Any duration</option>
                  <option value="short">Up to 7 days</option>
                  <option value="long">8 days or more</option>
                </select>
              </span>
            </label>
            <button className="search-submit" type="submit">Search journeys</button>
          </form>
        </section>

        <section className="intro-section section-pad" id="about">
          <div className="intro-heading reveal-on-scroll">
            <p className="eyebrow"><span /> WHY TRAVEL WITH US</p>
            <h2>Because every journey should feel <em>personal.</em></h2>
          </div>
          <div className="intro-side reveal-on-scroll">
            <p>We bring local insight and thoughtful design together to create seamless, unforgettable journeys. Your holiday should feel like yours, from the very first hello.</p>
            <a className="text-link" href="#experiences">Discover our approach <Arrow /></a>
          </div>
          <div className="value-grid" id="experiences">
            {[
              ["01", "✳", "Made around you", "Every detail is shaped around your interests, pace and sense of wonder."],
              ["02", "↗", "Thoughtfully connected", "Trusted local partners open doors to the places and people worth knowing."],
              ["03", "⌖", "Here when it matters", "First-hand destination knowledge and real support, wherever you are."],
            ].map(([number, icon, title, copy]) => (
              <article className="value-card reveal-on-scroll" key={number}>
                <div className="value-top"><span>{number}</span><b>{icon}</b></div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="destinations-section section-pad" id="destinations">
          <div className="section-heading reveal-on-scroll">
            <div>
              <p className="eyebrow"><span /> PLACES WITH A POINT OF VIEW</p>
              <h2>Somewhere <em>extraordinary.</em></h2>
            </div>
            <p className="heading-note">A little off the expected path.<br />A lot closer to what moves you.</p>
          </div>
          <div className="destination-grid">
            {destinations.map((place) => (
              <a className="destination-card reveal-on-scroll" href="#tours" key={place.name}>
                <img src={place.image} alt={place.name} loading="lazy" />
                <span className="destination-number">{place.number}</span>
                <span className="destination-arrow"><Arrow diagonal /></span>
                <div className="destination-copy">
                  <h3>{place.name}</h3>
                  <p>{place.details}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="tours-section section-pad" id="tours">
          <div className="section-heading tours-heading reveal-on-scroll">
            <div>
              <p className="eyebrow"><span /> A FEW GOOD PLACES TO BEGIN</p>
              <h2>Journeys to <em>remember.</em></h2>
            </div>
            <div className="carousel-actions">
              <button type="button" aria-label="Previous journeys" onClick={() => moveJourneys(-1)}>←</button>
              <button type="button" aria-label="Next journeys" onClick={() => moveJourneys(1)}>→</button>
            </div>
          </div>
          {activeFilter && (
            <div className="filter-status">
              <span>Showing journeys for <strong>{activeFilter}</strong></span>
              <button type="button" onClick={() => { setActiveFilter(""); setDestination(""); }}>Clear filter <span aria-hidden="true">×</span></button>
            </div>
          )}
          {visibleJourneys.length ? (
            <div className="journey-grid">
              {visibleJourneys.map((journey) => (
                <article className="journey-card reveal-on-scroll" key={journey.title}>
                  <div className="journey-image">
                    <img src={journey.image} alt={journey.alt} loading="lazy" />
                    <span className="duration-pill">{journey.duration}</span>
                  </div>
                  <div className="journey-content">
                    <p className="journey-location">{journey.location}</p>
                    <h3>{journey.title}</h3>
                    <div className="journey-bottom"><span>From <strong>{journey.price}</strong></span><a href="/contact" aria-label={`Enquire about ${journey.title}`}><Arrow diagonal /></a></div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state"><p>No journeys match those filters just yet.</p><button type="button" onClick={() => { setActiveFilter(""); setDestination(""); setTravelStyle(""); setDuration(""); }}>See all journeys <Arrow /></button></div>
          )}
          <a className="text-link all-journeys" href="/contact">Your journey, your way <Arrow diagonal /></a>
        </section>

        <section className="experience-section section-pad">
          <div className="section-heading reveal-on-scroll">
            <div>
              <p className="eyebrow"><span /> FIND YOUR KIND OF EXTRAORDINARY</p>
              <h2>Travel for the <em>feeling.</em></h2>
            </div>
            <p className="heading-note">The moments you remember are rarely on the itinerary.<br />We make room for them.</p>
          </div>
          <div className="experience-grid">
            {[
              {
                number: "01",
                title: "Wild, wide open",
                copy: "Slow mornings, big skies, and the thrill of seeing the wild up close.",
                image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=85",
                alt: "Golden light over an African savannah",
              },
              {
                number: "02",
                title: "A sense of place",
                copy: "Local tables, ancient paths, and the stories that stay with you.",
                image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=85",
                alt: "A Himalayan village tucked among the mountains",
              },
              {
                number: "03",
                title: "Room to unwind",
                copy: "A softer pace, beautiful stays, and nowhere else you need to be.",
                image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85",
                alt: "Sunlight glimmering across a calm blue sea",
              },
            ].map((experience) => (
              <article className="experience-card reveal-on-scroll" key={experience.number}>
                <div className="experience-card-image">
                  <img src={experience.image} alt={experience.alt} loading="lazy" />
                  <span>{experience.number}</span>
                </div>
                <div className="experience-card-copy">
                  <h3>{experience.title}</h3>
                  <p>{experience.copy}</p>
                  <a href="/contact" aria-label={`Plan a journey inspired by ${experience.title.toLowerCase()}`}>Make it yours <Arrow diagonal /></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="effortless-section section-pad">
          <div className="effortless-image reveal-on-scroll">
            <img src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=85" alt="A quiet lakeside mountain landscape at sunrise" loading="lazy" />
            <div className="experience-badge"><strong>20<span>+</span></strong><small>YEARS OF<br />EXPERTISE</small></div>
            <div className="image-caption">A little less planning. A lot more being there.</div>
          </div>
          <div className="effortless-copy reveal-on-scroll">
            <p className="eyebrow"><span /> MORE THAN A HOLIDAY</p>
            <h2>Travel, made <em>effortless.</em></h2>
            <p className="effortless-description">From the first conversation to the moment you return home, every detail is handled with care. All you need to do is be present.</p>
            <ul>
              <li><span>01</span> A travel designer who gets you</li>
              <li><span>02</span> Thoughtful support, all the way</li>
              <li><span>03</span> Stays worth writing home about</li>
            </ul>
            <a className="button button-dark" href="/contact">Plan your journey <Arrow diagonal /></a>
          </div>
        </section>

        <section className="planning-section section-pad">
          <div className="planning-heading reveal-on-scroll">
            <p className="eyebrow eyebrow-light"><span /> GOOD JOURNEYS START WITH A CONVERSATION</p>
            <h2>From first hello<br />to <em>take-off.</em></h2>
            <p>Considered, personal, and easy from the very beginning.</p>
            <a className="button button-lime" href="/contact">Let&apos;s get started <Arrow diagonal /></a>
          </div>
          <div className="planning-steps">
            {[
              ["01", "Tell us what moves you", "The places, little rituals, and big feelings you want from your time away."],
              ["02", "We shape the details", "Your travel designer brings the right stays, guides, and experiences together."],
              ["03", "Go be somewhere else", "We take care of the details, so you can be right where you are."],
            ].map(([number, title, copy]) => (
              <article className="planning-step reveal-on-scroll" key={number}>
                <span>{number}</span>
                <div><h3>{title}</h3><p>{copy}</p></div>
                <Arrow diagonal />
              </article>
            ))}
          </div>
        </section>

        <section className="faq-section section-pad">
          <div className="faq-intro reveal-on-scroll">
            <p className="eyebrow"><span /> A FEW THINGS YOU MAY BE WONDERING</p>
            <h2>Good to <em>know.</em></h2>
            <p>Have another question? We&apos;re always happy to talk it through.</p>
            <a className="text-link" href="/contact">Ask us anything <Arrow diagonal /></a>
          </div>
          <div className="faq-list">
            <details className="faq-item">
              <summary>Can you tailor a trip around my interests?</summary>
              <p>Absolutely. We start with what you love, how you like to travel, and the kind of moments you want to bring home. Your itinerary is built around you.</p>
            </details>
            <details className="faq-item">
              <summary>Can you help if I don&apos;t know where to go yet?</summary>
              <p>That&apos;s a lovely place to start. Tell us what you want the trip to feel like, and we&apos;ll suggest places that fit.</p>
            </details>
            <details className="faq-item">
              <summary>Will someone be there to help while I&apos;m away?</summary>
              <p>Yes. We stay in touch throughout your journey and can help with the details as they come up.</p>
            </details>
          </div>
        </section>

        <section className="quote-section reveal-on-scroll">
          <p className="eyebrow eyebrow-light"><span /> THE BEST SOUVENIR IS A STORY</p>
          <blockquote>“The kind of trip that makes you forget to check your phone.”</blockquote>
          <p className="quote-byline"><span></span> JUST BACK FROM SRI LANKA</p>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-cta">
          <div className="reveal-on-scroll">
            <p className="eyebrow eyebrow-light"><span /> YOUR NEXT CHAPTER STARTS HERE</p>
            <h2>Let&apos;s make it <em>unforgettable.</em></h2>
          </div>
          <a href="/contact">Tell us what you&apos;re dreaming of <Arrow diagonal /></a>
        </div>
        <div className="footer-bottom">
          <Brand inverse />
          <p>© 2026 Praxis Holidays. Made for going places.</p>
          <div><a href="#top">Instagram</a><a href="#top">Facebook</a></div>
        </div>
      </footer>

    </>
  );
}
