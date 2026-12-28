import Image from "next/image";
import { event } from "../event";
import CertificateDownload, { CertificateSamplePreview } from "../certificate-download";
import ThemeToggle from "../theme-toggle";

export default function CertificateDownloadPage() {
  return (
    <>
      <header className="topbar certificate-page-topbar">
        <div className="container nav certificate-simple-nav">
          <a className="brand" href="/" aria-label="BHU Jal Sankalp home">
            <span className="brand-mark"><Image src="/series-emblem.png" alt="" width={40} height={40} /></span>
            <span>BHU Jal Sankalp <small>IIT (BHU) Varanasi · 2026</small></span>
          </a>
          <div className="nav-controls">
            <a className="button button-outline button-nav certificate-verify-link" href="/certificate-verify">Verify a Certificate</a>
            <ThemeToggle />
            <a className="button button-nav certificate-back" href="/">Back to event</a>
          </div>
        </div>
      </header>
      <main className="certificate-page-main certificate-live-main">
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
          <section className="certificate-portal-hero" aria-labelledby="certificate-page-title">
            <div className="certificate-portal-intro">
              <p className="certificate-portal-kicker"><i aria-hidden="true" />Participant Certificate Portal</p>
              <h1 id="certificate-page-title">Certificate Download Portal</h1>
              <p>Verify your registration details, preview the certificate, then save a print-ready PDF or shareable PNG.</p>
              <ol className="certificate-steps">
                <li><span>01</span><div><strong>Verify your details</strong><small>Use your registered name and email.</small></div></li>
                <li><span>02</span><div><strong>Preview your certificate</strong><small>Check your name and certificate number.</small></div></li>
                <li><span>03</span><div><strong>Choose your format</strong><small>Download a PDF or PNG copy.</small></div></li>
              </ol>
            </div>
            <div className="certificate-sample-wrap">
              <div className="certificate-sample-toolbar">
                <span><i aria-hidden="true" />Certificate preview</span>
                <small>LANDSCAPE · 16:9</small>
              </div>
              <div className="certificate-sample-art">
                <CertificateSamplePreview />
              </div>
              <p className="certificate-sample-caption">Illustrative sample. Your verified details appear on the issued certificate.</p>
            </div>
          </section>
          <CertificateDownload />
          <p className="certificate-page-note">Certificates are issued only to participants who attended both symposium days, 3 and 4 December 2026. One-day attendance does not qualify.</p>
          <p className="certificate-page-note">Already have a certificate? <a href="/certificate-verify">Verify its certificate number here.</a></p>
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
