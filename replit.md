# Everperform

## Overview

Everperform is an AI-powered workforce intelligence platform that unifies performance, wellbeing, and compliance data into a single "EP Score." Its core purpose is to provide organizations with predictive analytics, psychosocial risk management, WHS compliance automation, and real-time dashboards. The platform targets HR leaders, board directors, people managers, and compliance officers, aiming to enhance organizational transparency, drive strategic success, and cultivate a healthy, compliant, and high-performing workforce. Everperform aspires to be the leading platform for comprehensive workforce intelligence, enabling data-driven decision-making across all organizational levels.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Framework and Core Technologies
The project is built on **Next.js 16.2.1** utilizing the App Router and Turbopack, with **React 19** and TypeScript. State management is handled by **TanStack React Query** for server state. Styling is implemented with **Tailwind CSS**, leveraging CSS variables for dynamic theming (light/dark mode). **shadcn/ui** (built on Radix UI primitives) provides UI components, and **Framer Motion** is used for animations, transitions, and parallax effects. Forms are managed with **React Hook Form** and validated using **Zod**.

### API and Data Layer
API routes are implemented using **Next.js Route Handlers**. A `middleware.ts` file handles redirects. The data layer uses **Drizzle ORM** with a PostgreSQL dialect, with schemas defined in `shared/schema.ts` and Zod validators generated from these schemas.

### Project Structure
The project follows a modular structure with pages and layouts in `app/`, shared components in `components/`, static data in `data/`, custom hooks in `hooks/`, utility functions in `lib/`, database schemas and validators in `shared/`, static assets in `public/`, and TypeScript definitions in `types/`.

### Key Design Patterns
- **Schema-First Validation**: Drizzle schemas are the source of truth for types and Zod validators.
- **Path Aliases**: `@/` for cleaner imports.
- **Theme System**: CSS custom properties enable dynamic theming.
- **Server Components**: Default rendering for pages, with `"use client"` for interactive elements.
- **Parallax Effects**: Utilized for visual depth and engagement.

### Feature Specifications
- **Website Pages**: Comprehensive static and dynamic pages for marketing, solutions, industries, resources, partners, and interactive tools.
- **Collateral Generation**: Tools to generate printable sales documents (PDFs).
- **Interactive Tools**: Includes a "Manager's Signal Toolkit" and an "ROI Calculator."
- **Dynamic Content**: Industry-specific pages (`/industry/*`) use a shared template.
- **Access Control**: Specific pages are token-gated or hidden.
- **WorkSafe Framework Interactive Model**: An interactive public resource at `/resources/worksafe/` detailing the WorkSafe Victoria psychosocial hazards framework, including hazard cards, a phase explorer, and a Psychosocial Safety Hub directory.
- **Partnership Proposal Pages**: Dedicated, often hidden, pages for specific partners (e.g., NAB, CNX2, Watpac, Master Builders Victoria, Explorers Early Learning, Howden, Marsh) showcasing tailored proposals for High Performance Professionals (HPP) programs and workforce intelligence solutions. These pages often feature custom branding, timelines, investment calculators, and lead capture forms. The Explorers Early Learning page (`/partners/explorers`) is an early childhood education sector-specific hidden partner page with psychosocial safety compliance focus, stakeholder benefit matrices, annual survey comparison, and a lead capture form. The Howden page (`/partners/howden`) is a people risk advisory co-brand page. The Marsh page (`/partners/marsh`) is a strategic institutional briefing for Marsh Pacific leadership (JPW and Damien Honan) positioning Everperform as the workforce intelligence layer — featuring eight scroll sections: Hero, The Inflection (animated stat cards), Industry Risk Atlas (interactive Recharts), AI-Generated Claims Crisis (FWC line chart + Justice Hatcher quote), Everperform Architecture (Signal/Action/Trust panels + comparison table), Use Cases for Marsh (4 cards), The Opportunity (3 numbered bullets + Why Now), and Contact (presenter cards + lead capture form with HubSpot integration). Page is noindex/nofollow, schema: `marshLeads` table, API: POST `/api/marsh-lead`, env vars: `MARSH_HUBSPOT_PORTAL_ID`, `MARSH_HUBSPOT_FORM_GUID`, `NEXT_PUBLIC_WADE_EMAIL`, `NEXT_PUBLIC_WADE_MOBILE`, `NEXT_PUBLIC_WADE_LINKEDIN`, `NEXT_PUBLIC_MATT_EMAIL`, `NEXT_PUBLIC_MATT_MOBILE`, `NEXT_PUBLIC_MATT_LINKEDIN`. The Marsh2 page (`/partners/marsh2`) is a second distinct strategic briefing — "People Risk Intelligence Layer" positioning — with animated canvas node-network hero, The Inflection (count-up stat cards), Industry Risk Atlas (6-industry Recharts selector), AI Claims Crisis (FWC line chart + Justice Hatcher quote + anonymous-platform critique), Signal/Action/Trust org hierarchy visualisation + comparison table, 4 use-case cards, Why Now 3-column section, and Contact (Wade & Matt presenter cards with photos/email/mobile/LinkedIn + lead capture form reusing `/api/marsh-lead`). noindex/nofollow. Assets: `Marsh-Logo-New_1776853746786.png`, `Marsh_M_logo_1776853746787.png`.
- **Pricing Page**: A comprehensive `/pricing/` page with multi-tier plans, user role pricing, a collapsible feature comparison, add-ons, an interactive price builder, and an email quotation feature.
- **EP Score**: The platform's core metric integrating performance, wellbeing, and compliance data.
- **AI Studio**: A no-code platform for custom automation and AI agents.
- **Product Page Dashboard Section**: A snap-scroll product tour showcasing key dashboard features.
- **PSH Compliance Offer Page**: A post-event offer page with event recap, hazard grid, authority carousel, pricing tiers, and a lead capture form.
- **Psychosocial Safety Centre**: A comprehensive resource section at `/resources/psychosocial-safety/` with sub-pages covering an overview, Australian and global regulators, physical vs. psychological data, resources, stakeholders, Everperform's solution, and an in-depth assessment section. The assessment section includes comparisons of global instruments and an interactive compliance readiness self-assessment.

## External Dependencies

### Database
- **PostgreSQL**: Primary relational database.
- **Drizzle Kit**: Used for database schema management and migrations.

### Third-Party Services
- **OpenAI**: AI capabilities.
- **Google Generative AI**: Alternative AI provider.
- **Stripe**: Payment processing.
- **Nodemailer**: Email delivery.
- **Intercom**: Customer support chat (conditionally loaded).
- **PostHog**: Product analytics (conditionally loaded).

### Key NPM Packages
- **next**: Full-stack React framework.
- **react-day-picker**: Calendar component.
- **embla-carousel-react**: Carousel functionality.
- **recharts**: Data visualization.
- **vaul**: Drawer component.
- **input-otp**: OTP input handling.
- **react-use-intercom**: Intercom integration.
- **posthog-js / @posthog/react**: PostHog analytics integration.