import Image from "next/image";
import Countdown from "./countdown";
import ScrollMotion from "./scroll-motion";
import Schedule from "./schedule";
import ThemeToggle from "./theme-toggle";
import MobileMenu from "./mobile-menu";
import PhotosLink from "./photos-link";
import { adminTeam, committee, event, organizingCrew, organizingTeam, speakers } from "./event";

const partners = [
  ["denmark", "Embassy of Denmark, New Delhi", 165, 48],
  ["namami-gange", "Namami Gange", 95, 67],
  ["iit-bhu", "Indian Institute of Technology (BHU), Varanasi", 210, 48],
  ["bhu", "Banaras Hindu University", 65, 67],
  ["slcr", "Smart Laboratory on Clean Rivers", 166, 54],
  ["series-emblem", "SLCR Knowledge Colloquium Series 2", 70, 70, "/series-emblem.png"],
] as const;

const themes = [
  ["Remote sensing & GIS", "Environmental monitoring, rainfall estimates and decision support for water management."],
  ["River–aquifer exchanges", "Managed aquifer recharge, stream–aquifer interaction and riverbank filtration."],
  ["Water remediation", "Membranes, wastewater treatment, microbial fuel cells and emerging contaminants."],
  ["Water & food security", "Pollution control, sustainable food systems and rural drinking water quality."],
] as const;

const materials = [
  ["programme", "Download programme", "Day-by-day session timings and lecture titles"],
  ["brochure", "Download brochure", "Symposium information and invited speakers"],
] as const;

const teamGroups = [
  ["admin-team", "Admin Team", adminTeam],
  ["organising-team", "Organising Crew", organizingTeam],
  ["organising-crew", "Organising Crew", organizingCrew],
] as const;

