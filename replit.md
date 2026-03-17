# Everperform

## Overview

Everperform is an AI-powered workforce intelligence platform that unites performance, wellbeing, and compliance data into a single platform. The application provides organizations with the "EP Score" - a unified metric linking performance, wellbeing, and compliance across all organizational levels. The platform targets HR leaders, board directors, people managers, and compliance officers with features including predictive analytics, psychosocial risk management, WHS compliance automation, and real-time dashboards.

### Website Pages
- **Home** (`/`) - Light Mumba-style hero with centered heading ("There is no clarity without transparency. Signal. Action. Trust."), animated dashboard graphic (DashboardHeroGraphic component), sequential word animation, CTA; then trust logos, stats, platform features, EP Score, industries preview, ROI calculator, testimonials, integrations, CTA
- **Industries** (`/industries`) - 8 industry profiles (Healthcare, Financial Services, Manufacturing, Technology, Government, Professional Services, Retail, Education) with challenges, solutions, and compliance info
- **Solutions** (`/solutions`) - Role-based solutions overview for HR Leaders, Board Directors, and People Managers
- **Solutions: HR Professionals** (`/solutions/hr`) - Dedicated landing page for HR professionals focused on employee experience, people priorities, and wellbeing
- **Solutions: Executives & Directors** (`/solutions/executives`) - Dedicated landing page for CxOs, Partners, Directors focused on sustaining performance, building capability, optimising capacity, and strategic success
- **Solutions: Managers** (`/solutions/managers`) - Dedicated landing page for managers focused on building best teams, ensuring safety/wellbeing, achieving targets, and ensuring quality
- **Pricing** (`/pricing`) - Three-tier pricing structure with feature comparison
- **Resources** (`/resources`) - 143 curated resources organized into 4 tabs:
  - Performance (33): HBR, McKinsey, Gallup, Deloitte, SHRM, MIT Sloan
  - Wellbeing (33): WHO, Beyond Blue, Mental Health Foundation, CDC-NIOSH
  - Compliance (33): Safe Work Australia, WorkSafe, ISO, OSHA, ILO
  - Policy (44): Legislations and government resources by country (AU, NZ, UK, CA, US) with AU state subcategories
