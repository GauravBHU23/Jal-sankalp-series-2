"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { certificateNumberFor, findParticipantByCertificateNumber } from "../participants";
import ThemeToggle from "../theme-toggle";

export default function CertificateVerifyPage() {
  const [number, setNumber] = useState("");
  const [valid, setValid] = useState(false);

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("id") ?? "";
    const participant = findParticipantByCertificateNumber(id);
    setNumber(id.toUpperCase());
    setValid(Boolean(participant && certificateNumberFor(participant) === id.toUpperCase()));
  }, []);

  return (
    <>
      <header className="topbar certificate-page-topbar">
        <div className="container nav certificate-simple-nav">
          <a className="brand" href="/" aria-label="BHU Jal Sankalp home">
            <span className="brand-mark"><Image src="/series-emblem.png" alt="" width={40} height={40} /></span>
            <span>BHU Jal Sankalp <small>IIT (BHU) Varanasi · 2026</small></span>
          </a>
          <div className="nav-controls">
            <ThemeToggle />
            <a className="button button-nav certificate-back" href="/">Back to event</a>
          </div>
        </div>
      </header>
      <main className="certificate-page-main">
        <section className="certificate-coming-soon" aria-labelledby="certificate-verify-title">
          <div className="certificate-coming-card">
            <p className="eyebrow">Certificate verification</p>
            <h1 id="certificate-verify-title">{valid ? "Certificate Verified" : "Certificate Not Found"}</h1>
            <p className="certificate-page-lede">Certificate No. <strong>{number || "Not provided"}</strong></p>
            <p className="certificate-page-note">{valid ? "This certificate number matches an official participant record for the SLCR Knowledge Colloquium, Series 2." : "This certificate number does not match an official participant record. Check the number printed on the certificate."}</p>
            <a className="button certificate-return-button" href="/">Return to the event website</a>
          </div>
        </section>
      </main>
    </>
  );
}
