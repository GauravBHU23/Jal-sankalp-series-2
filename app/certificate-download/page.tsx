import Image from "next/image";
import { event } from "../event";

export default function CertificateDownloadPage() {
  return (
    <>
      <header className="topbar certificate-page-topbar">
        <div className="container nav certificate-simple-nav">
          <a className="brand" href="/" aria-label="BHU Jal Sankalp home">
            <span className="brand-mark"><Image src="/series-emblem.png" alt="" width={40} height={40} /></span>
            <span>BHU Jal Sankalp <small>IIT (BHU) Varanasi · 2026</small></span>
          </a>
          <a className="button button-nav certificate-back" href="/">Back to event</a>
        </div>
      </header>
      <main className="certificate-page-main">
        <section className="certificate-coming-soon" aria-labelledby="certificate-page-title">
          <aside className="attendance-notice certificate-attendance-notice" role="note" aria-label="Important notice: Certificates require attendance on both symposium days, 3 and 4 December 2026. One-day attendance does not qualify.">
            <strong aria-hidden="true">Important Notice</strong>
            <div className="attendance-marquee" aria-hidden="true">
              <div className="attendance-marquee-track">
                <span className="attendance-marquee-item">Certificates require attendance on both symposium days (3–4 Dec 2026). One-day attendance does not qualify.</span>
                <span className="attendance-marquee-item" aria-hidden="true">Certificates require attendance on both symposium days (3–4 Dec 2026). One-day attendance does not qualify.</span>
              </div>
            </div>
          </aside>
          <div className="certificate-coming-card">
            <div className="certificate-page-icon" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none">
                <path d="M14 6h14l10 10v25H14a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4Z" />
                <path d="M28 6v11h10M17 25h18M17 31h12" />
                <circle cx="33" cy="36" r="7" />
                <path d="m30 36 2 2 4-4" />
              </svg>
            </div>
            <span className="certificate-coming-badge"><i aria-hidden="true" /> Coming soon</span>
            <p className="eyebrow">Participant certificates</p>
            <h1 id="certificate-page-title">Certificate Downloads</h1>
            <p className="certificate-page-lede">We are reviewing attendance records and confirming participant eligibility before opening the certificate portal.</p>
            <p className="certificate-page-note">Once the review is complete, eligible participants will be able to access and download their certificates here.</p>
            <a className="button certificate-return-button" href="/">Return to the event website</a>
            <p className="certificate-page-footnote">Please check back for updates.</p>
          </div>
        </section>
      </main>
      <footer className="footer certificate-portal-footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-about">
              <a className="footer-brand" href="/" aria-label="BHU Jal Sankalp home">
                <span className="footer-brandmark"><Image src="/series-emblem.png" alt="" width={40} height={40} /></span>
                <span><strong>BHU Jal Sankalp</strong><small>SLCR Knowledge Colloquium · Series 2</small></span>
              </a>
            </div>
            <nav className="footer-links" aria-label="Programme links">
              <h2>Programme</h2>
              <a href="/#about">About</a>
              <a href="/#programme">Schedule</a>
              <a href="/#speakers">Speakers</a>
            </nav>
            <nav className="footer-links" aria-label="Attendance links">
              <h2>Attend</h2>
              <a href={event.registration} target="_blank" rel="noreferrer">Register</a>
              <a href="/#venue">Venue &amp; contact</a>
              <a href="/#venue">Event documents</a>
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
            <p>{event.date} · {event.campus}</p>
            <p className="footer-credit">Designed and developed by <strong>Gaurav Kumar</strong></p>
          </div>
        </div>
      </footer>
    </>
  );
}
