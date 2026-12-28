"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { certificateNumberFor, findParticipantByCertificateNumber } from "../participants";
import ThemeToggle from "../theme-toggle";

function checkCertificateNumber(id: string) {
  const participant = findParticipantByCertificateNumber(id);
  return Boolean(participant && certificateNumberFor(participant) === id.toUpperCase().trim());
}

export default function CertificateVerifyPage() {
  const [number, setNumber] = useState("");
  const [valid, setValid] = useState(false);
  const [checked, setChecked] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const id = (new URLSearchParams(window.location.search).get("id") ?? "").trim();
    if (!id) return;
    setNumber(id.toUpperCase());
    setInputValue(id.toUpperCase());
    setValid(checkCertificateNumber(id));
    setChecked(true);
  }, []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const id = inputValue.trim();
    if (!id) {
      setError("Please enter your certificate number.");
      setChecked(false);
      return;
    }
    setError(null);
    setNumber(id.toUpperCase());
    setValid(checkCertificateNumber(id));
    setChecked(true);
  }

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
            <h1 id="certificate-verify-title">Verify a Certificate</h1>
            <p className="certificate-page-note">Enter the certificate number printed on the certificate to check it against our official participant records.</p>

            <form className="certificate-form" onSubmit={handleSubmit} noValidate>
              <label>
                Certificate Number
                <input
                  name="certificateNumber"
                  placeholder="e.g. SLCR2-0001"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  required
                />
              </label>
              <button className="button certificate-submit" type="submit">
                Verify Certificate
              </button>
            </form>

            {error && (
              <p className="certificate-feedback certificate-error" role="alert">
                {error}
              </p>
            )}

            {checked && (
              <div className="certificate-verify-result" aria-live="polite">
                <h2>{valid ? "Certificate Verified" : "Certificate Not Found"}</h2>
                <p className="certificate-page-lede">Certificate No. <strong>{number || "Not provided"}</strong></p>
                <p className="certificate-page-note">{valid ? "This certificate number matches an official participant record for the SLCR Knowledge Colloquium, Series 2." : "This certificate number does not match an official participant record. Check the number printed on the certificate."}</p>
              </div>
            )}

            <a className="button button-outline certificate-return-button" href="/">Return to the event website</a>
          </div>
        </section>
      </main>
    </>
  );
}
