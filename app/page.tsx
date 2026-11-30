import Image from "next/image";
import Countdown from "./countdown";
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
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="event-title">
          <div className="hero-photo" aria-hidden="true" />
          <div className="container hero-inner">
            <p className="eyebrow hero-label"><span aria-hidden="true" /> {event.series}</p>
            <h1 id="event-title">BHU–JAL <em>SANKALP</em></h1>
            <p className="hero-event-type">International Symposium on</p>
            <p className="hero-theme">Water Resource Management and<br className="desktop-break" /> Environmental Sustainability</p>
            <div className="hero-details">
              <div><span className="detail-label">When</span><strong>{event.date}</strong><small>Day 1 inauguration at 9:00 AM IST</small></div>
              <div><span className="detail-label">Where</span><strong>{event.campus}</strong><small>{event.venue}</small></div>
            </div>
            <div className="hero-actions">
              <RegistrationLink />
              <a className="button button-outline" href="#programme">View programme</a>
            </div>
          </div>
        </section>
        <div className="container countdown-wrap"><Countdown /></div>
        <div className="container partners" aria-label="Institutional logos">
          {partners.map(([key, name, width, height]) => (
            <Image key={key} src={`/partners/${key}.webp`} alt={name} width={width} height={height} />
          ))}
        </div>

        <section className="section container about" id="about">
          <div className="about-intro">
            <p className="eyebrow">About the symposium</p>
            <h2>Water research for a sustainable future</h2>
            <p>The second SLCR Knowledge Colloquium brings researchers and practitioners to IIT (BHU), Varanasi for two days of lectures, plenary addresses and a panel discussion on water resource management and environmental sustainability.</p>
            <p className="organizer-note"><strong>Organized by</strong> the Department of Civil Engineering and the Smart Laboratory on Clean Rivers (SLCR), IIT (BHU), Varanasi.</p>
          </div>
          <div className="themes">
            {themes.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}
          </div>
        </section>

        <section className="section programme" id="programme">
          <div className="container">
            <header className="section-heading">
              <p className="eyebrow">03–04 December 2026</p>
              <h2>Symposium programme</h2>
              <p>Explore the full schedule for both days. All times are in Indian Standard Time (IST).</p>
            </header>
            <Schedule />
          </div>
        </section>

        <section className="section container" id="speakers">
          <header className="section-heading">
            <p className="eyebrow">International symposium</p>
            <h2>Invited speakers</h2>
            <p>Researchers and practitioners from six countries.</p>
          </header>
          <div className="speakers-grid">
            {speakers.map(([key, name, institution, country]) => (
              <article className="speaker-card" key={key}>
                <div className={`speaker-photo portrait-${key}`}><Image src={`/people/${key}.webp`} alt="" width={400} height={333} /></div>
                <div className="speaker-info"><p className="country">{country}</p><h3>{name}</h3><p>{institution}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="section committee" id="committee">
          <div className="container">
            <header className="section-heading"><h2>Organizing committee</h2></header>
            <div className="committee-grid">
              {committee.map(({ role, members }) => <article className="committee-card" key={role}>
                <h3>{role}</h3>
                <ul>{members.map(([key, name, position]) => (
                  <li key={key}><Image src={`/people/${key}.webp`} alt="" width={56} height={56} /><div><strong>{name}</strong><p>{position}</p></div></li>
                ))}</ul>
              </article>)}
            </div>
          </div>
        </section>

        <section className="section container" id="venue">
          <div className="venue-card">
            <div className="venue-image" role="img" aria-label="Central Office on the Banaras Hindu University campus" />
            <div className="venue-info">
              <p className="eyebrow">Venue & attendance</p>
              <h2>{event.venue}</h2>
              <p>{event.campus} · Uttar Pradesh, India</p>
              <p><strong>Day 1:</strong> On-site check-in at 8:30 AM, inauguration at 9:00 AM.<br /><strong>Day 2:</strong> First session starts at 10:00 AM. All times IST.</p>
              <a className="button button-outline" href={event.directions} target="_blank" rel="noreferrer">Get directions</a>
            </div>
          </div>
          <div className="materials">
            <h2>Event documents</h2>
            <div className="materials-grid">
              {materials.map(([file, title, description]) => (
                <a className="material-card" key={file} href={`/documents/${file}.pdf`} target="_blank" rel="noreferrer">
                  <span className="pdf-label" aria-hidden="true">PDF</span><span><strong>{title}</strong><small>{description}</small></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="registration" id="registration">
          <div className="container registration-inner">
            <div><p className="eyebrow">03–04 December 2026 · Varanasi</p><h2>Register for BHU Jal Sankalp</h2></div>
            <RegistrationLink>Open registration form</RegistrationLink>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <strong>BHU Jal Sankalp · Series 2</strong>
            <p>Department of Civil Engineering &amp; SLCR, IIT (BHU), Varanasi</p>
            <p className="photo-credits">
              <a href="https://commons.wikimedia.org/wiki/File:Varanasi_ghats_at_the_sunrise.JPG">Ganga photo by Ilya Mauter</a> (<a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>) ·{" "}
              <a href="https://commons.wikimedia.org/wiki/File:Banaras_Hindu_University_Central_Office_(Registry)_with_BHU_Flag_atop_2.png">BHU photo by User4edits</a> (<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>). Resized and cropped for display.
            </p>
          </div>
          <a href="#">Back to top</a>
        </div>
      </footer>
    </>
  );
}
