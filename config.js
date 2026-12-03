// Krimson Cheer sponsorship checkout config. Nothing here is secret:
// the client ID is a public Wix Headless identifier (visitor-level only).
export const WIX_CLIENT_ID = "c4ead082-7114-4012-b2d6-dabc15572426"; // OAuth app "KB Nupes Sponsor Page" on the KB Nupes site
export const EVENT_SLUG = "krimson-cheer-sponsorships";                 // Wix event "Krimson Cheer Sponsorships" (id 44fc21f1-f392-4cda-8f37-b3a94ee80082)
export const EVENT_PAGE = "https://www.kbnupes.com/event-details/krimson-cheer-sponsorships"; // fallback if the API is unreachable
export const SITE_URL = "https://sponsor.kbnupes.com/";

// Each tile maps to its own Wix event ticket on kbnupes.com.
export const TIERS = [
  { id: "community-supporter", name: "Community Supporter", price: 500, ticketId: "2891f742-8320-4c99-8ee5-916ee1e176aa", benefits: ["2 event tickets", "Logo on Step and Repeat banner"] },
  { id: "holiday-sponsor", name: "Holiday Sponsor", price: 1000, ticketId: "fc0b3fd7-75bb-4cd2-be52-8eabb2cdf1d4", benefits: ["4 tickets", "Logo on Step and Repeat banner", "Logo in social media promos"] },
  { id: "krimson-sponsor", name: "Krimson Sponsor", price: 2500, ticketId: "0d9a3376-371b-4f1f-ac80-c43cdc39cbf3", benefits: ["Reserved sponsor booth for 8", "Logo on event screens and banner", "Social media post", "Live acknowledgment"] },
  { id: "presenting-sponsor", name: "Presenting Sponsor", price: 5000, ticketId: "ea850a27-0a3e-413c-a4cd-f4c3794b3938", benefits: ["Exclusive VIP section", "20 tickets", "Top logo placement on banner and screens", "Dedicated social post", "Live recognition throughout the event"] },
];
// "Other amount" = Wix pay-what-you-want ticket, minimum $25.
export const OTHER = { id: "additional-support", name: "Additional Support", min: 25, max: 100000, ticketId: "72e00117-11d8-40e6-94b5-77a33299709b" };

export const CHECK_PICKUP_FORM_URL = "https://greatwhiteagency.wixforms.com/f/7534075623342343216";
export const EVENTBRITE_URL = "https://www.eventbrite.com/e/krimson-cheer-memphis-premier-holiday-experience-presented-by-ka-tickets-2004411223928";
export const NOTE = "VIP seating and recognition are confirmed with the organizer.";
