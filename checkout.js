// Visitor-level Wix calls: mint an anonymous token, reserve the chosen sponsorship
// ticket, then get a redirect URL to the Wix event checkout on www.kbnupes.com.
// Card entry happens only on Wix's checkout; nothing sensitive touches this page.
import { WIX_CLIENT_ID, EVENT_SLUG, SITE_URL } from "./config.js";
const API = "https://www.wixapis.com";

async function post(path, body, token) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = token;
  const r = await fetch(API + path, { method: "POST", headers, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error((j && (j.message || (j.details && JSON.stringify(j.details)))) || `HTTP ${r.status}`);
  return j;
}

export async function startCheckout({ ticketId, guestPrice }) {
  const tok = await post("/oauth2/token", { clientId: WIX_CLIENT_ID, grantType: "anonymous" });
  const token = tok.access_token;
  const ticket = { ticketDefinitionId: ticketId, quantity: 1 };
  if (guestPrice) ticket.ticketInfo = { guestPrice };
  const res = await post("/events/v1/ticket-reservations", { ticketReservation: { tickets: [ticket] } }, token);
  const reservationId = res.ticketReservation.id;
  const sess = await post("/headless/v1/redirect-session", {
    eventsCheckout: { eventSlug: EVENT_SLUG, reservationId },
    callbacks: { postFlowUrl: SITE_URL, thankYouPageUrl: SITE_URL + "thanks.html" },
    preferences: { useGenericWixPages: false },
  }, token);
  return { url: sess.redirectSession.fullUrl, reservation: res.ticketReservation };
}
