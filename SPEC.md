# dokumen-id — Indonesian document utilities

**Type:** utility / traffic project
**Primary metric:** monthly active users and search rankings.
**Status:** v1 built — NIK decoder + explainer. Not yet deployed.

---

## The idea

A set of free, instant, client-side tools for Indonesian documents:

1. **NIK decoder** — paste a 16-digit NIK, see the birth date, gender and
   region it encodes, with an explanation of *how* it encodes them.
2. **Plate region lookup** — enter a plate, get the region. Browse all codes.
3. **Expiry checker** — enter a SIM / STNK / KIR date, see status and how long
   is left, with what each document actually governs.

## Why this one

**You already own the data.** The NIK arithmetic, the regional gazetteer and
`_PLATE_REGIONS` (58 codes) all exist in `computervision-api-system`. This is
extraction, not research.

**There is real search demand.** Queries like *cek NIK*, *arti nomor NIK*,
*kode plat nomor daerah* have steady volume in Indonesia and the existing
results are mostly ad-choked content farms with poor UX.

**It costs nothing to run.** Everything computes in the browser. Static hosting,
no server, no database, $0/month at any traffic level.

**It is privacy-safe by construction, and that is the marketing.** A NIK is
sensitive. Every competitor posts it to a server. Yours never leaves the tab —
say so prominently, prove it by having no network calls at all, and let people
verify in devtools. That is a genuine differentiator and it is consistent with
everything else you publish.

## Non-negotiable constraints

- **Zero network requests on the tools themselves.** No analytics beacon fires
  before a computation, no server round-trip, ever. If you add analytics, use
  something cookieless and page-level only, and disclose it.
- **Never store, log, or transmit a NIK.** Not to your server, not to an
  analytics provider, not in a URL query string.
- **This is not verification.** The tool decodes structure; it cannot say
  whether a NIK belongs to a real person. Say that clearly or you will mislead
  people into treating it as identity confirmation.

## Build

Next.js static export, Tailwind, no backend. Indonesian-language first —
English second if at all. That is where the search volume is and where the
competition is weakest.

Each tool gets its own route and its own explainer page: the explanation is
what ranks, the tool is what gets shared.

## Monetisation — deliberately not yet

No ads. Putting AdSense on a site with no keyword research, no distribution
plan and no evidence anyone wants the tool is how you learn nothing and pay
hosting for the privilege.

Earn the traffic first. If it arrives, monetisation is a decision to make then,
with real numbers to make it on. Ads as a portfolio claim belong to a separate
project built for that purpose from the start.

## What to report on the portfolio

Monthly active users, search position for target queries, and total lifetime
users. Traffic is the claim; there is no revenue claim to make.

## Definition of done for v1

One tool (NIK decoder), one explainer page, deployed, submitted to Search
Console. Ship that before building tools 2 and 3.
