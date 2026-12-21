# SEO parity notes for a future headless cutover

This folder is a hidden design preview. Every HTML page here sends `noindex, nofollow`. Nothing in the repo root links to `/preview/`.

The preview copies the live document title, meta description, Open Graph title, Open Graph description, and `og:image` for the two pages it rebuilds. Canonicals on those preview pages point at the live URLs, so a crawler that ignores `noindex` still treats `kbnupes.com` as the source of record.

Cutover plan: keep the live paths below. When the new front end replaces Wix Studio, serve it on these same URLs. If a slug has to change, 301 the old URL to the new one. Do not invent a parallel URL set. Keep the title, meta description, and `og:image` unless the page’s content actually changes. Wix stays underneath for event ticket checkout, members, pricing plans, and payments. Eventbrite stays the Krimson Cheer ticket host. `https://sponsor.kbnupes.com/` stays the sponsor checkout.

Captured from the live site on December 5, 2026.

## Pages

### https://www.kbnupes.com/

- Title: Kappa Beta Nupes | University of Memphis Kappas
- Meta description: Connect with the Kappa Beta Nupes of the University of Memphis. Explore Kappa Beta Alumni events, news, and ways to support the chapter’s legacy.
- og:image: https://static.wixstatic.com/media/01a510_73731bbbc9fb4e4aa4ab99673602b279~mv2.png/v1/fill/w_1200,h_628,al_c/01a510_73731bbbc9fb4e4aa4ab99673602b279~mv2.png
- Canonical: https://www.kbnupes.com
- og:site_name: KB Nupes
- Plan: This becomes the new homepage at the same URL. Preview mirror: `/preview/` (noindex). Preserve the title, description, and og:image. 301 only if the host ever drops `www`.

### https://www.kbnupes.com/krimsoncheer

- Title: Krimson Cheer Event Gallery | Kappa Beta Alumni Association
- Meta description: View photos from Krimson Cheer, the signature holiday event hosted by the Kappa Beta Alumni Association supporting scholarships and community programs.
- og:image: https://static.wixstatic.com/media/01a510_55ae31585f6045bfa22a6f8f33be2489~mv2.jpg/v1/fill/w_1508,h_849,al_c/01a510_55ae31585f6045bfa22a6f8f33be2489~mv2.jpg
- Canonical: https://www.kbnupes.com/krimsoncheer
- Plan: Keep this path. The preview lives at `/preview/krimson-cheer/` only so it does not collide with the live slug. On cutover, serve the new page at `/krimsoncheer` and 301 `/preview/krimson-cheer/` to it (or remove the preview). Tickets stay on Eventbrite event `2004411223928`: https://www.eventbrite.com/e/krimson-cheer-memphis-premier-holiday-experience-presented-by-ka-tickets-2004411223928

### https://www.kbnupes.com/nuperow

- Title: Nupe Row + The Kickback | Ultimate Southern Heritage Classic Tailgate
- Meta description: Experience Nupe Row + The Kickback, the ultimate Southern Heritage Classic tailgate in Memphis featuring live music, food, vendors, reserved parking, and community. Join the waitlist today.
- og:image: https://static.wixstatic.com/media/01a510_dd326f1bbff244d996e0913ea61cfedb~mv2.jpg/v1/fill/w_1464,h_732,al_c/01a510_dd326f1bbff244d996e0913ea61cfedb~mv2.jpg
- Canonical: https://www.kbnupes.com/nuperow
- Preview path: `/preview/nuperow/`
- Preview title: Nupe Row + The Kickback | Ultimate Southern Heritage Classic Tailgate
- Preview meta description: same string as live
- Preview og:title: same string as live
- Preview og:description: same string as live
- Preview og:image: same URL as live
- Plan: Keep `/nuperow`. The preview mirrors that slug under `/preview/nuperow/`. On cutover, serve this page at `/nuperow`.
- Headless wiring: Buy parking passes → `https://www.kbnupes.com/event-details/nupe-row-v-parking`. Join the waitlist → `https://www.kbnupes.com/event-details/nupe-row-the-kickback-waitlist`. Become a sponsor → `tel:+19012404367` (the live page’s sponsor control). Member login stays on Wix.

