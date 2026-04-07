# Everperform

## Overview

Everperform is an AI-powered workforce intelligence platform designed to integrate performance, wellbeing, and compliance data into a unified "EP Score." This platform aims to provide organizations with predictive analytics, psychosocial risk management, WHS compliance automation, and real-time dashboards. It targets HR leaders, board directors, people managers, and compliance officers, offering solutions to improve organizational transparency, drive strategic success, and ensure a healthy, compliant, and high-performing workforce. The project envisions becoming the leading platform for comprehensive workforce intelligence, enabling data-driven decision-making across all levels of an organization.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Framework
- **Next.js 16.2.1** with App Router and Turbopack
- **React 19** with TypeScript
- **Routing**: Next.js App Router (file-based routing in `app/` directory)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode)
- **UI Components**: shadcn/ui (built on Radix UI primitives)
- **Animations**: Framer Motion for transitions, interactions, and parallax effects
- **Forms**: React Hook Form with Zod validation

### API Routes
- **Next.js Route Handlers** in `app/api/` directory
- **Middleware**: `middleware.ts` at project root for redirects (bare domain → www, uppercase → lowercase paths)

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Defined in `shared/schema.ts`
- **Validation**: Zod schemas generated from Drizzle schemas

### Project Structure
- **App Router**: Pages and layouts in `app/` directory
- **Components**: Shared components in `components/`
- **Data**: Static data files in `data/`
- **Hooks**: Custom hooks in `hooks/`
- **Lib**: Utility functions in `lib/`
- **Shared**: Database schemas and validators in `shared/`
- **Public**: Static assets in `public/`
- **Types**: TypeScript type definitions in `types/`

### Key Design Patterns
- **Schema-First Validation**: Drizzle schemas define types and Zod validators.
- **Path Aliases**: `@/` maps to project root for clean imports.
- **Theme System**: CSS custom properties for dynamic theming.
- **Parallax Effects**: Utilizes Framer Motion for depth and engaging visuals.
- **Server Components**: Default server-rendered pages with `"use client"` for interactive components.

### Feature Specifications
- **Website Pages**: A comprehensive set of static and dynamic pages covering marketing, solutions, industries, resources, partner information, and interactive tools.
- **Collateral Generation**: Tools for generating printable sales documents (sales decks, capability statements) as PDFs.
- **Interactive Tools**: Includes a "Manager's Signal Toolkit" for guided conversations and an "ROI Calculator".
- **Dynamic Content**: Industry-specific pages (`/industry/*`) use a shared template with tailored content.
- **Access Control**: Specific pages (e.g., `/eli`, `/partners/forvismazars`) are hidden or token-gated.
- **WorkSafe Framework Interactive Model**: Public resource page at `/resources/worksafe/` with interactive model of the WorkSafe Victoria psychosocial hazards framework. Features: hero with WorkSafe badge, 3-column flow diagram (16 hazards → 6 outcomes → 4 consequences), clickable hazard cards with modal showing definition/examples/EP detection/EP action, "Detect. Direct. Act." tabbed phase explorer, "From Signal to Evidence" 4-step system of record flow, Psychosocial Safety Hub directory, CTA with demo booking. Component: `components/pages/resources-worksafe.tsx`.
  - **Psychosocial Safety Hub**: Tabbed directory section (`#hub`) between hazards and Everperform sections with 5 topic tabs: Risk Controls (accordion with per-hazard controls from Appendix C), Hazard Identification (2-step process from WorkSafe ID tool), Assessment Tools (comparison table of PAW/APHIRM/ADDRESS/COPSOQ III), Employer Obligations (6-card grid covering identify/assess/control/review/consult/document), Industry Guides (6 sector cards linking to WorkSafe guidance). States: `activeHub`, `expandedControl`.
- **NAB Psychosocial Safety Proposal**: Hidden direct Everperform→NAB proposal page at `/partners/nab/` (noindex). Three service pillars: ASSESS (hazard assessment & threat analysis, 1–2 weeks), CONTROL (ongoing platform management & continuous listening), ANALYSE (people data ingestion & risk intelligence, 2–4 weeks). Contacts: Matt Von der Muhll and Simon Thomson. Dark theme, animated journey timeline, MacBook dashboard preview, certifications grid. Component: `components/pages/partners-nab.tsx`.
- **NAB HPP Partnership**: Hidden partnership proposal pages for NAB × Eveda × Everperform "High Performance Professionals" program:
  - `/partners/NAB-HPP/` (alias `/partners/eveda/`) — Premium dark landing page
  - `/partners/NAB-HPP/Performer/` — Full individual health & wellbeing dashboard
  - `/partners/coach/` — Team coach monitoring dashboard
  - Shared data: `data/nab-hpp-data.ts` contains 50 persona profiles
