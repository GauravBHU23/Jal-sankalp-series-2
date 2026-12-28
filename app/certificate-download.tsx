"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { jsPDF } from "jspdf";
import QRCode from "qrcode";
import { certificateNumberFor, participants, type ParticipantRecord } from "./participants";

const CERT_WIDTH = 2400;
const CERT_HEIGHT = 1428;
const CERT_DESIGN_HEIGHT = 1428;
const PLUM = "#5c214e";
const DARK_PLUM = "#3d1334";
const GOLD = "#c49a3a";
const GOLD_DARK = "#9f7823";

/**
 * Google Apps Script web app URL that appends a row to the download-tracking
 * Google Sheet. Set up per DOWNLOAD_TRACKING_SETUP.md; leave empty to disable logging.
 */
const DOWNLOAD_LOG_ENDPOINT = "";

function logCertificateDownload(participant: ParticipantRecord, format: "pdf" | "png") {
  if (!DOWNLOAD_LOG_ENDPOINT) return;
  const payload = {
    name: participant.name,
    institution: participant.institution,
    certificateNumber: certificateNumberFor(participant),
    format,
    downloadedAt: new Date().toISOString(),
  };
  fetch(DOWNLOAD_LOG_ENDPOINT, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
  }).catch(() => {
    // Logging is best-effort; never block the participant's download on it.
  });
}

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
    ctx.translate(cx + dx * 1.65, cy + 73);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(-23, 0);
    ctx.lineTo(23, 0);
    ctx.lineTo(23, 86);
    ctx.lineTo(0, 64);
    ctx.lineTo(-23, 86);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  };
  drawRibbon(-15, 0.22);
  drawRibbon(15, -0.22);

  // Starburst outer seal
  const spikes = 22;
  const outerR = 75;
  const innerR = 64;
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

  ctx.beginPath();
  ctx.arc(cx, cy, 56, 0, Math.PI * 2);
  ctx.strokeStyle = "#fff0ae";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Inner circle
  ctx.beginPath();
  ctx.arc(cx, cy, 46, 0, Math.PI * 2);
  ctx.fillStyle = PLUM;
  ctx.fill();
  ctx.strokeStyle = "#ebd07a";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = '800 25px "Segoe UI", Arial, sans-serif';
  ctx.fillText("SLCR", cx, cy - 10);
  ctx.font = '700 21px "Segoe UI", Arial, sans-serif';
  ctx.fillText("2026", cx, cy + 18);
  ctx.restore();
}