### https://www.kbnupes.com/event-list

- Title: Events | KB Nupes
- Meta description: Explore upcoming Kappa Beta Alumni events, reunions, and community programs. Stay connected with the Kappa Beta Nupes and support the University of Memphis chapter.
- og:image: https://static.wixstatic.com/media/01a510_840ab8fd771a42b3888578b420e2397b%7Emv2.png/v1/fit/w_2500,h_1330,al_c/01a510_840ab8fd771a42b3888578b420e2397b%7Emv2.png
- Canonical: https://www.kbnupes.com/event-list
- Preview path: `/preview/event-list/`
- Preview title, meta description, og:title, og:description, og:image: same as live
- Plan: Keep `/event-list`. The preview mirrors that slug. Ticket and registration controls stay on Wix until events are headless.
- Headless wiring: Nupe Row V Parking details → `https://www.kbnupes.com/event-details/nupe-row-v-parking`. Live list and waitlist → `https://www.kbnupes.com/event-list` and `https://www.kbnupes.com/event-details/nupe-row-the-kickback-waitlist`. Krimson Cheer tickets → Eventbrite `2004411223928`. Member “My events” → `https://www.kbnupes.com/members-area/my/events`.
- Open question: the live list shows only Nupe Row V Parking. The preview also lists Krimson Cheer, labeled as not yet on the live list, because the homepage and `/krimsoncheer` publish it.

### https://www.kbnupes.com/pay-by-check

- Title: Pay by Check | KB Nupes
- Meta description: none published
- og:title: Pay by Check | Krimson Cheer | Kappa Beta Alumni Association
- og:description: none published
- og:image: https://static.wixstatic.com/media/01a510_48a15c807d3845b4ae53466f8e8326f7~mv2.png/v1/fill/w_1200,h_630,al_c/01a510_48a15c807d3845b4ae53466f8e8326f7~mv2.png
- Canonical: https://www.kbnupes.com/pay-by-check
- Plan: Keep the URL. It is the check-pickup form and should stay on Wix (or a 301 to wherever that form moves). The title and og:title do not match; preserve both strings until someone writes a real description. Not in the XML sitemap, but it returns 200.

### https://www.kbnupes.com/pricing-plans/list

- Title: Plans & Pricing | KB Nupes
- Meta description: none published
- og:image: https://static.wixstatic.com/media/01a510_840ab8fd771a42b3888578b420e2397b%7Emv2.png/v1/fit/w_2500,h_1330,al_c/01a510_840ab8fd771a42b3888578b420e2397b%7Emv2.png
- Canonical: https://www.kbnupes.com/pricing-plans/list
- Preview path: `/preview/pricing-plans/list/`
- Preview title: Plans & Pricing | KB Nupes
- Preview meta description: omitted, matching live (none published)
- Preview og:title: Plans & Pricing | KB Nupes
- Preview og:description: omitted, matching live
- Preview og:image: same URL as live
- Plan: Keep `/pricing-plans/list`. The preview mirrors that slug. Do not replace plan checkout with a static page.
- Headless wiring: every Buy now button → `https://www.kbnupes.com/pricing-plans/list`. Wallet → `https://www.kbnupes.com/members-area/my/my-wallet`.
- Open question: the live page publishes no meta description and no og:description. The Best Value badge sits on Krimson Donor in this preview; the live DOM order is ambiguous and an earlier read placed that badge on the $50 plan.

### https://www.kbnupes.com/event-details/nupe-row-v-parking

- Title: Nupe Row V Parking | KB Nupes
- Meta description: Nupe Row V is back! Secure your reserved parking for the 2026 Southern Heritage Classic. Spaces are limited, so grab yours before they're gone.
- og:image: https://static.wixstatic.com/media/01a510_c02ac5cfb57f4e4792601866fddfe36b~mv2.jpg/v1/fill/w_1536,h_1536,al_c,q_90/01a510_c02ac5cfb57f4e4792601866fddfe36b~mv2.jpg
- Canonical: https://www.kbnupes.com/event-details/nupe-row-v-parking
- Plan: Keep the Wix event URL. The live header item “Nupe Row” points here. This preview’s header “Nupe Row” points at `/nuperow` (the story page); the parking button still uses this URL. On cutover, either keep the header pointing at this event or 301 a dedicated nav target. Do not drop the event URL.

