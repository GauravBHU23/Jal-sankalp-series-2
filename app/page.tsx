import Image from "next/image";
import Countdown from "./countdown";
import ScrollMotion from "./scroll-motion";
import Schedule from "./schedule";
import { committee, event, speakers } from "./event";

const partners = [
  ["denmark", "Embassy of Denmark, New Delhi", 165, 48],
  ["namami-gange", "Namami Gange", 95, 67],
  ["iit-bhu", "Indian Institute of Technology (BHU), Varanasi", 210, 48],
  ["bhu", "Banaras Hindu University", 65, 67],
  ["slcr", "Smart Laboratory on Clean Rivers", 166, 54],
] as const;

const themes = [
  ["Remote sensing & GIS", "Environmental monitoring, rainfall estimates and decision support for water management."],
  ["River–aquifer exchanges", "Managed aquifer recharge, stream–aquifer interaction and riverbank filtration."],
  ["Water remediation", "Membranes, wastewater treatment, microbial fuel cells and emerging contaminants."],
  ["Water & food security", "Pollution control, sustainable food systems and rural drinking water quality."],
] as const;

const materials = [
  ["programme", "Programme schedule", "Day-by-day session timings and lecture titles"],
  ["brochure", "Event brochure", "Symposium information and invited speakers"],
  ["standee", "Event standee", "Event poster with the full lineup"],
] as const;

function RegistrationLink({ className = "button", children = "Register now" }: { className?: string; children?: string }) {
  return <a className={className} href={event.registration} target="_blank" rel="noreferrer">{children}</a>;
}

