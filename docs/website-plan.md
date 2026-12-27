# Enviro Energy website plan

Status: foundation and homepage built for review. Other pages follow after homepage sign-off.
Rule: the owner's written answers override the design and its content wherever they conflict.

## 1. Goals

- **Main goal:** as many qualified leads per month as possible, mostly through WhatsApp.
- **Audiences:** household owners (from 3 kW), factory and business owners, solar module buyers, and landowners or sites interested in EV charging.
- **Growth areas:** solar projects (main revenue today), module supply and EV charging.
- **Launch language:** English only. The font already supports Hindi, so it can be added later.

## 2. Route map

Every page is static HTML and within three clicks of the homepage.

| Route | Purpose | Main search intent | Schema (plus breadcrumbs) |
|---|---|---|---|
| `/` | Position the company, show proof, send visitors to the right service | Enviro Energy, solar company Delhi | Organization, WebSite |
| `/solar/` | Compare home and business solar, explain the EPC process | solar EPC company Delhi NCR | Service |
| `/solar/residential/` | Homes from 3 kW, net metering explained | rooftop solar for home Delhi | Service, FAQPage |
| `/solar/commercial-industrial/` | Factories, schools and businesses | commercial / industrial solar installation | Service, FAQPage |
| `/pm-surya-ghar/` | Subsidy guide and calculator, five registered states | PM Surya Ghar registered vendor | Service, FAQPage |
| `/solar-panels/` | Module and inverter supply, comparison table | solar panel supplier Delhi | Service, FAQPage |
| `/solar-panels/avaada/` | Avaada 720 Wp TOPCon, Authorised Seller | Avaada solar panel dealer / distributor | Product, FAQPage |
| `/ev-charging/` | Revenue-sharing model for sites in development | EV charging station partnership | Service, FAQPage |
| `/projects/` | Own projects first, partner-executed projects credited separately | solar projects Delhi, Haryana, UP | CollectionPage |
| `/projects/[slug]/` | Case studies (five at launch) | project and industry searches | Article |
| `/partners/` | Module brands and execution partner Kadian | brand and partner checks | WebPage |
| `/insights/` | Article index | – | CollectionPage |
| `/insights/[slug]/` | Buyer guides | question searches | Article |
| `/about/` | Company story, leadership, 15+ years combined team experience | brand searches | AboutPage |
| `/careers/` | Openings, or a general "send your CV" message if none | brand careers | WebPage |
| `/contact/` | WhatsApp, call, email, address, short form | Enviro Energy contact | ContactPage |
| `/privacy/`, `/terms/` | Legal | – | WebPage |
| `/thank-you/` | Form confirmation, `noindex` | – | – |
| `404` | Recovery links and WhatsApp | – | – |

**Case studies at launch:** `hapur-113kw`, `mahendragarh-school-50kw`, `hisar-17kw`, `rajdhani-enclave-13kw`, `pitampura-7kw`.

**First three articles:** PM Surya Ghar subsidy guide; how net metering works; TOPCon panels explained.

**Menu:** Solar · Solar Panels · EV Charging · Projects · About · **WhatsApp us**. PM Surya Ghar sits under Solar; Partners, Insights, Careers and legal pages go in the footer.

**No separate pages per city or state.** The five states are covered on the PM Surya Ghar page, which avoids thin duplicate pages.

**Redirects (301):** `/index.html` → `/`, `/about.html` → `/about/`, `/solutions.html` → `/solar/`, `/contact.html` → `/contact/`, `/privacy.html` → `/privacy/`.

**Search files:** `sitemap.xml`, `robots.txt`, `llms.txt`. Staging stays password-protected and `noindex`.

## 3. Design tokens

The approved palette and fonts stay. Contrast ratios below are calculated; WCAG AA needs 4.5 for text and 3.0 for control outlines.

### Colour

| Token | Value | Use | Contrast |
|---|---|---|---|
| `forest` | `#0B4F2A` | Primary buttons, dark sections | 9.70 with white |
| `forest-dark` | `#083D20` | Hover, footer | 12.36 with white |
| `leaf` | `#408030` | Links and icons on white or `mist` only | 4.83 / 4.55 |
| `lime` | `#8CC63F` | Accent; button fill on dark sections with `ink` text | 8.17 with `ink` |
| `amber` | `#F2A900` | Small solar highlights, never text on white | 8.32 with `ink` |
| `ink` | `#1A1F1C` | Headings and body | 16.71 on white |
| `ink-muted` | `#4F5B56` | Secondary text, **darkened from `#5F6B66`** | 7.09 on white |
| `mist` | `#F4FAF1` | Alternate section background | – |
| `mint` | `#E3EEDD` | Tags and highlights, with `ink` or `forest` text | – |
| `line` | `#DDE8DA` | Decorative dividers and card edges | – |
| `line-input` | `#7A8A80` | Form field borders, **new** | 3.64 on white |
| `error` | `#B3261E` | Form errors, always with text, **new** | 6.54 on white |

### Type

Lexend Deca for headings, Mukta for body. Both self-hosted.

| Token | 375px → 1440px | Line height |
|---|---|---|
| `display` (H1) | 36 → 64px | 1.1 |
| `h2` | 28 → 44px | 1.15 |
| `h3` | 21 → 26px | 1.3 |
| `lead` | 18 → 21px | 1.55 |
| `body` | 17 → 18px | 1.65 |
| `small` | 15px | 1.5 |

### Layout and motion