### https://www.kbnupes.com/event-details/nupe-row-the-kickback-waitlist

- Title: Nupe Row + The Kickback (Waitlist) | KB Nupes
- Meta description: Demand is high every year. Sign up today and receive priority notification before parking reservations open to the public.
- og:image: same Nupe Row parking image as above (`01a510_c02ac5cfb57f4e4792601866fddfe36b`)
- Canonical: https://www.kbnupes.com/event-details/nupe-row-the-kickback-waitlist
- Plan: Keep the URL. Wix event registration. At capture time the page said registration is closed.

### https://www.kbnupes.com/blank

- Title: Contact Us | KB Nupes
- Meta description: none published
- og:image: same default `01a510_840ab8fd771a42b3888578b420e2397b` image used by Events and Plans
- Canonical: https://www.kbnupes.com/blank
- Preview path: `/preview/blank/`
- Preview title: Contact Us | KB Nupes
- Preview meta description: omitted, matching live (none published)
- Preview og:title: Contact Us | KB Nupes
- Preview og:description: omitted, matching live
- Preview og:image: same URL as live
- Plan: Keep `/blank` until a real contact slug exists, then 301 `/blank` to it. The preview uses the live slug so parity can be checked.
- Headless wiring: Submit goes to `https://www.kbnupes.com/blank`. The preview does not store messages. The live footer Accessibility Statement still points at `/`, not a real statement.

### https://www.kbnupes.com/blank-2

- Title: Copy of Privacy policy | KB Nupes
- Meta description: none published
- og:image: same default `01a510_840ab8fd771a42b3888578b420e2397b` image
- Canonical: https://www.kbnupes.com/blank-2
- Preview path: `/preview/blank-2/`
- Preview title: Copy of Privacy policy | KB Nupes
- Preview meta description: omitted, matching live (none published)
- Preview og:title: Copy of Privacy policy | KB Nupes
- Preview og:description: omitted, matching live
- Preview og:image: same URL as live
- Plan: The published text is a Wix template, not a Kappa Beta policy. The preview keeps that title and text so the strings match. Write a real policy at cutover. The live footer Privacy Policy link points at `/`, not `/blank-2`. 301 `/blank-2` only if something external links to it.
- Open question: should the cutover keep the awkward live title “Copy of Privacy policy | KB Nupes”, or replace it once a real policy exists?

### Member area (Wix, keep as-is)

These are the live header destinations. They are not in the pages sitemap. Leave them on Wix and do not 301 them at a marketing-site cutover.

- https://www.kbnupes.com/members-area/my/my-account
- https://www.kbnupes.com/members-area/my/profile
- https://www.kbnupes.com/members-area/my/events
- https://www.kbnupes.com/members-area/my/my-wallet

### Paths that 404 today

`/about`, `/contact`, `/gallery`, `/membership`, `/donate`, `/subscribe` all return Wix’s “404 Error: Page Not Found” with no description and no canonical. Do not invent SEO for them. There is no separate About page; the chapter story is on the homepage.

### Sitemap index

https://www.kbnupes.com/sitemap.xml lists:

- https://www.kbnupes.com/pages-sitemap.xml (`/`, `/krimsoncheer`, `/event-list`, `/nuperow`, `/blank`, `/blank-2`)
- https://www.kbnupes.com/event-pages-sitemap.xml (the two Nupe Row event URLs)
- https://www.kbnupes.com/pricing-plans-sitemap.xml (`/pricing-plans/list`)
- https://www.kbnupes.com/member-profiles_p_first-chunk-sitemap.xml (empty at capture)

On cutover, publish one sitemap that still lists the preserved URLs. Do not list `/preview/`.