export default function Home() {
  return (
    <>
      <ScrollMotion />
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="topbar">
        <div className="container nav">
          <a className="brand" href="#" aria-label="BHU Jal Sankalp home">
            <span className="brand-mark"><Image src="/partners/slcr.webp" alt="" width={42} height={22} priority /></span>
            <span>BHU Jal Sankalp <small>SLCR Knowledge Colloquium</small></span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#about">About</a><a href="#programme">Programme</a>
            <a href="#speakers">Speakers</a><a href="#venue">Venue</a>
          </nav>
          <RegistrationLink className="button button-nav" />
        </div>
        <div className="reading-progress" aria-hidden="true" />
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="event-title">
          <div className="hero-ripples" aria-hidden="true"><span /><span /><span /></div>
          <div className="container hero-inner">
            <div className="hero-copy">
              <p className="eyebrow hero-label"><span aria-hidden="true" /> {event.series}</p>
              <h1 id="event-title"><span>BHU–JAL</span> <em>SANKALP</em></h1>
              <div className="hero-topic">
                <p className="hero-event-type">International Symposium on</p>
                <p className="hero-theme">{event.theme}</p>
              </div>
              <div className="hero-details">
                <div><span className="detail-label">Dates</span><strong>{event.date}</strong><small>Inauguration at 9:00 AM IST</small></div>
                <div><span className="detail-label">Venue</span><a href="#venue">{event.venue}</a></div>
                <div><span className="detail-label">Host</span><strong>{event.campus}</strong></div>
              </div>
              <div className="hero-actions">
                <RegistrationLink />
                <a className="button button-outline" href="#programme">View programme</a>
              </div>
            </div>
            <figure className="hero-figure">
              <div className="hero-photo">
                <Image src="/iit-campus.webp" alt="Department of Electrical Engineering building on the IIT (BHU) campus" fill sizes="(max-width: 740px) 100vw, 48vw" preload />
              </div>
              <figcaption><span className="campus-pin" aria-hidden="true" /> IIT (BHU), Varanasi</figcaption>
            </figure>
          </div>
        </section>
        <div className="container countdown-wrap"><Countdown /></div>
        <div className="container partners" aria-label="Institutional logos">
          {partners.map(([key, name, width, height]) => (
            <Image key={key} src={`/partners/${key}.webp`} alt={name} width={width} height={height} />
          ))}
        </div>

        <section className="section container about" id="about">
          <div className="about-intro" data-reveal>
            <p className="eyebrow">About the symposium</p>
            <h2>Water research for a sustainable future</h2>
            <p>The second SLCR Knowledge Colloquium brings researchers and practitioners to IIT (BHU), Varanasi for two days of lectures, plenary addresses and a panel discussion on water resource management and environmental sustainability.</p>
            <p className="organizer-note"><strong>Organized by</strong> the Department of Civil Engineering and the Smart Laboratory on Clean Rivers (SLCR), IIT (BHU), Varanasi.</p>
          </div>
          <div className="themes">
            {themes.map(([title, description]) => <article key={title} data-reveal><h3>{title}</h3><p>{description}</p></article>)}
          </div>
        </section>

        <section className="section programme" id="programme">
          <div className="container">
            <header className="section-heading" data-reveal>
              <p className="eyebrow">03–04 December 2026</p>
              <h2>Symposium programme</h2>
              <p>Explore the full schedule for both days. All times are in Indian Standard Time (IST).</p>
            </header>
            <Schedule />
          </div>
        </section>

        <section className="section container" id="speakers">
          <header className="section-heading" data-reveal>
            <p className="eyebrow">International symposium</p>
            <h2>Invited speakers</h2>
            <p>Researchers and practitioners from six countries.</p>
          </header>
          <div className="speakers-grid">
            {speakers.map(([key, name, institution, country]) => (
              <article className="speaker-card" key={key} data-reveal>
                <div className={`speaker-photo portrait-${key}`}><Image src={`/people/${key}.webp`} alt="" width={400} height={333} /></div>
                <div className="speaker-info"><p className="country">{country}</p><h3>{name}</h3><p>{institution}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="section committee" id="committee">
          <div className="container">
            <header className="section-heading" data-reveal><h2>Organizing committee</h2></header>
            <div className="committee-grid">
              {committee.map(({ role, members }) => <article className="committee-card" key={role} data-reveal>
                <h3>{role}</h3>
                <ul>{members.map(([key, name, position]) => (
                  <li key={key}><Image src={`/people/${key}.webp`} alt="" width={56} height={56} /><div><strong>{name}</strong><p>{position}</p></div></li>
                ))}</ul>
              </article>)}
            </div>
          </div>
        </section>

        <section className="section container" id="venue">
          <header className="section-heading" data-reveal>
            <p className="eyebrow">03–04 December 2026</p>
            <h2>Venue &amp; directions</h2>
          </header>
          <div className="venue-layout">
            <article className="venue-card" data-reveal>
              <figure className="venue-photo">
                <Image src="/lecture-hall.webp" alt="Entrance of the Dev & Vardhana Goswami Lecture Hall Complex" fill sizes="(max-width: 740px) 100vw, 42vw" />
              </figure>
              <div className="venue-info">
                <h3>{event.venue}</h3>
                <address>IIT (BHU) campus, Varanasi, Uttar Pradesh, India</address>
                <p><strong>Day 1</strong> · Check-in at 8:30 AM, inauguration at 9:00 AM<br /><strong>Day 2</strong> · First session at 10:00 AM<br /><small>All times IST.</small></p>
                <div className="venue-actions" id="registration">
                  <a className="button" href={event.directions} target="_blank" rel="noreferrer">Open in Google Maps</a>
                  <RegistrationLink className="button button-outline">Register for the symposium</RegistrationLink>
                </div>
              </div>
            </article>
            <figure className="venue-map" aria-labelledby="venue-map-caption" data-reveal>
              <figcaption id="venue-map-caption">
                <div><strong>Campus map</strong><span>Lecture Theatre pin · IIT (BHU)</span></div>
                <a href={event.directions} target="_blank" rel="noreferrer">View exact pin</a>
              </figcaption>
              <iframe src={event.mapEmbed} title="Google Maps pin for the Dev & Vardhana Goswami Lecture Hall Complex"
                loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
            </figure>
          </div>
          <div className="materials">
            <h2 data-reveal>Event documents</h2>
            <div className="materials-grid">
              {materials.map(([file, title, description]) => (
                <a className="material-card" key={file} href={`/documents/${file}.pdf`} target="_blank" rel="noreferrer" data-reveal>
                  <span className="pdf-label" aria-hidden="true">PDF</span><span><strong>{title}</strong><small>{description}</small></span>
                </a>
              ))}
            </div>
          </div>
        </section>

      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <strong>BHU Jal Sankalp · Series 2</strong>
            <p>Department of Civil Engineering &amp; SLCR, IIT (BHU), Varanasi</p>
            <p className="photo-credits">
              <a href="https://commons.wikimedia.org/wiki/File:Dept_of_Electrical_Engineering_IIT-BHU.jpg">Campus photo by Kuber Patel, Rosehub</a> (<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>) ·{" "}
              <a href="https://www.iitbhufoundation.org/a-new-era-of-learning-begins-iit-bhu-inaugurates-the-dev-vardhana-goswami-lecture-hall-complex/">Lecture hall photo from IIT (BHU) Foundation</a>. Resized and cropped for display.
            </p>
          </div>
          <a href="#">Back to top</a>
        </div>
      </footer>
    </>
  );
}
