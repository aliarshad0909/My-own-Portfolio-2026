# Site clarity audit — 2026-12-04

Read-only inspection completed before any edit. Baseline: `main` @ `02829a4`, clean tree
(except the `next dev`-generated `AGENTS.md`, which its own text asks to be committed).
Production build on that commit: **exit 0**. Measurements taken from `next start` on the
built output, not from the dev server.

## Baseline measurements

| Route | Served HTML | `<h1>` | `<h2>` | `notice--wide` |
|---|---|---|---|---|
| `/` | 82.9 KB | 1 | 8 | 0 |
| `/services` | 113.6 KB | 1 | 7 | 0 |
| `/services/gpu-compute` | 123.7 KB | 1 | 12 | 2 |
| `/services/product-sourcing` | 130.0 KB | 1 | 9 | 2 |
| `/creator-library` | 176.6 KB | 1 | 6 | 2 |
| `/services/creative-production` | 201.1 KB | 1 | 16 | 5 |
| `/services/web-development` | 145.2 KB | 1 | 14 | 0 |

Exactly one `<h1>` per route across the sample. Heading order is already logical.

## Page families

Static pages (`/`, `/about`, `/experience`, `/contact`, `/services`, `/work`,
`/case-studies`, `/blog`, `/products`, `/resources`, `/tools`, `/locations`,
`/industries`, `/games`, `/privacy`, `/project-planner`, `/studio-network`,
`/creator-library`, `/demo-scenarios`) plus these dynamic families, each rendered by one
template and validated programmatically rather than read page by page:

- `app/services/[hub]` → `ServiceHubView` (8 hubs, `layoutVariant` switch)
- `app/services/[hub]/[spoke]` → `ServiceSpokeView`
- `app/services/product-sourcing/[section]` (9 guides)
- `app/services/product-sourcing/catalog/[slug]` (1,436 models; 907 indexed, 529 `noindex`)
- `app/creator-library/[slug]`, `app/resources/[slug]`, `app/products/[slug]`
- `app/case-studies/[slug]`, `app/work/[slug]`, `app/blog/[slug]`
- `app/locations/[state]`, `app/locations/[state]/[city]`, `app/demo-scenarios/[slug]`
- `app/industries/[slug]`, `app/games/[slug]`

## Counts verified against source data

All claimed numbers are accurate; none were changed.

- `APPROVED_PUBLIC_VIDEOS.length` = **13** (8 authorized + 5 studio)
- `SOURCING_CATALOG_STATS.totalUniqueProducts` = **1,436**
- `CREATOR_LIBRARY_STATS` = **46** packages / **508** SFX
- `CREATIVE_AUDIO_SAMPLES` = **3**, `CREATIVE_DEMOS` = **4**

## High-priority issues

**P0-1 — Contradictory taxonomy on one page.** `app/services/page.tsx:202` says
"Five studio areas"; `:259` says "all six studio pillars". Both numbers are literally
correct — `SERVICE_FUNNELS` has 5 entries, `SERVICES` has 6 — but they are presented as
two competing names for the studio's service list. `public/llms.txt` already commits to
the five-funnel taxonomy ("five focused areas", "Five Customer Funnels"), so the funnels
are authoritative and the 6-item list is a delivery reference, not a taxonomy. Both
numbers are also hardcoded as English words and will drift again.

**P0-2 — The corridor promises a control that is absent.** `CorridorTunnelShowcase`
server-renders "Press start, walk it once, and the page hands control straight back to
you." `CorridorTunnelDemo` gates the interaction on `min-width: 768px` **and** WebGL
**and** no `prefers-reduced-motion`. On any phone, any reduced-motion visitor and any
WebGL-less browser the copy promises a start control that is deliberately not rendered.
This reproduces the live review exactly.

**P0-3 — The launch button flashes and vanishes.** `support` starts as `"checking"`,
which falls through to the interactive branch, so **"Enter the corridor" is in the
server HTML on every device**. A `useEffect` then flips mobile/reduced-motion/no-WebGL
visitors to `"unavailable"` and removes the button. Mobile users see a real button appear
and disappear, and the stage swaps content after hydration.

**P1-1 — Both quote-led funnels open on a disclaimer.** `/services/gpu-compute` and
`/services/product-sourcing` each place an alert-icon `notice--wide` boundary block
immediately after the hero — the second thing on the page, ahead of any workload,
outcome or proof. The content is accurate and must stay; its position and visual weight
are the problem.

**P1-2 — GPU page leads with documentation, not workloads.** Section order is
guides → environment visuals → how bookings work → **workloads** (4th) → hardware
parameters → fit check. The brief's requirement is workloads and the quote path first.

**P1-3 — Creative Production states one provenance policy four times.** On top of a
per-clip badge and a per-clip provenance line (both correct and kept), the page repeats
the same global claim at four separate points, including a full count recital
("Eight … plus five … (13 clips total) … Three … four …"). 5 `notice--wide` blocks on
one 201 KB page.

**P1-4 — Three competing hero CTAs on sourcing.** Primary / secondary / PDF download all
sit at the same level, so there is no clear single next action.