## What this preview does not copy

- Header and mobile-menu social icons on the live site point at default Wix accounts (`instagram.com/wix`, `facebook.com/WixStudio`, and the same pattern for X, LinkedIn, YouTube, and TikTok). Those are not KB. The real accounts used here are https://www.instagram.com/kb_nupes/?hl=en and https://www.instagram.com/krimson_cheer_kappabeta/.
- Hidden Wix template copy on the homepage (track-and-field records, “Usain Bolt”, “Move like a champ”) is leftover theme content and is not part of the chapter story.
- The old 2025 Eventbrite listing `1956650477249` is still linked from a hidden “Buy Now” on the live homepage. This preview uses only the 2026 event `2004411223928`.

## Logos and links that could not be taken whole

Sponsor marks are separate files in `/preview/assets/logos/`, driven by `/preview/data/sponsors.json`. Business tiles open in a new tab. Kevin Woods and Andre Dean are full-name wordmarks and are not links. Reference graphic was not sliced.

| Sponsor | Linked | Logo source |
| --- | --- | --- |
| Cannon Chiropractic | https://www.cannonchiropractic.com/ | Official white logo from the Cannon site (`CannonChiropractic_LOGO_White` on their CDN). |
| Allstate · Realis Sanders Agency | https://agents.allstate.com/realis-sanders-memphis-tn.html | Official Allstate wordmark and Good Hands icon extracted from allstate.com. The agent page returned HTTP 403 to a direct fetch, so there is no separate “Realis Sanders Agency” logo file. The agency name is the tile label. |
| ServiceMaster Clean | https://www.servicemasterclean.com/servicemaster-facilities-maintenance/ | National ServiceMaster logo from `servicemaster.com/wp-content/uploads/2021/04/ServiceMaster-Logo.svg`. The Memphis franchise page (W. Troy Watson, President/CEO, ServiceMaster Facilities Maintenance) returned HTTP 403, so a franchise-specific lockup was not downloaded. The tile name says ServiceMaster Clean. |
| Great White Agency | https://greatwhiteagency.com/ | Official GW mark from greatwhiteagency.com (`01a510_10c0612f617f45c995cd87da6b4f37fb` on static.wixstatic.com). |
| Downtown Memphis Commission | https://www.downtownmemphis.com/ | Official horizontal logo SVG linked from downtownmemphis.com (`https://ctycms.com/tn-memphis/dmc-logo-h-rgb.svg`). |
| Express Towing & Recovery | https://901expresstowing.com/ | Official logo from `901expresstowing.com/wp-content/uploads/2025/05/Logo-scaled.png`. The site is real and lists 901-244-6318, Memphis. |
| Kevin Woods | not linked | No public logo found. |
| Andre Dean | not linked | No public logo found. |
| The Rollover Company | https://www.rollovercompany.com/ | Approved horizontal logo, cream on transparent. |
| Drs. Joris & Tracie Ray | not linked | Provided gold and crimson logo. Black background removed. Individuals, not a link. |
| CGI Entertainment | https://cgientertainment.com/ | Provided cream logo on transparent. |
| Freedmen's Financial Group | not linked | Provided shield-and-key logo. Recolored cream on transparent; tagline dropped. Site did not return 200, so the tile is not a link. |
| Groovy Greyhound Coffee & Creamery | https://groovygreyhoundcc.com/ | Provided mark, recolored cream on transparent. |
| Oteka Technologies | https://otekatech.com/ | Official color lockup SVG from otekatech.com (`logo_Oteka.svg`), matching the provided mark. Recolored cream `#FBF6EC` on transparent. |

Sponsor marks are cream `#FBF6EC` on the dark grid. Color originals were recolored without changing the lettering.

## Design reference that did not resolve

`https://capofmemphis.com` (and `www`, plus `capomemphis.com`) does not resolve: DNS returns NXDOMAIN. The density target was taken from that request anyway: no empty color bands, no floating buttons, photography and type packed edge to edge, two-up grids on a phone and three-to-four on a desktop.
