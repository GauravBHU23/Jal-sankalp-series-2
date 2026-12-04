"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { jsPDF } from "jspdf";
import { participants, type ParticipantRecord } from "./participants";

const CERT_WIDTH = 2400;
const CERT_HEIGHT = 1350;
const PLUM = "#5c214e";
const DARK_PLUM = "#3d1334";
const GOLD = "#c49a3a";
const GOLD_DARK = "#9f7823";

/** Pure-JS SHA-256 so verification works identically across HTTPS, localhost, and LAN HTTP previews. */
function sha256(message: string): string {
  const bytes = new TextEncoder().encode(message);
  const words: number[] = [];
  for (let i = 0; i < bytes.length; i++) {
    words[i >> 2] |= bytes[i] << (24 - (i % 4) * 8);
  }
  const bitLen = bytes.length * 8;
  words[bitLen >> 5] |= 0x80 << (24 - (bitLen % 32));
  words[(((bitLen + 64) >> 9) << 4) + 15] = bitLen;

  const k = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];
  const h = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const rotr = (n: number, x: number) => (x >>> n) | (x << (32 - n));

  const w = new Array<number>(64);
  for (let i = 0; i < words.length; i += 16) {
    for (let t = 0; t < 16; t++) w[t] = words[i + t] | 0;
    for (let t = 16; t < 64; t++) {
      const s0 = rotr(7, w[t - 15]) ^ rotr(18, w[t - 15]) ^ (w[t - 15] >>> 3);
      const s1 = rotr(17, w[t - 2]) ^ rotr(19, w[t - 2]) ^ (w[t - 2] >>> 10);
      w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
    }
    let [a, b, c, d, e, f, g, hh] = h;
    for (let t = 0; t < 64; t++) {
      const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (hh + S1 + ch + k[t] + w[t]) | 0;
      const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) | 0;
      hh = g;
      g = f;
      f = e;
      e = (d + temp1) | 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) | 0;
    }
    h[0] = (h[0] + a) | 0;
    h[1] = (h[1] + b) | 0;
    h[2] = (h[2] + c) | 0;
    h[3] = (h[3] + d) | 0;
    h[4] = (h[4] + e) | 0;
    h[5] = (h[5] + f) | 0;
    h[6] = (h[6] + g) | 0;
    h[7] = (h[7] + hh) | 0;
  }

  return h.map((v) => (v >>> 0).toString(16).padStart(8, "0")).join("");
}

function normalizeNameTokens(name: string): string[] {
  return name
    .toLowerCase()
    .replace(/\b(dr|prof|mr|ms|mrs|shree|shri)\b\.?/g, " ")
    .replace(/[^a-z\s]/g, " ")
    .trim()
    .split(/\s+/)
    .filter((token) => token.length >= 2);
}

function namesMatch(entered: string, registered: string): boolean {
  const enteredTokens = normalizeNameTokens(entered);
  const regTokens = normalizeNameTokens(registered);
  if (enteredTokens.length === 0 || regTokens.length === 0) return false;
  return enteredTokens.some((e) =>
    regTokens.some((r) => e === r || (e.length >= 3 && r.length >= 3 && (e.startsWith(r) || r.startsWith(e)))),
  );
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawImageContained(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | null,
  x: number,
  y: number,
  boxW: number,
  boxH: number,
) {
  if (!img || !img.naturalWidth || !img.naturalHeight) return;
  const scale = Math.min(boxW / img.naturalWidth, boxH / img.naturalHeight);
  const drawW = img.naturalWidth * scale;
  const drawH = img.naturalHeight * scale;
  ctx.drawImage(img, x + (boxW - drawW) / 2, y + (boxH - drawH) / 2, drawW, drawH);
}

function drawDiamond(ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number, fill: string, stroke?: string) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.PI / 4);
  ctx.beginPath();
  ctx.rect(-radius, -radius, radius * 2, radius * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
  ctx.restore();
}

function drawTrackedCenterText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  y: number,
  tracking: number,
) {
  const chars = [...text];
  const widths = chars.map((c) => ctx.measureText(c).width);
  const totalWidth = widths.reduce((sum, w) => sum + w, 0) + tracking * Math.max(0, chars.length - 1);
  let cursor = centerX - totalWidth / 2;
  ctx.textAlign = "left";
  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], cursor, y);
    cursor += widths[i] + tracking;
  }
}