**P2-1 — The media count recital repeats across spoke FAQs.** `service-spokes-b.ts`
(lines 61, 116, 220) and `service-hubs.ts:510` each recite the same 8/5/3/4 breakdown.
These are on different pages so the harm is lower, and they are genuine SEO FAQ content;
they should be shortened per page rather than deleted.

## Checked and found healthy — no change planned

- **Generic AI filler: largely absent.** A site-wide scan for the usual markers
  ("in today's world", "cutting-edge", "game-changing", "unlock", "synergy", "holistic")
  returns 6 hits, of which 4 are accurate technical prose ("seamless 6-second rotation
  loop"). This site does not have a filler problem and I am not inventing one.
- **One `<h1>` per page** across the sampled routes.
- **`#service-funnels`** — the hero's secondary CTA target exists
  (`ServiceShowcaseHome.tsx:88`). Not broken.
- **`GpuNodeVisual3D`** is pure CSS perspective, ~2 KB, no Three.js. Not a bundle risk.
- **`llms.txt`** already matches the five-funnel taxonomy.
- **Hero** already has exactly one primary and one secondary CTA.

## Planned changes

1. Resolve P0-1: one taxonomy, counts derived from `.length`, the 6-item list renamed to
   what it actually is (a delivery-responsibility reference).
2. Resolve P0-2 / P0-3: the demo component owns the interaction promise; render the
   static presentation until support is confirmed, so nothing appears then disappears.
3. Shorten the two opening boundary notices to one plain sentence each, with the full
   detail kept verbatim in an adjacent `<details>` disclosure.
4. Reorder the GPU page so workloads and the quote path lead.
5. Collapse the duplicated Creative Production provenance statements to one, keeping
   every per-clip label, credit and caption untouched.
6. Demote the sourcing PDF download to a tertiary text link.
7. Trim the repeated count recitals in spoke FAQs to one short, page-relevant sentence.

## Explicitly out of scope / not done

- No form handler, validation, email integration, env var or secret was read or touched.
- No test enquiry submitted.
- No route added, removed or renamed; no redirect, canonical or `noindex` decision changed.
- No blog post added or renamed. Section 6 of the brief permits new posts only where
  genuinely distinct; four were published on 2026-12-03 and nothing further is warranted.
- No new dependency, font, image or 3D asset.

---

# Results (measured after implementation)

## Alert-styled notices removed from the first screen

`notice--wide` blocks counted in the served HTML, before → after:

| Route | Before | After |
|---|---|---|
| `/services/gpu-compute` | 2 | **0** |
| `/services/product-sourcing` | 2 | **0** |
| `/creator-library` | 2 | **0** |

Each became one plain `.scope-line` plus a `<details>` holding the original
wording verbatim. No limit, credit or licence statement was deleted.

A correction to the audit above: `/services/creative-production` appeared to carry
5 notices. Only **3** actually render — the other two are the same nodes serialized
again in the RSC flight payload, which the naive grep also matched. Of the three,
the page-level scope notice and the notice beside the player genuinely overlapped;
the scope notice now carries only the claim nothing else on the page makes.

## Corridor — tested, not assumed

Driven through CDP against the production build at three configurations.

| Check | 390×844 mobile | 1440×900 reduced-motion | 1440×900 desktop |
|---|---|---|---|
| "Enter the corridor" present | no | no | **yes** |
| "Press start" copy present | **no** | — | **no** |
| Static fallback caption | yes | yes | — |
| `<canvas>` count | 0 | 0 | 0 → **1** after start |
| Horizontal overflow | **0 px** | — | — |
| Button keyboard-focusable | — | — | **yes** |
| Controls once running | — | — | `Pause`, `Exit demo` |
| `aria-valuenow` while walking | — | — | **33** (advancing) |
| Exit returns to launch state | — | — | **yes**, canvas back to 0 |

Server HTML now contains `Enter the corridor` **0** times and `Press start` **0**
times, so the control can no longer appear on a phone and then be removed.

**3D runtime gating, measured:** before the click, 10 JS resources, largest 224 KB,
nothing above 400 KB. After the click, 12 resources including the 907 KB three.js
chunk. The 3D runtime is fetched on intent and at no other time.

## Responsive sweep

Seven routes × 390 / 820 / 1440:

- Horizontal overflow: **0 px on all 21 combinations**
- Exactly **one `<h1>`** on all 21
- JavaScript exceptions: **none**

Mobile tap targets were measured rather than assumed. Most sub-24px hits are links
inline in prose, which WCAG 2.5.8 exempts. Two were not: rows in
`.funnel-card__links` (17 px, 6 px gap) and the wrapped `.site-footer__explore` row
(22 px, 6.4 px row gap). Both now reach 40 px / 36 px below 767px only; desktop
spacing is unchanged.

## Checks

| Check | Result |
|---|---|
| `tsc --noEmit` | clean |
| `npm test` | **167 / 167 pass**, 0 fail |
| `npm run seo:audit` | **AUDIT PASSED**, 997 indexable routes (unchanged) |
| `npm run build` | **Compiled successfully** |

Route counts, sitemap size, canonical and `noindex` decisions are all unchanged.

## Not deployed

Per the brief's release boundary, work stopped before merge, push and deploy.
Branch `feature/site-clarity-pass`, built and verified locally only.