const speakerCardFiles: Partial<Record<(typeof speakers)[number][0], string>> = {
  "jorg-rinklebe": "Prof. Jorg Rinklebe_Speaker Card.pdf",
  "siddhartha-roy": "Prof. Siddhartha Roy_Speaker Card.pdf",
  "alon-shepon": "Prof. Alon Shepon_Speaker Card.pdf",
  "jesper-pedersen": "Jesper Skov Bjergsted Pedersen_Speaker_Card.pdf",
  "maliha-ashraf": "Dr. Maliha Ashraf_Speaker Card.pdf",
  "santosh-thampi": "Dr. Santosh G. Thampi_Speaker Card.pdf",
  "sb-dwivedi": "Dr. Shyam Bihari Dwivedi_Speaker Card.pdf",
  "v-srinivasan": "Dr. Venkatraman Srinivasan_Speaker Card.pdf",
  "ysr-rao": "Dr. Yellamelli Ramji Satyaji Rao_Speaker Card.pdf",
  "rs-singh": "Dr. Ram Sharan Singh_Speaker Card.pdf",
  "purnendu-bose": "Dr. Purnendu Bose_Speaker Card.pdf",
  "bhaskar-deka": "Dr. Bhaskar Jyoti Deka_Speaker Card.pdf",
  "akash-tiwari": "Dr. Akash Tiwari_Speaker Card.pdf",
  "shushobhit-chaudhary": "Dr. Shushobhit Chaudhary_Speaker Card.pdf",
  "swatantra-singh": "Prof. Swatantra Pratap Singh.pdf",
};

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
          <a className="brand" href="#home" aria-label="BHU Jal Sankalp home">
            <span className="brand-mark"><Image src="/series-emblem.png" alt="" width={40} height={40} /></span>
            <span>BHU Jal Sankalp <small>IIT (BHU) Varanasi · 2026</small></span>
          </a>
          <MobileMenu />
          <div className="nav-controls">
            <PhotosLink className="nav-pill nav-pill-photos">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 7a2 2 0 0 1 2-2h3l2-2h2l2 2h3a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z" />
                <circle cx="12" cy="13" r="3.5" />
              </svg>
              <span className="nav-pill-label">Photos</span>
            </PhotosLink>
            <a className="nav-pill nav-pill-cert" href="/certificate-download">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M5 17v3h14v-3" />
              </svg>
              <span className="nav-pill-label">Certificate</span>
            </a>
            <ThemeToggle />
            <RegistrationLink className="button button-nav" />
          </div>
        </div>
        <div className="reading-progress" aria-hidden="true" />
      </header>
      <main id="main">
        <section className="hero" id="home" aria-labelledby="event-title">
          <div className="hero-ripples" aria-hidden="true" />
          <div className="water-currents" aria-hidden="true">
            <svg viewBox="0 0 1600 420" preserveAspectRatio="none">
              <path className="current-stream stream-one" d="M-100 205 C130 130 280 275 505 207 S820 142 1000 215 S1330 290 1710 176" />
              <path className="current-stream stream-three" d="M-100 332 C150 260 315 398 560 330 S880 264 1060 345 S1375 408 1710 302" />
            </svg>
          </div>
          <div className="container hero-partners partners" aria-label="Institutional partners">
            {partners.map(([key, name, width, height, source]) => (
              <span className="partner-logo" key={key}>
                <Image src={source ?? `/partners/${key}.webp`} alt={name} width={width} height={height} />
              </span>
            ))}
          </div>
          <aside className="container attendance-notice" role="note" aria-label="Event photos will be available on Google Drive soon. Certificate downloads are coming soon while participant eligibility is being reviewed.">
            <strong aria-hidden="true">Important Note</strong>
            <div className="attendance-marquee" aria-hidden="true">
              <div className="attendance-marquee-track">
                <span className="attendance-marquee-item">Event photos will be available on Google Drive soon.</span>
                <span className="attendance-marquee-item">Certificate downloads are coming soon while participant eligibility is being reviewed.</span>
                <span className="attendance-marquee-item" aria-hidden="true">Event photos will be available on Google Drive soon.</span>
                <span className="attendance-marquee-item" aria-hidden="true">Certificate downloads are coming soon while participant eligibility is being reviewed.</span>
              </div>
            </div>
          </aside>
          <div className="container hero-inner">
            <div className="hero-copy">
              <div className="hero-supporters" aria-label="Supported by the event partners">
                <span>NMCG · National Mission for Clean Ganga</span><i /><span>Embassy of Denmark</span><i /><span>SLCR · Smart Laboratory on Clean Rivers</span>
              </div>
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
                <Image src="/series-emblem.png" alt="SLCR Knowledge Colloquium Series 2 emblem for the symposium on water resource management" fill sizes="(max-width: 740px) 80vw, 38vw" priority />
              </div>
            </figure>
          </div>
        </section>
        <section className="event-ribbon" aria-label="Symposium at a glance">
          <div className="container event-ribbon-grid">
            <div><strong>02</strong><span>Days of exchange</span></div>
            <div><strong>15</strong><span>Invited speakers</span></div>
            <div><strong>04</strong><span>Research themes</span></div>
            <div><strong>06</strong><span>Countries represented</span></div>
          </div>
        </section>
        <div className="container countdown-wrap"><Countdown /></div>

        <section className="section container about" id="about">
          <div className="about-intro" data-reveal>
            <p className="eyebrow">About the symposium</p>
            <h2>Water research for a sustainable future</h2>
            <p>The second SLCR Knowledge Colloquium brings researchers and practitioners to IIT (BHU), Varanasi, for two days of lectures, plenary addresses and a panel discussion on water resource management and environmental sustainability.</p>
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
            {speakers.map(([key, name, institution, country, sessionMode]) => {
              const speakerCard = speakerCardFiles[key];
              return (
                <article className="speaker-card" key={key} data-reveal>
                  <div className={`speaker-photo portrait-${key}`}><Image src={`/people/${key}.webp`} alt="" width={400} height={333} /></div>
                  <div className="speaker-info">
                    <p className="country">{country}<span className={`session-mode session-mode-${(sessionMode || "Offline").toLowerCase()}`}>{sessionMode || "Offline"}</span></p>
                    <h3>{name}</h3>
                    <p>{institution}</p>
                    {speakerCard && (
                      <a className="speaker-card-pdf" href={`/Speaker%20Card/${encodeURIComponent(speakerCard)}`} target="_blank" rel="noreferrer" aria-label={`View ${name}'s speaker card PDF`}>
                        <span>View speaker card</span>
                        <span className="download-action-icon" aria-hidden="true">
                          <svg viewBox="0 0 24 24" fill="none">
                            <path d="M12 3v12m0 0 5-5m-5 5-5-5M5 17v3h14v-3" />
                          </svg>
                        </span>
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section committee" id="committee">
          <div className="container">
            <header className="section-heading" data-reveal><h2>Organising Committee</h2></header>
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

        <section className="section container" id="teams">
          <header className="section-heading team-section-heading" data-reveal><h2>Admin & Organising Crew</h2></header>
          <div className="team-group-grid">
            {teamGroups.map(([key, title, members]) => (
              <article className="committee-card team-group-card" key={key} data-reveal>
                <h3>{title}</h3>
                <ul>{members.map(({ key, name, position, photo }) => (
                  <li key={key}>
                    <Image src={`/Organising%20crew/${photo}`} alt="" width={56} height={56} />
                    <div>
                      <strong>{name}</strong>
                      <p>{position}</p>
                    </div>
                  </li>
                ))}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section container" id="venue">
          <header className="section-heading" data-reveal>
            <p className="eyebrow">03–04 December 2026</p>
            <h2>Venue &amp; directions</h2>
          </header>
          <div className="venue-layout">
            <article className="venue-card" data-reveal>
              <div className="venue-info">
                <h3>{event.venue}</h3>
                <address>IIT (BHU) campus, Varanasi, Uttar Pradesh, India</address>
                <p><strong>Day 1</strong> · Check-in at 8:30 AM, inauguration at 9:00 AM<br /><strong>Day 2</strong> · First session at 9:30 AM<br /><small>All times IST.</small></p>
                <div className="venue-actions" id="registration">
                  <a className="button" href={event.directions} target="_blank" rel="noreferrer">Open in Google Maps</a>
                  <RegistrationLink className="button button-outline">Register for the symposium</RegistrationLink>
                </div>
              </div>
            </article>
            <figure className="venue-map" aria-labelledby="venue-map-caption" data-reveal>
              <figcaption id="venue-map-caption">
                <div><strong>Dev & Vardhana Lecture Hall Complex</strong><span>Lecture Theatre pin · IIT (BHU), Varanasi</span></div>
              </figcaption>
              <div className="map-frame">
                <iframe src={event.mapEmbed} title="Google Maps pin for the Dev & Vardhana Lecture Hall Complex"
                  loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
                <a className="map-overlay-button" href={event.directions} target="_blank" rel="noreferrer">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
                  Open in Google Maps <span aria-hidden="true">↗</span>
                </a>
              </div>
            </figure>
          </div>
          <div className="materials">
            <a className="certificate-status-link" href="/certificate-download">
              <span className="certificate-status-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none"><path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M5 17v3h14v-3" /></svg>
              </span>
              <span className="certificate-status-copy"><strong>Certificate downloads</strong><small>Coming soon · Participant eligibility is being reviewed.</small></span>
              <span className="certificate-status-action">View update <span aria-hidden="true">→</span></span>
            </a>
            <h2 data-reveal>Event documents</h2>
            <div className="materials-grid">
              {materials.map(([file, title, description]) => (
                <a className="material-card" key={file} href={`/documents/${file}.pdf`} download={`${file}.pdf`} aria-label={`${title} PDF`} data-reveal>
                  <span className="download-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M12 3v12m0 0 5-5m-5 5-5-5M5 17v3h14v-3" />
                    </svg>
                  </span>
                  <span><strong>{title}</strong><small>{description}</small></span>
                </a>
              ))}
            </div>
          </div>
        </section>

      </main>
      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-about">
              <a className="footer-brand" href="#" aria-label="BHU Jal Sankalp, back to top">
                <span className="footer-brandmark"><Image src="/series-emblem.png" alt="" width={40} height={40} /></span>
                <span><strong>BHU Jal Sankalp</strong><small>SLCR Knowledge Colloquium · Series 2</small></span>
              </a>
            </div>
            <nav className="footer-links" aria-label="Footer navigation">
              <h2>Programme</h2>
              <a href="#about">About</a>
              <a href="#programme">Schedule</a>
              <a href="#speakers">Speakers</a>
            </nav>
            <nav className="footer-links" aria-label="Attendance links">
              <h2>Attend</h2>
              <RegistrationLink className="footer-text-link">Register</RegistrationLink>
              <a href="/certificate-download">Certificate downloads</a>
              <PhotosLink className="footer-text-link">Event Photos (Drive)</PhotosLink>
              <a href="#venue">Venue &amp; contact</a>
            </nav>
            <div className="footer-links footer-supporters">
              <h2>Supported by</h2>
              <span>National Mission for Clean Ganga (NMCG)</span>
              <span>Embassy of Denmark</span>
              <span>Smart Laboratory on Clean Rivers (SLCR)</span>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 Department of Civil Engineering, IIT (BHU), Varanasi.</p>
            <p>{event.date} &middot; {event.campus}</p>
            <p className="footer-credit">Designed and developed by <strong>Gaurav Kumar</strong></p>
          </div>
        </div>
      </footer>
    </>
  );
}
