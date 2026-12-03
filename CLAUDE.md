# BizMeUp Website: Project Brief for Claude Code (v2, design locked)

Read this whole file before writing any code. It is the source of truth for the build.

**The homepage design is final and locked.** It was approved as "Homepage, desktop: orange hero". Its exact markup and inline styles are in `homepage-design-reference.html` (included alongside this brief). Treat that file as the visual reference for every colour, size, spacing, rotation and piece of copy. It is a design file, not production code: rebuild it properly in the stack below, but do not change the layout, section order, colours, type, copy or visual details. If anything here conflicts with the reference file, the reference file wins, except for the approved changes in Section 0, which override both. If you think something should change, flag it at a checkpoint and wait. Never "improve" the design on your own.

---

## 0. Approved changes since the design lock

The client approved these changes during the build. They override the rest of this brief and `homepage-design-reference.html` wherever the two disagree.

- **Location (3 December 2026):** BizMeUp is in Lucknow, India. Wherever this brief says Mohali / Chandigarh, read Lucknow.
- **Section colours (October 2026):** Hero cream; Stat bar split cream over white on desktop (the seam runs through the tiles' midline; all cream below 1024px); Manifesto white (#FFFFFF); Founder cream (no divider lines above or below it: the colour changes divide it from the Manifesto and Services); Services white; Case Files blue; Reels fan cream (CTA "See our social work" sits under the fan's arrows); Process mustard with espresso text; Testimonials cream with a soft wash; Audit CTA orange-deep #B4472C with white heading, text and outline button (Button variant `outline-light`), plus a soft mustard glow (darkened from bright orange so white text meets contrast, audit finding 4, October 2026); Footer dark #191919. The hero spotlight veil is cream. theme-color is #FDF6EC.
- **Process is animated (October 2026):** four custom illustrations on cream sticker circles (Spot: magnifier finds a shop; Plan: checklist and pencil; Build: page assembles in a browser; Blow up: rocket launch) above a numbered track. The sticker circles have a soft shadow and no border (the espresso outline was removed October 2026 to match the rest of the site). Desktop: the track fills left to right scrubbed by scroll and each step lights up as it is reached, then keeps a small idle loop (paused off screen). Below 1024px the steps form a vertical timeline: a rail on the left joins nodes 1 to 4 (each node level with its sticker's centre), sticker and copy sit to the right, and each step lights up and fills its rail segment downward as it scrolls in. No-JS and reduced motion show the finished state. This is an approved addition to the motion list in Section 8.
- **Why choose us (October 2026):** new section after Process (`WhyUs.astro`), white background. Six reasons (Fast Turnaround, Strategic Planning, Clear Pricing, Proactive Updates, Dedicated Partnership, Active Support) on white tiles matching the service posters: 6px corners and a soft `--shadow-poster` drop shadow, no outline (the espresso borders on the tiles and the icon circles were removed October 2026 to match the rest of the site), and no 01–06 numbers (also removed October 2026). Each has a line icon in an orange, mustard or blue circle. Static. Descriptions are drafts awaiting client review.
- **No brown (October 2026).** The espresso family is now neutral: `espresso` #191919 (Dark Slate Black), `espresso-soft` #2E2E2E, `espresso-card` #242424, `espresso-line` #4A4A4A, `muted` #666666, and shadows use rgba(25,25,25,…). Token names are unchanged. Wherever this brief says "espresso", read #191919.
- **Hero is cream, not orange.** Cream ("ivory") background, espresso text and a cream spotlight veil. The composition is centred, and the scene scales down on short screens.
- **Wide-screen hero (October 2026):** the scene never grows past its 1440px width (592px); from 1600px the hero sits in a centred container (1720px, 1760px from 1900px, 2000px from 2300px), the headline grows to 124px (still capped by screen height), the subline is 24px, the buttons scale 1.12 times, and the whole scene scales 1.1 / 1.2 / 1.4 times when the screen is tall enough. 1440px and below are unchanged.
- **Mobile hero stage (October 2026):** below 1024px the approved desktop scene is kept intact and scaled down (zoom 0.66 to 0.9 by width, 0.56 on short phones) as a stage above the headline; the "Drag to turn on the lights." hint sits as a white pill over it while the lights are off. Phone buttons are equal halves side by side (stacked below 360px). The "Websites from ₹6,999" sticker shows from 1024px only. The hero hugs its content, so the Stat bar follows directly. The floating WhatsApp button stays hidden below 1024px while the hero buttons are on screen, so it never covers them. The headline scales to fit three lines below 375px.
- **Hero scene:** a natural stone (amethyst) bracelet and two apparel photos in the website mockup (no shoes, October 2026; apparel from Unsplash, free licence), 8 client social posts in the phone grid, and 3 floating social logos in their original brand colours (YouTube, Instagram, WhatsApp), enlarged.
- **Hero controls:** no "Turn on the lights" / "Dim the lights" button (the client found it confusing). The lights come on at the first scroll, a click in the hero or any key press; the "Move your cursor" hint fades out when they do.
- **Hero scene polish:** one light source (shadows grow with stacking height: cards, browser, phone), alternating tilts (browser -3, phone 4, cards -3 and 2), nothing tucked under the phone, scene text 13px minimum, "yourbrand" used in both the mockup and the phone. Side by side, the scene's lowest card lines up with the bottom of the buttons. The "Websites from ₹6,999" sticker is 100px (92px on phones) with more space from the buttons.
- **Hero headline** breaks after the first sentence: "Great businesses don’t fail." / "They go unseen."
- **Audit buttons** all read "Book my audit" (hero, CTA bands, service pages, nav, form). Descriptive copy still says "free visibility audit". The audit form's submit button is orange-deep #B4472C with white text and a soft orange shadow (October 2026, so it pops on the white form card).
- **Website pricing (October 2026):** websites start at ₹6,999 (was ₹15K): hero sticker "Websites from ₹6,999", Websites poster and service page sticker "Starting ₹6,999", Why choose us "Clear Pricing" copy, and the Service JSON-LD minPrice 6999. Set in `src/content/services/websites.md` (`startingPrice`, `priceShort`).
- **Typography:** curly apostrophes in display copy. The Manifesto headline is framed by two slab quote marks (cap-height tall, opening mark hanging left, closing mark inline after "problem.").
- **No italics (October 2026).** Nothing on the site is italic. The Instrument Serif Italic accent is retired: the Manifesto supporting line, the Founder note's first paragraph, the About intro, blog post descriptions and blockquotes, and case study quotes are upright Instrument Sans (Manifesto and About intro `clamp(20px, 2vw, 28px)`, Founder note paragraphs all 19px / 21px from 640px). "unseen" in the hero headline is no longer italic.
- **Homepage order:** Hero, Stat bar, Manifesto, Founder note, Services (Poster Wall), Reels fan, Case Files, Process, Why choose us, Testimonials, Audit CTA. (Reels fan and Case Files were swapped October 2026 so Case Files sits below "Content that stops the scroll".)
- **Header:** thinner nav (63px). Its edges line up with the page content: on the homepage the hero's container from 1600px (`--wide-max` in global.css, via `wideHeader` on BaseLayout), on every other page the 1280px content column from 1024px (October 2026). The wordmark full stop is orange on light pages and cream on dark pages.
- **Stacked logo (October 2026):** the white stacked "BIZ / MEUP" mark (`src/assets/brand/logo-stacked-white.png`, original in `Image Assets/`) is used on dark only: the favicon and app icons (white on a #191919 tile), the top of the full-screen mobile menu (48px tall, replacing the wordmark there), the bottom-right tile on every Open Graph image, and the Organization JSON-LD `logo`. The header and footer keep the horizontal wordmark.
- **Poster Wall:** compact 3x3 grid on desktop. Illustrations on Social media, Performance marketing and Automations only, with none on Websites. Every poster sits flat and peels its bottom-right corner only on hover or keyboard focus, the Performance poster included (its permanent peel was removed October 2026 so all six match); illustrations sit left of that corner and text stays out of it (the Websites poster's bottom row sits above it), so the peel never covers anything. Below 900px (no hover) no poster peels, and the illustrations sit tucked into the bottom-right corner (12px from the right; 10px from the bottom, flush for the hand holding a phone).
- **Case Files:** 4 real cases (Rudra, Nevoxel, Kutsu, Elemento) with a full-page site viewer.
- **Testimonials (December 2026):** three white cards with a round initials badge over the top edge, the middle card dropped lower on desktop, over a soft mustard and orange wash on cream, with a "Read the case files" button. 3 real clients. Five mustard stars on each card (added at the client's request); no Review or AggregateRating structured data. Use a client photo in the badge only when supplied.
- **Footer (December 2026):** dark #191919. One-line description and Instagram and LinkedIn circles on the left; Services, Industries and Company groups that open on click; Contact (email, phone, Lucknow, India); bottom bar with copyright, tagline and Privacy Policy. The giant full-width wordmark stays above the bottom bar, in cream.
- **Industries marquee replaced by a Stat bar** (`StatBar.astro`): one floating white bar (6px corners and the soft `--shadow-poster` drop shadow, no outline: the espresso outline was removed October 2026 to match the rest of the site) with the four stats divided by near-invisible lines (espresso at 10%); 5+ Years, 40+ Clients, 120+ Projects delivered, ₹1 Cr In ad spends. On desktop screens at least 800px tall the row rises 40px into the hero's bottom padding. Static; a 2 x 2 grid inside the same bar on phones and tablets.
- **Founder photo** is `Image Assets/Hero.png` (optimised to `src/assets/founder/shashwat.webp`). On stacked layouts (below 1024px) the "Hi, I’m Shashwat" heading (no full stop) sits above the photo.
- **Watch us build was removed** (October 2026) and replaced by the Reels fan section (4.7).

---

## 1. Working rules

1. **Build in phases and stop at every checkpoint** (Section 13). Summarise what was built, list assumptions, and wait for explicit approval before continuing.
2. **No em dashes anywhere** in copy, alt text, metadata or rendered text. Use commas, full stops or colons.
3. **No emojis** anywhere on the site.
4. Use the copy exactly as written. Text in `[square brackets]` is a placeholder: render it visibly so it is easy to find and replace later.
5. One component per homepage section. Clean, readable code.
6. Mobile first. Most visitors arrive on phones, often from Instagram or WhatsApp in-app browsers, on mobile data.

---

## 2. Project overview

**Client:** BizMeUp, a marketing and digital execution agency in Mohali/Chandigarh, India. Founder: Shashwat Jaiswal.
**Core service:** website development. **Supporting:** social media, content strategy, performance marketing, SEO and blogs, automations.
**Positioning:** "It's not a product problem. It's a visibility problem."
**Tagline:** "Turning Business Challenges into Success Stories"
**Primary goal:** enquiries via the Free Visibility Audit form and WhatsApp.
**Vibe:** nostalgic, warm, human. A studio that tells great stories. Bold and campaign-like, never templated.

**Concept:** Spotlight hero plus Poster Wall services. Good businesses sit unseen; BizMeUp turns the lights on.

---

## 3. Locked design tokens

### Colour palette

| Token | Hex | Role |
|---|---|---|
| `cream` | `#FDF6EC` | Base background (about 55% of the page) |
| `espresso` | `#191919` | Text, dark blocks, marquee, buttons on light/orange (about 20%) |
| `mustard` | `#F4B942` | Process section, audit section, stickers, highlights (about 15%) |
| `orange` | `#E76F51` | Hero background, Websites poster, accents (about 6%) |
| `blue` | `#457B9D` | Case Files section, Content Strategy poster (about 4%) |

Supporting shades already used in the reference file (keep them exactly):

| Token | Hex | Use |
|---|---|---|
| `white` | `#FFFFFF` | Hero headline, subline and prompt; white posters; chat bubbles |
| `espresso-soft` | `#2E2E2E` | Body text on cream cards, mockup frames |
| `espresso-card` | `#242424` | Audit form card |
| `espresso-line` | `#4A4A4A` | Form field and chip borders on dark |
| `orange-deep` | `#B4472C` | Small orange text on cream (case kickers, links, Automations headline) |
| `cream-deep` | `#EFE2CC` | Testimonial chat panel, placeholders |
| `muted` | `#666666` | Secondary text, timestamps |
| `dashed` | `#D6C4A8` | Wireframe dashed boxes |

Define all of these as CSS custom properties and Tailwind theme colours. Do not introduce any other colours. Pure black (#000) is never used; the dark tone is Dark Slate Black #191919 (see Section 0).

### Typography (as approved in the design)

- **Display / headlines:** Bricolage Grotesque, weights 700 and 800, tight negative letter-spacing as in the reference.
- **Body / UI:** Instrument Sans, weights 400 to 700.
- **Accent:** Instrument Serif Italic, only in the Manifesto supporting line and the Founder note's first paragraph.

All three are Google Fonts. Self-host them as woff2 with `font-display: swap`; preload Bricolage Grotesque 800. Match the font sizes, line heights and letter-spacing in the reference file, including the `clamp()` values.

### Graphic details to preserve exactly

- Poster rotations (between -2deg and 2deg), tape strips, soft shadows, the peeled corner on the Performance poster.
- Rotated circular stickers ("Websites from ₹6,999", "Starting ₹6,999").
- Thin mustard underline under the word "visibility".
- Mustard four-point stars between marquee items.
- Fully rounded pill buttons.

---

## 4. Homepage: locked section-by-section spec

Order is fixed. Values below summarise the reference file; always check the file for exact styles.

### 4.1 Header (sits over the hero)
Transparent over the orange hero. Wordmark "BizMeUp" in espresso with a cream full stop. Nav links in espresso: Services, Work, About, Blog, Contact. Button "Book my audit": espresso background, cream text. On scroll the header becomes solid (use espresso background with cream text and keep the same layout). Mobile: wordmark plus a round menu button opening a full-screen espresso menu.

### 4.2 Hero (Spotlight, orange)
- Background **orange `#E76F51`**, min-height about 860px, content bottom-aligned on the left, scene on the right.
- **Spotlight interaction:** an orange veil covers the scene: `radial-gradient(circle 220px at X Y, rgba(231,111,81,0) 0%, rgba(231,111,81,0) 50%, rgba(231,111,81,0.95) 100%)`, with X and Y following the pointer (throttle with `requestAnimationFrame`). On mobile the visitor drags to move the light; if no touch within 2 seconds the light sweeps gently on its own. The "Turn on the lights" button fades the veil out over 700ms and changes to "Dim the lights". First scroll also turns the lights on. Reduced motion: no veil, scene fully visible.
- Prompt (white, 16px, 600): "Move your cursor. Find the business." On mobile: "Drag to turn on the lights."
- Toggle button: transparent, white text, `1px solid rgba(255,255,255,0.7)` border.
- **Headline (white, Bricolage 800, `clamp(48px, 6.2vw, 92px)`):** Great businesses don't fail. They go unseen.
- **Subline (white, 21px):** BizMeUp builds websites, content and campaigns that make you impossible to miss.
- Buttons: "Get a free visibility audit" (espresso background, cream text) and "See our work" (espresso outline and text).
- Sticker: mustard circle, espresso text, rotated 12deg: "Websites from ₹6,999".
- Scene (decorative, `aria-hidden`): a website mockup card, a phone with an Instagram-style grid, a search result card ("best jeweller near me" / "Your business, on page 1") and a mustard "New enquiry" card. Replace with a real hero image later if supplied; keep the composition.

### 4.3 Industries marquee
Espresso background, cream Bricolage 700 text at 40px, mustard stars. Items: Jewellery, Hospitality, Interiors, Law, Education, Resorts, Footwear, Home Solutions. Infinite scroll, pause on hover, static row with reduced motion.

### 4.4 Manifesto
Cream background. Headline espresso, Bricolage 800, `clamp(48px, 8.4vw, 132px)`: "It's not a product problem. It's a visibility problem." with a thin mustard underline under "visibility". Supporting line in Instrument Serif Italic, `#3A2E24`: "You've built something good. Nobody's seeing it. That's the part we fix." In the build, the headline words reveal one by one on scroll.

### 4.5 Services (Poster Wall)
Cream background, espresso rule above. Title: "Six ways we turn the lights on." Right-hand line: "Websites are the main event. Everything else makes sure people actually see them."

Three-column grid; Websites spans two columns and two rows. One column on mobile.

| Poster | Background | Text | Headline | Description |
|---|---|---|---|---|
| Websites (large) | orange | headline white; label, description and link espresso; sticker espresso with mustard text "Starting ₹6,999" | Your 24/7 salesperson. | Fast, gorgeous websites built to turn visitors into enquiries, from landing pages to full Shopify stores. |
| Social media | mustard | espresso | Scroll-stoppers, on schedule. | Content, captions and community management that keep your brand showing up every week. |
| Content strategy | blue | white | Plans, not random posts. | A clear content plan built around your customers, your goals and what actually gets saved and shared. |
| Performance marketing | white, peeled corner | espresso, link orange-deep | Put ₹1 in. Get more out. | Meta and Google ads that are tracked, tested and scaled on what makes money. |
| SEO and blogs | espresso | cream, label mustard | Page 1, not page 4. | Search-friendly sites and regular blogs so customers find you when they're already looking. |
| Automations | white | espresso, headline orange-deep | Robots doing your boring stuff. | Lead capture, follow-ups and reporting on autopilot, so nothing slips through. |

Interaction: desktop hover lifts the poster slightly and peels a corner; mobile tap expands; keyboard focus reveals. Each poster links to its service page.

### 4.6 Case Files
**Blue `#457B9D` background**, cream text. Title "The Case Files." with subline "Real businesses. Real problems. Lights on." Progress label "Case 1 of 4" with a mustard progress bar.

- Desktop: pinned section, horizontal scroll driven by vertical scroll. Mobile: swipe with scroll-snap and dot indicators.
- Cards: cream background, `#3A2E24` text, 8px radius. The centred card is fully lit; others sit at 32% opacity and light up as they reach the centre.
- Card content: kicker in orange-deep ("Case 01 / Jewellery and Crystals"), client name, giant result headline in espresso ("[X]x more enquiries in [N] days"), "The problem:" line, espresso service chips with cream text, "Open the case file" link, laptop and phone mockups.
- Button below: "See all our work" (mustard background, espresso text).
- All card content comes from the case study content collection (Section 9).

### 4.7 Reels fan (replaces Watch us build)
Cream background, espresso text. Title "Content that stops the scroll.", a supporting line and a "See our social work" button (espresso) linking to the Social media service page. Copy is a draft awaiting client review.

Client reels (9:16 cards) in a card fan (`src/components/ui/CardFanCarousel.astro`, ported from the 21st.dev card-fan-carousel to vanilla TypeScript and GSAP). Seven cards are visible; arrows, dots, swipe and the arrow keys cycle through the rest. Hover lifts a card and pushes its neighbours aside. The centre card plays its muted video if it has one. The fan animates in when it first scrolls into view. Reduced motion: same layout, no animation. Reel data lives in `src/config/reels.ts`. Originals stay in `Video Gallery/` (gitignored); `node scripts/optimise-reels.mjs` encodes them to `public/reels/` (540x960 H.264, no audio, 1.2 Mbps cap) and makes poster frames in `src/assets/reels/`.

### 4.8 Process
**Mustard background**, espresso text. Title: "Spot. Plan. Build. Blow up." Four columns with a 3px espresso rule on top: Step 1 Spot. "We find what's keeping you invisible." Step 2 Plan. "A strategy built around your customers." Step 3 Build. "Website, content and campaigns, done properly." Step 4 Blow up. "Launch, measure and scale what works." No heavy animation.

### 4.9 Testimonials
Cream background. Title: "Don't take our word for it." Chat panel: `#EFE2CC` background, 2px espresso border, 20px radius; espresso header with a mustard "B" avatar, "Happy clients", "BizMeUp, you and 3 others". Three white incoming bubbles (name in orange-deep, quote, timestamp) as `[placeholders]`, then an espresso outgoing bubble: "Lights are on. Go check your enquiries." with mustard read ticks. Use `figure`, `blockquote` and `figcaption` underneath.

### 4.10 Founder note
Cream background. Taped photo print (white border, slight rotation, mustard tape) with `[Founder photo]`. Title "Hi, I'm Shashwat." Serif italic paragraph: "I've spent five years in marketing, across brand management, social and paid ads, watching good businesses lose to louder ones." Body: "BizMeUp exists to flip that. We're small on purpose, so you work with the people actually doing the work."

### 4.11 Audit CTA
**Mustard background** with a soft orange radial glow on the right. Title (espresso): "Ready to be seen?" Line (espresso): "Get a free visibility audit. We'll show you exactly what's keeping you invisible, and how to fix it." Outline button: "Chat on WhatsApp".

Form card: `#362A1F` background, mustard hairline border `rgba(244,185,66,0.45)`, 16px radius. Fields with espresso backgrounds and cream text: Name, Business name, Phone (WhatsApp), Website or Instagram link; chips "What do you need help with?" (Websites, Social media, Content strategy, Performance marketing, SEO and blogs, Automations) with orange checkboxes; "Monthly budget (optional)" select (Under ₹25K, ₹25K to ₹50K, ₹50K to ₹1L, ₹1L and above). Submit "Book my audit": mustard background, espresso text. Note under it: "We reply on WhatsApp within one working day."

Success message: "Audit booked. We'll message you on WhatsApp within one working day."
Error message: "That didn't go through. Check your phone number and try again, or message us on WhatsApp."

### 4.12 Footer
**Cream background**, espresso text, thin top border `rgba(43,33,24,0.2)`. Links: Services, Work, About, Blog, Contact. Contact block: `[Email]`, `[Phone]`, Mohali / Chandigarh, India, `[Instagram]` `[LinkedIn]`. Giant "BizMeUp" wordmark at `21vw`. Bottom row: tagline in espresso 600 and "© [current year] BizMeUp".

### 4.13 Floating WhatsApp button
Fixed bottom right on every page: 60px WhatsApp-green #25D366 circle with a white WhatsApp logo (changed from the mustard circle with espresso chat icon so it stays recognisable and visible on mustard sections, audit finding 5, October 2026), `aria-label="Chat on WhatsApp"`, pre-filled message "Hi BizMeUp, I'd like a free visibility audit." `[WhatsApp number]`. The footer has extra bottom padding so the button never overlaps the copyright line.

### Contrast items to flag, not fix
Build these exactly as designed, then raise them at Checkpoint 2 and Checkpoint 5 for a decision. Do not change them without approval:
- White 16 to 21px text on the orange hero is slightly below WCAG AA for small text.
- The "Chat on WhatsApp" outline button in the Audit CTA has a cream border on mustard, which is hard to see.

---

## 5. Mobile layout

The homepage is the same design stacked into one column, in the same order with the same colours. Key rules: hero headline about 46px, buttons full width and stacked, sticker beside the buttons; posters in a single column keeping their rotations; Case Files becomes a swipe carousel with dots; form fields stack to one column with comfortable 48px touch targets. The `Homepage, mobile` board on the design canvas is the spacing guide. Where it differs in colour from the desktop design, the desktop design wins.

---

## 6. Other pages

Inner pages use the same tokens, header, footer (cream, as in 4.12) and floating WhatsApp button as the homepage. Follow the case study, service page and 404 boards on the design canvas for structure.

- **Service pages (6):** hero with the poster headline and a poster graphic, "What you get" grid, "How a website happens" style four-step process on mustard, related case files, FAQ accordion, CTA band.
- **Work:** all case studies, filterable by service.
- **Case study page:** breadcrumb, kicker, client name, result headline, meta row (industry, location, services, live site), large mockups, three stat cards, The challenge / The strategy / The build / The results with an in-page nav, client quote bubble, "Next case file" band in blue, CTA band.
- **About:** founder story expanded from 4.10, how BizMeUp works, values.
- **Blog:** index and post template.
- **Contact:** the Audit CTA section as a full page, plus email, phone and location.
- **404:** "This page is in the dark. Even we can't find it." with a "Back to home" button.

---

## 7. Tech stack

- **Astro** (latest stable), static output.
- **Tailwind CSS** with the tokens in Section 3.
- **GSAP + ScrollTrigger** for the spotlight, marquee, manifesto reveal, Case Files pin and the Reels fan. **Lenis** smooth scroll on desktop only.
- Vanilla TypeScript for interactive pieces; no UI framework unless genuinely needed.
- **Astro Content Collections** (Markdown/MDX) for case studies, services and blog posts.
- Astro image optimisation (AVIF/WebP, responsive `srcset`, lazy loading below the fold).
- Hosting: Vercel or Netlify `[to confirm]`.
- Analytics: GA4 and Meta Pixel, loaded on idle, IDs from environment variables.

Suggested structure:

```
src/
  components/
    home/     Hero, StatBar, Manifesto, PosterWall, CaseFiles,
              ReelsFan, Process, Testimonials, FounderNote, AuditCta
    ui/       Button, Sticker, Poster, Tape, ChatBubble, WhatsAppFloat
    layout/   Header, Footer, SEO
  content/
    case-studies/  services/  blog/
  pages/
    index.astro  services/[slug].astro  work/index.astro  work/[slug].astro
    about.astro  blog/index.astro  blog/[slug].astro  contact.astro  404.astro
  styles/tokens.css
```

---

## 8. Motion rules

Only these moments move: hero spotlight and lights-on, manifesto word reveal, Process step illustrations and track, poster lift/peel, Case Files horizontal scroll with dim-to-lit cards, Reels fan reels, button hover feedback. Everything else appears without entrance animation. Every motion has a `prefers-reduced-motion` fallback. Animate `transform` and `opacity` only. Kill and refresh ScrollTriggers on resize.

---

## 9. Content models

### Case study (`src/content/case-studies/*.md`)

```yaml
title: "[Client name]"
slug: "client-slug"
industry: "Jewellery and Crystals"
location: "[City, State]"
services: ["Shopify build", "Meta ads"]
featured: true          # show on homepage
order: 1
resultHeadline: "[X]x more enquiries in [N] days"
problem: "[One sentence on what was holding them back]"
stats:
  - { label: "Enquiries", value: "[+X%]" }
  - { label: "Page load time", value: "[Xs]" }
  - { label: "Return on ad spend", value: "[X]x" }
mockupDesktop: "./images/desktop.png"
mockupMobile: "./images/mobile.png"
liveUrl: "https://..."
testimonial: { quote: "...", name: "...", role: "..." }
publishedAt: 2026-10-01
```

Body sections: The challenge, The strategy, The build, The results. Seed four placeholder cases. Adding a case must never need code changes.

### Service (`src/content/services/*.md`)

```yaml
title: "Websites"
slug: "websites"
posterHeadline: "Your 24/7 salesperson."
shortDescription: "..."
posterColor: "orange"   # matches the Poster Wall
startingPrice: "₹6,999"
order: 1
seoTitle: "..."
seoDescription: "..."
```

### Blog post (`src/content/blog/*.md`)
`title`, `slug`, `description`, `cover`, `tags`, `publishedAt`.

---

## 10. Forms and integrations

- Form posts to a Google Apps Script web app (URL in an environment variable) that appends the lead to a Google Sheet and sends an email alert.
- Validate Indian 10-digit phone numbers (optional +91) and required fields. Honeypot for spam, no visible CAPTCHA.
- Fire GA4 and Meta Pixel `Lead` events on success.
- After submit, show a "Continue on WhatsApp" button with a pre-filled message including the visitor's name and business.

---

## 11. Sharing, SEO and performance

- Every page outputs its title, description and Open Graph/Twitter tags in static HTML so WhatsApp, Instagram, LinkedIn and X previews always work.
- **Auto-generated preview images per page** at build time (cream or orange background, espresso type, BizMeUp wordmark): case studies show the client name and result headline; service pages show the poster headline. Keep each image under 300 KB.
- `sitemap.xml`, `robots.txt`, JSON-LD: `Organization` and `LocalBusiness` (Mohali/Chandigarh) on home, `Service` on service pages, `Article` on posts, `BreadcrumbList` on inner pages. One `h1` per page.
- Lighthouse mobile targets: Performance 90+, LCP under 2.5s, CLS under 0.1. Test inside Instagram and WhatsApp in-app browsers on a mid-range Android phone.
- Accessibility: full keyboard navigation with a visible focus outline, meaningful alt text, decorative elements `aria-hidden`, reduced-motion support throughout.

---

## 12. Assets needed from BizMeUp

Logo files (SVG), founder photo, optional hero scene image, 3 to 4 case studies with real results and client permission, 3 testimonials, email, phone, WhatsApp number, social links, public starting prices, domain and hosting choice, GA4 and Meta Pixel IDs. Use visible placeholders until supplied.

---

## 13. Build phases and checkpoints

Stop at the end of each phase and wait for approval.

1. **Setup and tokens.** Astro, Tailwind tokens, self-hosted fonts, base layout, header, footer, floating WhatsApp button, and a `/styleguide` page showing colours, type, buttons, stickers and a sample poster. *Checkpoint 1.*
2. **Hero.** The orange Spotlight hero only, desktop and mobile, with lights-on and reduced-motion fallback. Raise the hero contrast item. *Checkpoint 2.*
3. **Homepage part one.** Stat bar (originally the industries marquee), Manifesto, Poster Wall. *Checkpoint 3.*
4. **Homepage part two.** Case Files (with placeholder collection), Reels fan (originally Watch us build), Process. *Checkpoint 4.*
5. **Homepage part three.** Testimonials, Founder note, Audit CTA with working form, footer. Compare side by side with `homepage-design-reference.html` and raise the CTA contrast item. *Checkpoint 5: homepage sign-off.*
6. **Inner pages.** Services, Work, case study template, About, Contact, 404. *Checkpoint 6.*
7. **Blog, SEO and integrations.** Blog, schema, sitemap, preview images, analytics, Apps Script form. *Checkpoint 7.*
8. **QA and launch.** Lighthouse, cross-device and in-app browser testing, accessibility pass, content swap, deploy. *Checkpoint 8: launch.*

---

## 14. Definition of done

- The homepage matches `homepage-design-reference.html` section for section: same order, colours, type, copy and details.
- No em dashes and no emojis anywhere.
- Lighthouse mobile targets met on Home, a service page and a case study page.
- All motion has a reduced-motion fallback.
- New case studies need only a Markdown file and images.
- Leads reach the Google Sheet and fire analytics events.
- Every placeholder is replaced or listed for the client.
