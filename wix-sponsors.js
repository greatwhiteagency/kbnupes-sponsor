// Helpers for the form-based sponsorship flow. No Wix API calls: payment, info and logo all happen on the Wix-hosted form.
import { TIER_FORM_URLS, ADDITIONAL_SUPPORT_FORM_URL, CHECK_PICKUP_FORM_URL } from "./wix-config.js";

const isSet = (url) => Boolean(url) && !String(url).startsWith("<");

// Public URL for a single-product card-payment form. `tier` is a key in
// TIER_FORM_URLS, or "additional-support" for ADDITIONAL_SUPPORT_FORM_URL.
// Returns null while the config value is still a placeholder.
export function formLink(tier) {
  const url = tier === "additional-support" ? ADDITIONAL_SUPPORT_FORM_URL : TIER_FORM_URLS[tier];
  return isSet(url) ? url : null;
}

export const formConfigured = (tier) => formLink(tier) !== null;

// Optional local preflight (nothing is uploaded): check a logo before using the form's upload field.
export const LOGO_SPECS = { minPx: 1000, types: ["image/png", "image/svg+xml"], maxBytes: 10 * 1024 * 1024 };
export async function checkSquareLogo(file) {
  if (!LOGO_SPECS.types.includes(file.type)) return "Logo must be a PNG or SVG.";
  if (file.size > LOGO_SPECS.maxBytes) return "Logo must be under 10 MB.";
  if (file.type === "image/svg+xml") {
    const m = (await file.text()).match(/viewBox\s*=\s*["']\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
    if (!m) return "SVG needs a viewBox so we can confirm it is square.";
    return Math.abs(m[1] - m[2]) / Math.max(m[1], m[2]) > 0.01 ? "Logo must be square (1:1)." : null;
  }
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error("Could not read that image.")); i.src = url; });
    if (img.naturalWidth !== img.naturalHeight) return `Logo must be square (1:1). Yours is ${img.naturalWidth}x${img.naturalHeight}.`;
    if (img.naturalWidth < LOGO_SPECS.minPx) return `Logo must be at least ${LOGO_SPECS.minPx}x${LOGO_SPECS.minPx}px. Yours is ${img.naturalWidth}px.`;
    return null;
  } finally { URL.revokeObjectURL(url); }
}

export const checkLink = () => (CHECK_PICKUP_FORM_URL.startsWith("<") ? null : CHECK_PICKUP_FORM_URL);
export const phoneOrNote = (p) => (p.startsWith("<") ? "(phone number to be added)" : p);