- **Partners** (`/partners`) - Partner program page with benefits, partner types (Consulting, Technology, Reseller, Regional), success metrics, and application form
- **AI Studio** (`/ai-studio`) - Build custom automation, workflows, and AI agents with no-code tools for efficient work
- **Industry Benchmarks** (`/industry-benchmarks`) - Australian workforce statistics dashboard with data from ABS, Safe Work Australia, Productivity Commission, and Everperform Hub analytics
- **Development** (`/development`) - Professional development services including coaching, training, workshops, keynote speaking, and advisory services
- **About** (`/about`) - Company story, team, mission, and values
- **Demo** (`/demo`) - Demo request form with form validation
- **Discover** (`/discover`) - Interactive persona-based journey guiding users (HR Leader, Board Director, People Manager) through the three pillars from their perspective, culminating in a convergence reveal showing how all stakeholders connect through the EP Score
- **Product** (`/product`) - Full-screen scroll-based product showcase with sticky progress bar, alternating text/media layouts for Heatmap, Pulse, Insights, Inbox sections, and a standout Performance section combining subjective and objective data sources
- **Implementation Journey** (`/implementation-journey`) - Landscape timeline visualization showing change management process for deploying Everperform, with animated phases, milestones above the line, stakeholder value outcomes below, and the Trust Equation
- **Collateral** (`/collateral`) - Hidden index page listing sales collateral documents (not in navigation)
- **Collateral: 2-Page Sales Deck** (`/collateral/sales-deck`) - Concise 2-page sales overview with hero, three pillars, EP Score, proof of impact, pricing, CTA — printable as PDF and openable in Canva
- **Collateral: Sales Pitch Deck** (`/collateral/pitch-deck`) - Full 8-page sales pitch deck with why now, the gap, Everperform intro, AI advantage, EP Score, case studies, platform capabilities, implementation, pricing, team, CTA — printable as PDF and openable in Canva
- **Collateral: Capability Statement** (`/collateral/capability-statement`) - 10-section capability overview: Hero, About, Three Pillars, AI Engine (dark section), Core Capabilities (by pillar), Assessment Toolkit (6-step), Proof of Impact, Pricing, Stakeholders, CTA — printable as PDF and openable in Canva
- **Partner: Forvis Mazars** (`/partners/forvismazars`) - Hidden co-branded partner landing page for Forvis Mazars client engagements. 9 sections: co-branded nav, dark hero with dashboard preview, stats strip, 5-step engagement journey (scope/assess/insights/deliver/review), service offerings (2×2), intelligence engine dark section with data cards, business outcomes, named vs anonymous comparison, and CTA. FM blue (#0057B8) + EP purple brand integration.
- **Case Studies** (`/case-studies`) - Index page listing case studies with card grid, key results sidebar, and CTA for consulting partners
- **Case Study: PSH Assessment** (`/case-studies/pshassessment1`) - Consulting partner case study for psychosocial safety assessment of a 189-employee Australian manufacturer across 5 states. Sections: breadcrumb, hero with tags, impact stats bar (75% response rate, 32 at-risk, 16 hazards, P1 actions), challenge (3 cards), approach (4-step animated timeline), proof of impact (compliance + insights cards), key hazard findings (8 hazards with scores/risk levels + quote block), named vs anonymous comparison table, consulting partner advantage (6 cards), CTA
- **Partner: Howden** (`/partners/howden`) - Hidden co-branded partner landing page for Howden People Risk client engagements. 13 sections: co-branded nav, dark hero with cost callout (70% stats), 5-col stats strip, 6 capability cards (Workers Comp, PSH, Wellbeing, Talent Retention, Future Readiness, Insurance Review) + Programme Health Check banner with contacts, When to Review 3-col grid, 5-step PSH programme journey, intelligence engine dark section with data cards + 17 hazard tags, named vs anonymous comparison (red/green), assessment framework + co-design banner, 6 business outcome cards, team contacts (Jacqui Milson + Georgie Ahern), CTA, legal disclaimer with ABN/AFSL. Howden blue (#1565C0) + EP purple brand integration.
- **Eli Teams Perform** (`/eli/teams/perform`) - Hidden token-gated full-screen iframe embedding `https://email-sentiment-score.replit.app`. Same access control as `/eli/perform`. noIndex, not in navigation.
- **Eli** (`/eli`) - Hidden Apple-inspired dark mode landing page for Eli, a personalised high-performance insights platform. Access-gated with up to 5 configurable access codes; users must enter email + code to view. Admin panel accessible via key icon (top-right) using ELI_MASTER_PASSWORD env secret — manage codes and view access logs. 5 sections: hero with gradient "Eli" heading and "Coming 2026" badge, convergence section showing three source products (EVEDA medical diagnostics, Everperform workforce intelligence, Rolls Performance Lab data & AI), platform section with dashboard screenshot and capability pills, three product tiers (Eli Personalised, Eli Team, Eli Organisation), and CTA. Forces dark mode via useEffect. noIndex, not in navigation. Default access code: "eli2026".
- **Event: Forvis Mazars Roundtable** (`/events/forvismazars-roundtable1`) - Hidden invitation-only event page for Psychosocial Safety Roundtable co-hosted by Forvis Mazars × Everperform. Sections: dark sticky nav with invite badge, dark gradient hero with seats-remaining card (8/30, progress bar), Why This Matters (4 theme cards), Pre-Event Survey (4-step pipeline), Agenda (9 time-slots with facilitator chips and tags), Roundtable Focus Areas (4 teal-themed topic cards with discussion prompts), Facilitators (FM team with photos + EP team with initials, LinkedIn links), Registration (dark section with event details/inclusions + dark form), footer. Gold (#D97706) + FM red (#C0272D) + EP purple brand integration. noIndex, not in navigation.
- **Director** (`/director`) - Hidden CxO/Managing Director landing page. Dark hero with engagement stats, top-down vs bottom-up comparison, proof section with ROI calculator, 3-step how-it-works timeline, cross-persona bridge to wellbeing/compliance, and conversion CTA. noIndex, not in navigation.
- **Manager's Signal Toolkit** (`/tools/managersignaltoolkit`) - Hidden interactive tool for managers to prepare for pulse signal conversations. 5-step wizard: signal category selection (11 categories across wellbeing/performance), triage assessment with severity levels, conversation prep with starter questions and ready-to-use scripts, action plan builder, and PDF export via browser print. Includes the Manager Promise, if-then response guides, and emotional intelligence tips. noIndex, not in navigation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite with custom configuration
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode support)
- **UI Components**: shadcn/ui component library (Radix UI primitives with custom styling)
- **Animations**: Framer Motion for page transitions, interactions, and parallax scroll effects (using useScroll/useTransform hooks)
- **Forms**: React Hook Form with Zod validation (shared schemas between client/server)

### Backend Architecture
- **Framework**: Express.js 5.x running on Node.js
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints under `/api/*` prefix
- **Build Process**: esbuild for server bundling, Vite for client bundling
- **Development**: Hot module replacement via Vite middleware integration

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` (shared between client and server)
- **Validation**: Zod schemas generated from Drizzle schemas via drizzle-zod
- **Storage Abstraction**: Interface-based storage pattern (`IStorage`) with in-memory implementation (`MemStorage`) - designed for easy swap to database-backed storage

### Project Structure
```
├── client/           # React frontend application
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Route page components
│   │   ├── hooks/        # Custom React hooks
│   │   └── lib/          # Utilities and query client
├── server/           # Express backend
│   ├── index.ts      # Server entry point
│   ├── routes.ts     # API route definitions
│   ├── storage.ts    # Data storage abstraction
│   └── vite.ts       # Vite dev server integration
├── shared/           # Shared code between client/server
│   └── schema.ts     # Database schema and Zod validators
└── migrations/       # Drizzle database migrations
```

### Key Design Patterns
- **Monorepo Structure**: Single repository with client, server, and shared code
- **Schema-First Validation**: Drizzle schemas generate both TypeScript types and Zod validators
- **Path Aliases**: `@/` for client code, `@shared/` for shared code
- **Theme System**: CSS custom properties with light/dark mode toggle
- **Parallax Effects**: Section-based parallax using Framer Motion's useScroll/useTransform hooks; background elements (blurred gradient blobs) move at different speeds than content to create depth; hero section has multi-layer cloud parallax with fade effects

## External Dependencies

### Database
- **PostgreSQL**: Primary database (configured via `DATABASE_URL` environment variable)
- **Drizzle Kit**: Database migration and schema push tooling

### Third-Party Services (configured but may need API keys)
- **OpenAI**: AI capabilities integration
- **Google Generative AI**: Alternative AI provider
- **Stripe**: Payment processing
- **Nodemailer**: Email delivery

### Session Management
- **express-session**: Server-side sessions
- **connect-pg-simple**: PostgreSQL session store

### Key NPM Packages
- **react-day-picker**: Calendar component
- **embla-carousel-react**: Carousel functionality
- **recharts**: Data visualization charts
- **vaul**: Drawer component
- **input-otp**: OTP input handling