function drawRichCenteredParagraph(
  ctx: CanvasRenderingContext2D,
  segments: { text: string; bold: boolean }[],
  centerX: number,
  startY: number,
  maxWidth: number,
  lineHeight: number,
  fontSize: number,
) {
  const words: { text: string; bold: boolean }[] = [];
  for (const seg of segments) {
    const parts = seg.text.split(/(\s+)/);
    for (const part of parts) {
      if (part) words.push({ text: part, bold: seg.bold });
    }
  }

  const lines: { text: string; bold: boolean }[][] = [];
  let currentLine: { text: string; bold: boolean }[] = [];
  let currentWidth = 0;

  const measureToken = (token: { text: string; bold: boolean }) => {
    ctx.font = `${token.bold ? "700" : "450"} ${fontSize}px "Segoe UI", Arial, sans-serif`;
    return ctx.measureText(token.text).width;
  };

  for (const token of words) {
    const isSpace = /^\s+$/.test(token.text);
    if (isSpace && currentLine.length === 0) continue;
    const tokenWidth = measureToken(token);
    if (!isSpace && currentWidth + tokenWidth > maxWidth && currentLine.length > 0) {
      while (currentLine.length > 0 && /^\s+$/.test(currentLine[currentLine.length - 1].text)) {
        currentLine.pop();
      }
      lines.push(currentLine);
      currentLine = [token];
      currentWidth = tokenWidth;
    } else {
      currentLine.push(token);
      currentWidth += tokenWidth;
    }
  }
  if (currentLine.length > 0) {
    while (currentLine.length > 0 && /^\s+$/.test(currentLine[currentLine.length - 1].text)) {
      currentLine.pop();
    }
    if (currentLine.length > 0) lines.push(currentLine);
  }

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  lines.forEach((line, idx) => {
    const lineWidth = line.reduce((sum, tok) => sum + measureToken(tok), 0);
    let x = centerX - lineWidth / 2;
    const y = startY + idx * lineHeight;
    for (const tok of line) {
      ctx.font = `${tok.bold ? "700" : "450"} ${fontSize}px "Segoe UI", Arial, sans-serif`;
      ctx.fillText(tok.text, x, y);
      x += ctx.measureText(tok.text).width;
    }
  });
}

function drawSlcrSeal(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
  ctx.save();
  // Ribbons
  ctx.fillStyle = PLUM;
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2.5;
  const drawRibbon = (dx: number, angle: number) => {
    ctx.save();
    ctx.translate(cx + dx, cy + 44);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(-14, 0);
    ctx.lineTo(14, 0);
    ctx.lineTo(14, 52);
    ctx.lineTo(0, 38);
    ctx.lineTo(-14, 52);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  };
  drawRibbon(-15, 0.22);
  drawRibbon(15, -0.22);

  // Starburst outer seal
  const spikes = 22;
  const outerR = 54;
  const innerR = 45;
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / spikes - Math.PI / 2;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  const grad = ctx.createRadialGradient(cx - 10, cy - 10, 6, cx, cy, outerR);
  grad.addColorStop(0, "#ebd07a");
  grad.addColorStop(1, GOLD_DARK);
  ctx.fillStyle = grad;
  ctx.fill();

  // Inner circle
  ctx.beginPath();
  ctx.arc(cx, cy, 35, 0, Math.PI * 2);
  ctx.fillStyle = PLUM;
  ctx.fill();
  ctx.strokeStyle = "#ebd07a";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = '800 20px "Segoe UI", Arial, sans-serif';
  ctx.fillText("SLCR", cx, cy - 8);
  ctx.font = '700 17px "Segoe UI", Arial, sans-serif';
  ctx.fillText("2026", cx, cy + 14);
  ctx.restore();
}

