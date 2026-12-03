// Krimson Cheer sponsor page config. Nothing here is secret.
// Event facts (confirmed by Web Master and the live /krimsoncheer page):
export const EVENT = {
  name: "Krimson Cheer",
  when: "Saturday, December 26, 2026, 8 PM to 1 AM (Central)",
  where: "Central Station, Memphis",
  eventbriteUrl: "https://www.eventbrite.com/e/krimson-cheer-memphis-premier-holiday-experience-presented-by-ka-tickets-2004411223928",
  pageUrl: "https://www.kbnupes.com/krimsoncheer",
};

export const LEGAL_ENTITY = "Kappa Beta Chapter Alumni (Kappa Beta Alumni Association)";

// PROPOSAL (not confirmed, not shown on the public page): logo deadline so printing can finish before Dec 26.
export const LOGO_DEADLINE = "December 12, 2026 (proposed)";

// Card-payment forms on the KB Nupes site (siteId b7ef7f18-46c5-4c43-a741-a4aa580ea322).
// Wix Payments payouts go to the connected KB Nupes account (legal merchant: Kappa Beta Chapter Alumni).
// One single-product form per package, plus a separate Additional Support form, so a
// sponsor can pay for exactly one option. Public standalone URLs (drafts; the branded
// page itself is not published). The earlier combined Form A is not linked from this page.
export const TIER_FORM_URLS = {
  "community-supporter": "https://greatwhiteagency.wixforms.com/f/7534086480998695998",
  "holiday-sponsor": "https://greatwhiteagency.wixforms.com/f/7534086526863410232",
  "krimson-sponsor": "https://greatwhiteagency.wixforms.com/f/7534088867675112498",
  "presenting-sponsor": "https://greatwhiteagency.wixforms.com/f/7534088891918189618",
};
export const TIER_FORM_IDS = {
  "community-supporter": "96a7e713-d30d-4e3b-9244-bed779e0214d",
  "holiday-sponsor": "155a0689-2c9b-4ab6-86aa-b0890bb1a5bc",
  "krimson-sponsor": "71a7da5b-c783-4678-9357-a410d436bb5f",
  "presenting-sponsor": "9ffaf05f-c704-424d-bce9-cd2d70c0b7aa",
};
export const ADDITIONAL_SUPPORT_FORM_URL = "https://greatwhiteagency.wixforms.com/f/7534088906417898528";
export const ADDITIONAL_SUPPORT_FORM_ID = "7cbe16bf-49a1-49e0-b158-93909c5cf3d7";

// Form B: pay-by-check pickup (no payment step). No checks online, no mail-in.
// Staff alert is a Wix form notification email to info@greatwhiteagency.com
// (email chosen over texts for now). Phone numbers below are staff-only and are
// not shown on the page; leave placeholders until Marvin provides them.
export const CHECK_PICKUP_FORM_URL = "https://greatwhiteagency.wixforms.com/f/7534075623342343216";
export const CHECK_PICKUP_FORM_ID = "5a33f2d3-97af-4e76-9d0f-f4270e21dead";
export const CHECK_CONTACT_PHONE_MARVIN = "<CHECK_CONTACT_PHONE_MARVIN>";
export const CHECK_CONTACT_PHONE_KEVIN = "<CHECK_CONTACT_PHONE_KEVIN>";