async function renderCertificate(canvas: HTMLCanvasElement, participant: ParticipantRecord, sample = false) {
  canvas.width = CERT_WIDTH;
  canvas.height = CERT_HEIGHT;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const certificateNumber = certificateNumberFor(participant);
  const verificationUrl = `https://jal-sankalp-series-2.vercel.app/certificate-verify/?id=${encodeURIComponent(certificateNumber)}`;
  const [templateArt, qrImage, denmarkLogo, gangaLogo, iitbhuLogo, slcrEventLogo, slcrLogo, signAnuragOhri, signRahulSingh, signHarsimranKaur] = await Promise.all([
    loadImage("/certificate-template-gold.jpg"),
    QRCode.toDataURL(verificationUrl, { margin: 1, width: 240, errorCorrectionLevel: "H" })
      .then(loadImage)
      .catch(() => null),
    loadImage("/certificate-logo-denmark.png"),
    loadImage("/certificate-logo-ganga.png"),
    loadImage("/certificate-logo-iitbhu.png"),
    loadImage("/certificate-logo-slcr-event.png"),
    loadImage("/certificate-logo-slcr.png"),
    loadImage("/signature-anurag-ohri.png"),
    loadImage("/signature-rahul-singh.png"),
    loadImage("/signature-harsimran-kaur.png"),
  ]);

  ctx.fillStyle = "#fff9e9";
  ctx.fillRect(0, 0, CERT_WIDTH, CERT_HEIGHT);
  if (templateArt) ctx.drawImage(templateArt, 0, 0, CERT_WIDTH, CERT_HEIGHT);

  // Use the original, separate logo artwork and positions from the supplied PPTX.
  // Contain each image in its own frame so none of the marks are stretched.
  const pptScaleX = CERT_WIDTH / 16.931;
  const pptScaleY = CERT_HEIGHT / 10.069;
  drawImageContained(ctx, denmarkLogo, 2.174 * pptScaleX, 0.943 * pptScaleY, 2.899 * pptScaleX, 0.739 * pptScaleY);
  drawImageContained(ctx, gangaLogo, 5.535 * pptScaleX, 0.849 * pptScaleY, 1.349 * pptScaleX, 0.926 * pptScaleY);
  drawImageContained(ctx, iitbhuLogo, 7.959 * pptScaleX, 0.849 * pptScaleY, 0.95 * pptScaleX, 0.926 * pptScaleY);
  drawImageContained(ctx, slcrEventLogo, 9.833 * pptScaleX, 0.712 * pptScaleY, 1.199 * pptScaleX, 1.199 * pptScaleY);
  drawImageContained(ctx, slcrLogo, 11.57 * pptScaleX, 0.955 * pptScaleY, 2.224 * pptScaleX, 0.713 * pptScaleY);
  ctx.strokeStyle = "rgba(92, 33, 78, 0.72)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  [5.348, 7.372, 9.458, 11.432].forEach((x) => {
    ctx.moveTo(x * pptScaleX, 0.85 * pptScaleY);
    ctx.lineTo(x * pptScaleX, 1.787 * pptScaleY);
  });
  ctx.stroke();

  const pxPerPoint = pptScaleX / 72;
  const centerX = 8.4585 * pptScaleX;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#7a122b";
  ctx.font = `700 ${84 * pxPerPoint}px Georgia, "Times New Roman", serif`;
  ctx.fillText("CERTIFICATE", centerX, 2.83 * pptScaleY);

  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(3.399 * pptScaleX, 3.561 * pptScaleY);
  ctx.lineTo(5.498 * pptScaleX, 3.561 * pptScaleY);
  ctx.moveTo(11.745 * pptScaleX, 3.561 * pptScaleY);
  ctx.lineTo(13.657 * pptScaleX, 3.561 * pptScaleY);
  ctx.stroke();
  ctx.fillStyle = "#2a1b1b";
  ctx.font = `400 ${22 * pxPerPoint}px Georgia, "Times New Roman", serif`;
  drawTrackedCenterText(ctx, "OF PARTICIPATION", centerX, 3.59 * pptScaleY, 8);
  ctx.textAlign = "center";
  ctx.font = `italic 400 ${21 * pxPerPoint}px Georgia, "Times New Roman", serif`;
  ctx.fillText("This certificate is presented to", centerX, 4.27 * pptScaleY);

  let nameFontSize = 40 * pxPerPoint;
  ctx.fillStyle = "#7a122b";
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.font = `700 ${nameFontSize}px Georgia, "Times New Roman", serif`;
  const maxNameWidth = 9.5 * pptScaleX;
  while (ctx.measureText(participant.name).width > maxNameWidth && nameFontSize > 27 * pxPerPoint) {
    nameFontSize -= 1;
    ctx.font = `700 ${nameFontSize}px Georgia, "Times New Roman", serif`;
  }
  ctx.fillText(participant.name, centerX, 4.91 * pptScaleY);

  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(3.698 * pptScaleX, 5.348 * pptScaleY);
  ctx.lineTo(13.219 * pptScaleX, 5.348 * pptScaleY);
  ctx.stroke();
  ctx.fillStyle = GOLD;
  ctx.beginPath();
  ctx.arc(3.698 * pptScaleX, 5.348 * pptScaleY, 8, 0, Math.PI * 2);
  ctx.arc(13.219 * pptScaleX, 5.348 * pptScaleY, 8, 0, Math.PI * 2);
  ctx.fill();
  drawDiamond(ctx, centerX, 5.348 * pptScaleY, 14, PLUM, "#fff0c2");

  ctx.fillStyle = "#2a1b1b";
  drawRichCenteredParagraph(ctx, [
    { text: "Participated in the Two-Day International Symposium on ", bold: false },
    { text: "\u201CWater Resource Management and Environmental Sustainability\u201D", bold: true },
    { text: ", held on December 3\u20134, 2026, organized by the Smart Laboratory on Clean Rivers (SLCR), IIT (BHU), Varanasi, under the SLCR Knowledge Colloquium Series \u2013 2.", bold: false },
  ], centerX, 5.98 * pptScaleY, 10.9 * pptScaleX, 0.31 * pptScaleY, 21 * pxPerPoint);

  const signatories = [
    { x: 2.7495, name: "Prof. ANURAG OHRI", role: ["CONVENOR", "SLCR", "IIT (BHU) VARANASI"], signature: signAnuragOhri },
    { x: 7.3715, name: "Dr. HARSIMRAN KAUR", role: ["ORGANIZING SECRETARY", "PI (SLCR)", "IIT (BHU) VARANASI"], signature: signHarsimranKaur },
    { x: 12.194, name: "Dr. RAHUL SINGH", role: ["ORGANIZING SECRETARY", "SLCR", "IIT (BHU) VARANASI"], signature: signRahulSingh },
  ];
  signatories.forEach(({ x, name, role, signature }) => {
    const sx = x * pptScaleX;
    const lineY = 8.021 * pptScaleY;

    if (signature && signature.naturalWidth && signature.naturalHeight) {
      const maxSigWidth = 2.5 * pptScaleX;
      const maxSigHeight = 0.62 * pptScaleY;
      const scale = Math.min(maxSigWidth / signature.naturalWidth, maxSigHeight / signature.naturalHeight);
      const sigW = signature.naturalWidth * scale;
      const sigH = signature.naturalHeight * scale;
      ctx.drawImage(signature, sx - sigW / 2, lineY - sigH - 4, sigW, sigH);
    }

    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo((x - 1.6245) * pptScaleX, lineY);
    ctx.lineTo((x + 1.6245) * pptScaleX, lineY);
    ctx.stroke();
    ctx.fillStyle = "#2a1b1b";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `700 ${15 * pxPerPoint}px Georgia, "Times New Roman", serif`;
    ctx.fillText(name, sx, 8.22 * pptScaleY);
    ctx.font = `400 ${13 * pxPerPoint}px Georgia, "Times New Roman", serif`;
    role.forEach((line, index) => ctx.fillText(line, sx, (8.42 + index * 0.18) * pptScaleY));
  });

  const idCenterX = (13.831 + 2.674 / 2) * pptScaleX;
  const idCenterY = (0.525 + 0.412 / 2) * pptScaleY;
  const badge = { x: 13.79 * pptScaleX, y: 0.505 * pptScaleY, width: 2.74 * pptScaleX, height: 0.455 * pptScaleY };
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(badge.x, badge.y, badge.width, badge.height, badge.height / 2);
  ctx.fillStyle = "#790f2b";
  ctx.fill();
  ctx.strokeStyle = "#d2a33e";
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();
  const maxIdWidth = 2.2 * pptScaleX;
  let idFontSize = 8 * pxPerPoint;
  ctx.fillStyle = "#f6e3b0";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `700 ${idFontSize}px Georgia, "Times New Roman", serif`;
  const idText = `Certificate No. : ${certificateNumber}`;
  while (ctx.measureText(idText).width > maxIdWidth && idFontSize > 6.5 * pxPerPoint) {
    idFontSize -= 0.25 * pxPerPoint;
    ctx.font = `700 ${idFontSize}px Georgia, "Times New Roman", serif`;
  }
  ctx.fillText(idText, idCenterX, idCenterY, maxIdWidth);

  if (qrImage) {
    const panel = { x: 14.22, y: 1.15, width: 1.9, height: 2.15 };
    const px = panel.x * pptScaleX;
    const py = panel.y * pptScaleY;
    const pw = panel.width * pptScaleX;
    const ph = panel.height * pptScaleY;
    ctx.save();
    ctx.fillStyle = "#fffdf7";
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 1.25 * pxPerPoint;
    ctx.fillRect(px, py, pw, ph);
    ctx.strokeRect(px, py, pw, ph);
    const qrSide = 1.55 * pptScaleX;
    ctx.drawImage(qrImage, (panel.x + (panel.width - 1.55) / 2) * pptScaleX, 1.24 * pptScaleY, qrSide, qrSide);
    ctx.fillStyle = PLUM;
    ctx.font = `700 ${8.5 * pxPerPoint}px Georgia, "Times New Roman", serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.fillText("Scan to Verify", (panel.x + panel.width / 2) * pptScaleX, 3.17 * pptScaleY);
    ctx.restore();
  }

  if (sample) {
    ctx.save();
    ctx.translate(CERT_WIDTH * 0.78, CERT_HEIGHT * 0.78);
    ctx.rotate(-Math.PI / 7);
    ctx.font = '900 42px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(123, 20, 37, 0.72)";
    ctx.strokeStyle = "rgba(196, 154, 58, 0.9)";
    ctx.lineWidth = 3;
    ctx.strokeText("SAMPLE", 0, 0);
    ctx.fillText("SAMPLE", 0, 0);
    ctx.restore();
  }
}
const SAMPLE_PARTICIPANT: ParticipantRecord = {
  emailHash: "0000000000000000000000000000000000000000000000000000000000000000",
  name: "Gaurav Kumar",
  institution: "IIT (BHU) Varanasi",
};

export function CertificateSamplePreview() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setReady(false);
    renderCertificate(canvas, SAMPLE_PARTICIPANT, true)
      .then(() => setReady(true))
      .catch((error) => console.error("Unable to render certificate sample preview.", error));
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="certificate-sample-canvas"
      style={{ visibility: ready ? "visible" : "hidden" }}
      aria-label="Illustrative sample certificate with the final certificate layout"
    />
  );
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
    renderCertificate(canvasRef.current, verified).finally(() => {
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
    if (rendering) await renderCertificate(canvasRef.current, verified);
    const imgData = canvasRef.current.toDataURL("image/jpeg", 0.96);
    const pdf = new jsPDF({
      orientation: "landscape",
      unit: "px",
      format: [CERT_WIDTH, CERT_HEIGHT],
      hotfixes: ["px_scaling"],
    });
    pdf.addImage(imgData, "JPEG", 0, 0, CERT_WIDTH, CERT_HEIGHT);
    pdf.save(getSafeFilename("pdf"));
    logCertificateDownload(verified, "pdf");
  }

  async function handleDownloadPng() {
    if (!verified || !canvasRef.current) return;
    if (rendering) await renderCertificate(canvasRef.current, verified);
    const url = canvasRef.current.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = getSafeFilename("png");
    link.click();
    logCertificateDownload(verified, "png");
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
              <small>Certificate No. {certificateNumberFor(verified)}</small>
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