async function renderCertificate(canvas: HTMLCanvasElement, participantName: string) {
  canvas.width = CERT_WIDTH;
  canvas.height = CERT_HEIGHT;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const [bgCampus, denmark, namami, bhu, emblem, slcr] = await Promise.all([
    loadImage("/iit-campus.webp"),
    loadImage("/partners/denmark.webp"),
    loadImage("/partners/namami-gange.webp"),
    loadImage("/partners/bhu.webp"),
    loadImage("/series-emblem.png"),
    loadImage("/partners/slcr.webp"),
  ]);

  ctx.fillStyle = "#f2f5f7";
  ctx.fillRect(0, 0, CERT_WIDTH, CERT_HEIGHT);

  if (bgCampus) {
    ctx.save();
    ctx.globalAlpha = 0.2;
    const scale = Math.max(CERT_WIDTH / bgCampus.naturalWidth, CERT_HEIGHT / bgCampus.naturalHeight);
    const drawW = bgCampus.naturalWidth * scale;
    const drawH = bgCampus.naturalHeight * scale;
    ctx.drawImage(bgCampus, (CERT_WIDTH - drawW) / 2, (CERT_HEIGHT - drawH) / 2, drawW, drawH);
    ctx.restore();
  }

  const wash = ctx.createLinearGradient(0, 0, 0, CERT_HEIGHT);
  wash.addColorStop(0, "rgba(247, 250, 252, 0.72)");
  wash.addColorStop(0.5, "rgba(244, 248, 250, 0.45)");
  wash.addColorStop(1, "rgba(244, 247, 249, 0.62)");
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, CERT_WIDTH, CERT_HEIGHT);

  ctx.strokeStyle = "#593b55";
  ctx.lineWidth = 3;
  ctx.strokeRect(56, 50, CERT_WIDTH - 112, CERT_HEIGHT - 100);
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 5;
  ctx.strokeRect(72, 66, CERT_WIDTH - 144, CERT_HEIGHT - 132);

  const corners = [
    [72, 66],
    [CERT_WIDTH - 72, 66],
    [72, CERT_HEIGHT - 66],
    [CERT_WIDTH - 72, CERT_HEIGHT - 66],
  ];
  for (const [cx, cy] of corners) {
    drawDiamond(ctx, cx, cy, 13, "#7c4767", GOLD);
  }

  drawImageContained(ctx, denmark, 245, 118, 420, 132);
  drawImageContained(ctx, namami, 765, 112, 235, 145);
  drawImageContained(ctx, bhu, 1110, 108, 175, 162);
  drawImageContained(ctx, emblem, 1425, 108, 175, 162);
  drawImageContained(ctx, slcr, 1720, 118, 370, 138);

  ctx.fillStyle = PLUM;
  ctx.textBaseline = "alphabetic";
  ctx.font = '700 124px Georgia, "Times New Roman", serif';
  drawTrackedCenterText(ctx, "CERTIFICATE", CERT_WIDTH / 2, 435, 18);
  ctx.font = '600 40px "Segoe UI", Arial, sans-serif';
  drawTrackedCenterText(ctx, "OF PARTICIPATION", CERT_WIDTH / 2, 502, 16);
  ctx.font = '500 36px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = "center";
  ctx.fillText("This certificate is presented to", CERT_WIDTH / 2, 594);

  let nameFontSize = 74;
  ctx.font = "700 " + nameFontSize + 'px Georgia, "Times New Roman", serif';
  while (ctx.measureText(participantName).width > 1520 && nameFontSize > 44) {
    nameFontSize -= 2;
    ctx.font = "700 " + nameFontSize + 'px Georgia, "Times New Roman", serif';
  }
  ctx.fillStyle = DARK_PLUM;
  ctx.textAlign = "center";
  ctx.fillText(participantName, CERT_WIDTH / 2, 684);

  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(590, 714);
  ctx.lineTo(1810, 714);
  ctx.stroke();
  ctx.fillStyle = GOLD;
  for (const dotX of [590, 1810]) {
    ctx.beginPath();
    ctx.arc(dotX, 714, 12, 0, Math.PI * 2);
    ctx.fill();
  }
  drawDiamond(ctx, CERT_WIDTH / 2, 714, 14, PLUM);

  ctx.fillStyle = PLUM;
  drawRichCenteredParagraph(
    ctx,
    [
      { text: "For participating in the ", bold: false },
      {
        text: "2-days International Symposium on Water Resource Management and Environmental Sustainability",
        bold: true,
      },
      {
        text: " (SLCR Knowledge Colloquium \u2013 Series 2) organized by SLCR, IIT (BHU) Varanasi on December 3 \u2013 4, 2026.",
        bold: false,
      },
    ],
    CERT_WIDTH / 2,
    804,
    1440,
    54,
    37,
  );

  const signatories = [
    { x: 420, name: "DR. RAHUL SINGH", lines: ["ORGANIZING SECRETARY", "SLCR", "IIT (BHU) VARANASI"] },
    { x: 1045, name: "DR. HARSIMRAN KAUR", lines: ["CO-ORDINATOR", "SLCR", "IIT (BHU) VARANASI"] },
    { x: 1675, name: "PROF. ANURAG OHRI", lines: ["CONVENOR", "SLCR", "IIT (BHU) VARANASI"] },
  ];
  for (const sig of signatories) {
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(sig.x - 200, 1118);
    ctx.lineTo(sig.x + 200, 1118);
    ctx.stroke();
    ctx.fillStyle = PLUM;
    ctx.textAlign = "center";
    ctx.font = '700 25px "Segoe UI", Arial, sans-serif';
    ctx.fillText(sig.name, sig.x, 1152);
    sig.lines.forEach((line, idx) => {
      ctx.fillText(line, sig.x, 1184 + idx * 30);
    });
  }
  drawSlcrSeal(ctx, 2075, 1152);
}
export default function CertificateDownload() {
  const [nameInput, setNameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [verified, setVerified] = useState<ParticipantRecord | null>(null);
  const [rendering, setRendering] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!verified || !canvasRef.current) return;
    let active = true;
    setRendering(true);
    renderCertificate(canvasRef.current, verified.name).finally(() => {
      if (active) setRendering(false);
    });
    return () => {
      active = false;
    };
  }, [verified]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedName = nameInput.trim();
    const normalizedEmail = emailInput.trim().toLowerCase();
    setError(null);

    if (!trimmedName || !normalizedEmail) {
      setVerified(null);
      setError("Please Enter Both Your Full Name and Registered Email Address.");
      return;
    }

    const emailHash = sha256(normalizedEmail);
    const match = participants.find((p) => p.emailHash === emailHash);

    if (!match) {
      setVerified(null);
      setError("No registration record matched this email. Please use the exact email address submitted during registration.");
      return;
    }

    if (!namesMatch(trimmedName, match.name)) {
      setVerified(null);
      setError("The name entered does not match our registration record for this email.");
      return;
    }

    setVerified(match);
  }

  function getSafeFilename(ext: string) {
    const slug = (verified?.name || "participant")
      .replace(/[^a-zA-Z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "");
    return `SLCR_Certificate_${slug}.${ext}`;
  }

  async function handleDownloadPdf() {
    if (!verified || !canvasRef.current) return;
    if (rendering) await renderCertificate(canvasRef.current, verified.name);
    const imgData = canvasRef.current.toDataURL("image/jpeg", 0.96);
    const pdf = new jsPDF({
      orientation: "landscape",
      unit: "px",
      format: [CERT_WIDTH, CERT_HEIGHT],
      hotfixes: ["px_scaling"],
    });
    pdf.addImage(imgData, "JPEG", 0, 0, CERT_WIDTH, CERT_HEIGHT);
    pdf.save(getSafeFilename("pdf"));
  }

  async function handleDownloadPng() {
    if (!verified || !canvasRef.current) return;
    if (rendering) await renderCertificate(canvasRef.current, verified.name);
    const url = canvasRef.current.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = getSafeFilename("png");
    link.click();
  }

  return (
    <section className="certificate-download" id="certificate-download" aria-labelledby="certificate-download-title">
      <div className="certificate-header">
        <div>
          <p className="eyebrow">Certificate of participation</p>
          <h2 id="certificate-download-title">Download Your Certificate</h2>
          <p>Enter the full name and email address used during symposium registration to preview and download your official certificate.</p>
        </div>
      </div>

      <form className="certificate-form" onSubmit={handleSubmit} noValidate>
        <label>
          Full Name
          <input
            autoComplete="name"
            name="name"
            placeholder="e.g. Gaurav Kumar"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            required
          />
        </label>
        <label>
          Registered Email
          <input
            autoComplete="email"
            name="email"
            placeholder="Gauravkum1275@gmail.com"
            type="email"
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            required
          />
        </label>
        <button className="button certificate-submit" type="submit">
          Verify &amp; Preview
        </button>
      </form>

      {error && (
        <p className="certificate-feedback certificate-error" role="alert">
          {error}
        </p>
      )}

      {verified && (
        <div className="certificate-result" aria-live="polite">
          <div className="certificate-verified-bar">
            <div className="certificate-verified-meta">
              <span className="certificate-badge">Verified Participant</span>
              <strong>{verified.name}</strong>
              {verified.institution && <small>{verified.institution}</small>}
            </div>
            <div className="certificate-actions">
              <button className="button" type="button" onClick={handleDownloadPdf} disabled={rendering}>
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 3v12m0 0 5-5m-5 5-5-5M5 17v3h14v-3" />
                </svg>
                Download PDF
              </button>
              <button className="button button-outline certificate-png-btn" type="button" onClick={handleDownloadPng} disabled={rendering}>
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 3v12m0 0 5-5m-5 5-5-5M5 17v3h14v-3" />
                </svg>
                Download PNG
              </button>
            </div>
          </div>

          <div className="certificate-preview-frame">
            <canvas
              ref={canvasRef}
              className="certificate-canvas"
              aria-label={`Certificate of participation preview for ${verified.name}`}
            />
          </div>
        </div>
      )}
    </section>
  );
}