| Token | Value |
|---|---|
| Spacing | 4, 8, 12, 16, 24, 32, 48, 64, 96, 136px |
| Container | 1280px; side gutters 20 / 32 / 48px |
| Section padding | 64 / 96 / 136px |
| Grid | 4 / 8 / 12 columns |
| Breakpoints | 768px, 1024px, 1440px |
| Radius | 12px inputs, 28px cards, full-round buttons |
| Controls | 52px button height, 44px minimum touch target |
| Focus | 3px outline: `forest` on light, `lime` on dark |
| Motion | 150ms for controls, 250ms for menus |

**Imagery:** photorealistic, no cartoon drawings. AI-generated photos are labelled as representative and never shown as Enviro Energy projects.

**Animation kept:** a short light change on the hero objects. **Removed:** section scroll reveals, count-up numbers and moving backgrounds.

## 4. Component plan

Pages are server-rendered at build time. Only the components marked **JS** send their own code to the browser.

| Group | Components |
|---|---|
| Base | `Button`, `Container`, `Section`, `Heading`, `Tag`, `Card`, `Picture`, `Breadcrumbs` |
| Shell | `Header`, `MobileMenu` **JS**, `Footer`, `MobileActionBar` (WhatsApp and Call) |
| Leads | `WhatsAppButton`, `CallLink`, `CtaBand`, `EnquiryForm` **JS** |
| Proof | `StatRow`, `ProjectCard`, `ProjectFilter` **JS**, `ProjectFacts`, `CreditLine`, `RegistrationBadge` |
| Selling | `Hero`, `ServiceCard`, `ProductCard`, `ComparisonTable`, `ProcessSteps`, `NetMeteringDiagram`, `SubsidyChart`, `SolarCalculator` **JS** |
| Answers and SEO | `AnswerBlock` (40–60 words), `Faq` (native `<details>`), `ArticleBody`, `JsonLd` |

**Content lives in one place:** `company`, `projects`, `products`, `services`, `faqs` and `articles` are typed data files. A phone number, rating or project size is edited once and updates the page, schema and `llms.txt`.

### Homepage order

1. Hero: tagline, one-line offer, WhatsApp button, "See our projects"
2. Proof row: PM Surya Ghar registered vendor, Avaada Authorised Seller, 10+ MW delivered
3. Three services: solar projects, solar panels, EV charging
4. Featured projects with credits
5. Savings calculator
6. "From First Message to Switch-On": project stages with no clock times
7. FAQs
8. Closing WhatsApp band

### Lead flow

- **WhatsApp:** every button opens 9891440091 with a prefilled message naming the page, for example "Hi, I'm interested in solar for my home (Residential Solar page)".
- **Form (backup):** name, phone, requirement and city, with an optional message and a privacy consent line. Turnstile and a honeypot limit spam.
- **Confirmation wording:** "We'll reply as soon as possible." No hours or time promises.
- **GA4 events:** `whatsapp_click`, `call_click`, `form_submit`, `calculator_used`, each with the page name. A WhatsApp click shows interest, not a confirmed lead.

## 5. Content rules

- Write numbers with digits joined: 9891440091, 9811134043. Never say who answers.
- Avaada: "Authorised Seller" only, until a distributor agreement is signed. The Avaada page can target "distributor" searches but must not claim that status.
- Credit Kadian Infrastructure Pvt Ltd on every project it executed (5.25 MW, seven projects).
- Uttarakhand 5 MW, Punjab 1.2 MW, Haryana 1 MW, UP 750 kW and Delhi NCR 500 kW are credited to Enviro Energy, as confirmed by the owner.
- EV: no partner names. Describe sites as in development.
- No reviews or star ratings until real ones are supplied.
- Calculator results are labelled as estimates, with assumptions shown. "Free power from year 4" is replaced by the calculated payback estimate. The ₹1 lakh bill limit is raised for business users.
- Other module brands show "550+ Wp" or "610+ Wp" with "confirm current stock".
- Subsidy amounts are checked against the official PM Surya Ghar portal and dated on the page.

## 6. Technical approach

- **Stack:** Next.js App Router, TypeScript, Tailwind 4 and static export, hosted on the existing Apache server.
- **Images:** AVIF and WebP made at build time, with explicit sizes. Only the hero image gets priority loading.
- **Form:** a small PHP script on the existing server. PHP and `.htaccess` support must be confirmed before launch; if either is missing, the form or redirects need another method.
- **Targets on mobile:** LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1.
- **Workflow:** feature branches, a staging preview, then approval by Dinesh Sir or Kratin Gupta before production.

## 7. Build order

1. Foundation: project setup, tokens, base components, header and footer
2. Homepage, for design sign-off before other pages follow
3. Solar, PM Surya Ghar, solar panels, Avaada and EV pages
4. Projects and case studies
5. About, partners, insights, careers, contact and legal
6. Form, analytics, schema, redirects and search files
7. Checks at 375, 768 and 1440px: accessibility, speed, links, metadata and enquiry delivery

## 8. Still needed from Enviro Energy

| Item | Needed before |
|---|---|
| SVG logo (PNG version in use for now) | Launch |
| Calculator assumptions: ₹8 per unit, 120 units per kW a month, ₹60,000 per kW | Homepage sign-off |
| Full-resolution project photos (labelled AI-generated photos in use for now) | Launch |
| Meaning of Hapur "completed in 5 days after commissioning" (left out until clear) | Case studies |
| Avaada authorisation letter | Avaada page goes live |
| Current stock list for other module brands | Solar panels page |
| Current job openings, if any | Careers page |
| Hosting access | Staging and launch |