- **CNX2 HPP Partnership**: Hidden partnership proposal page for CNX2 Sports × Eveda × Everperform "High Performance Professionals" program:
  - `/partners/cnx2-hpp/` — Premium dark landing page for Lachlan Firmstone (CNX2 Sports)
  - Features: Philosophy section ("On the field. Off the field. What gets measured gets done."), Body+Mind cards, 6-month pilot timeline, investment calculator, personal health portal mockup, competitive comparison, certifications, contact section
  - Logos: CNX2 (`/assets/cnx2-logo.png`), Eveda blue+white (`/assets/eveda-logo-blue-white.png`)
  - Component: `components/pages/partners-cnx2-hpp.tsx`
- **Eveda × Everperform HPP (Generic)**: Generic High Performance Professionals partnership page (no partner branding):
  - `/partners/eveda-x-everperform/` — Premium dark landing page (noindex, hidden)
  - Generic version of CNX2 HPP page — all CNX2/Lachlan references removed
  - For partners to present about the Eveda HubX × Everperform HPP program for those who strive in business, sport, and life
  - Features: Body+Mind cards, 6-month pilot timeline, investment calculator, personal health portal mockup, competitive comparison, certifications, lead capture form
  - Lead API: `/api/eveda-hpp-lead` → simon.thomson@everperform.com (BCC matt.vondermuhll@everperform.com)
  - Component: `components/pages/partners-eveda-hpp.tsx`
- **Master Builders Victoria Partnership**: Hidden partnership proposal page for MBV × Everperform workforce intelligence:
  - `/partners/masterbuilders-vic/` — Premium dark landing page (noindex)
  - Theme: "Protecting the People Who Build Our State" — extending physical safety to psychological wellbeing
  - Sections: Industry crisis stats, MBV strategic priorities, solution overview (SMS-first, early warning, system of record), construction-specific features, three-tier reporting architecture, 12-month pilot timeline (20 businesses, ~300 workers), compliance loop, certifications, strategic scale value, lead capture form
  - Lead API: `/api/mbv-lead` → simon.thomson@everperform.com (BCC matt.vondermuhll@everperform.com)
  - Component: `components/pages/partners-mbv.tsx`
- **Pricing Page**: Comprehensive pricing page at `/pricing/` with:
  - Dark gradient hero with billing toggle (monthly/annual, 20% save)
  - 4-tier plan cards: Core ($20/$24), Pro ($30/$36), Pro Plus ($35/$42), Enterprise ($45/$54)
  - User Role Pricing table (Admin $80, Member $40-80, User $2-30 by tier)
  - Collapsible feature comparison table (7 categories, 35+ features)
  - Add-ons section: PPU (Custom Feedback $5k, Templates, Custom Targets, T&B Integration) and PPS (Implementation, History Load, Insight Sessions, Manager Inbox, Auto Actions, Managed Services)
  - Interactive Price Builder with tier selection, user count slider, add-on checkboxes, and live estimate
  - Email quotation via `/api/pricing-quote` (server-side price computation, HTML-sanitized, BCC to simon.thomson@everperform.com)
  - FAQ accordion, bottom CTA card
  - Added to main navigation (desktop + mobile)
- **EP Score**: Core metric unifying performance, wellbeing, and compliance data.
- **AI Studio**: No-code platform for custom automation and AI agents.
- **Product Page Dashboard Section**: Snap-scroll product tour with Dashboard (DashboardHeroGraphic), Heatmap, Pulse, Insights, Inbox, Review, and Performance sections.
- **PSH Compliance Offer Page**: Post-event offer page at `/offer/psh-compliance-mar26` for the November 2025 "Sustainable Performance" event. Includes event recap, speakers, 17 hazards grid, authority carousel, performance uplift stats, 3-tier pricing (Core $15/Pro $22.50/Pro Plus $26.25 at 25% off), lead capture form. Uses `/api/cpa-event-lead` with `source: "PSH-Compliance-Offer"`. Offer deadline 30 June 2026.
- **Psychosocial Safety Centre**: Comprehensive resource section at `/resources/psychosocial-safety/` with sidebar navigation layout. Sub-pages:
  - `/resources/psychosocial-safety/` — Hub/landing page with key stats and topic navigation
  - `/resources/psychosocial-safety/overview/` — Definition, 17 hazards (per Comcare / Managing Psychosocial Hazards at Work Code of Practice 2024), regulatory context (AU & global)
  - `/resources/psychosocial-safety/australian-regulators/` — WorkSafe VIC, Comcare, SWA, SafeWork NSW, WHSQ, WSWA profiles
  - `/resources/psychosocial-safety/global-landscape/` — UK (HSE), Canada (CSA Z1003), EU, Japan, Asia-Pacific
  - `/resources/psychosocial-safety/physical-vs-psychological/` — Data comparison with authoritative sources
  - `/resources/psychosocial-safety/resources-updates/` — Regulator links, downloadable resources, timeline, case studies
  - `/resources/psychosocial-safety/stakeholders/` — Tabbed guides for employees, managers, senior mgmt, HR, executives/directors, board
  - `/resources/psychosocial-safety/everperform-solution/` — EP Score, early detection, conversation facilitation, integrated data
  - `/resources/psychosocial-safety/assessment/` — Assessment Tools section (global instrument comparison):
    - Main overview page with hazard coverage comparison table (17 Comcare hazards vs 7 instruments), operational comparison table (speed, anonymity, frequency, manager visibility, compliance evidence), and "Why We Strenuously Recommend Everperform" section
    - `/assessment/people-at-work/` — People at Work survey (Australia, retired 2024)
    - `/assessment/copsoq-iii/` — Copenhagen Psychosocial Questionnaire III (Europe/Denmark)
    - `/assessment/iso-45003/` — ISO 45003:2021 international standard (framework)
    - `/assessment/hse-management-standards/` — UK HSE Management Standards Indicator Tool (35 items, 6 domains)
    - `/assessment/guarding-minds/` — Guarding Minds at Work (Canada, CAN/CSA-Z1003)
    - `/assessment/wpai/` — Work Positive Audit & Improvement (Scotland/Ireland)
    - `/assessment/everperform-approach/` — Everperform transparent continuous listening approach (episodic vs continuous comparison, 17-hazard coverage, detect-direct-act-monitor cycle, compliance argument)
    - `/assessment/self-assessment/` — Interactive multi-step compliance readiness self-assessment (ScoreApp-style wizard with role selection, industry profiling, initiative check, claims awareness, personal concern, compliance awareness quiz, then personalised results with industry-specific risk stats, cost impacts, personal liability warnings, and prioritised recommendations)
    - Components in `components/pages/psychosocial-safety/assessment-*.tsx` and `self-assessment.tsx`
  - Layout: `app/resources/psychosocial-safety/layout.tsx` (client, sidebar nav), components in `components/pages/psychosocial-safety/`
  - Navigation: Added to Resources dropdown in main nav. Featured banner on `/resources` page.

## External Dependencies

### Database
- **PostgreSQL**: Primary data store.
- **Drizzle Kit**: For database schema management and migrations.

### Third-Party Services
- **OpenAI**: For AI capabilities.
- **Google Generative AI**: Alternative AI provider.
- **Stripe**: For payment processing.
- **Nodemailer**: For email delivery.
- **Intercom**: Customer support chat (conditional — only loads when NEXT_PUBLIC_INTERCOM_APP_ID is set).
- **PostHog**: Product analytics (conditional — only loads when NEXT_PUBLIC_POSTHOG_KEY is set).

### Key NPM Packages
- **next**: 16.2.1 — Full-stack React framework
- **react-day-picker**: Calendar component.
- **embla-carousel-react**: Carousel functionality.
- **recharts**: Data visualization.
- **vaul**: Drawer component.
- **input-otp**: OTP input handling.
- **react-use-intercom**: Intercom chat integration.
- **posthog-js / @posthog/react**: Analytics.

## Running the Project

- The workflow named 'Start application' runs `PORT=5000 npm run dev` which starts the Next.js dev server with Turbopack on port 5000.
- The `next.config.ts` has `allowedDevOrigins` configured for the Replit domain.
- Google Analytics: GA4 Measurement ID `G-6C8982SPKT` set via `VITE_PUBLIC_GA_MEASUREMENT_ID` secret.

## Design Rules
- Never use `text-primary` class
- Admin panel overlay keeps dark theme
- Collateral pages have intentional fixed grid layouts for print/PDF
- Colors: EVEDA blue #6B8DD6, Eli purple #635BFF, teal #3EA8AE
