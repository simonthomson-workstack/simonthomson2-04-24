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

### Landing Page Structure (Home)
The home page follows a narrative arc: Hero → Origin Story → Problem → Near-Miss Moment → Solution Framework → How It Works → ROI Calculator → Platform Deep Dive → Industry Solutions → Final CTA. Key new sections include:
- **Origin Story** (`components/origin-story-section.tsx`): Editorial section with Manifesto content and Wade Keenan pull quote.
- **Problem** (`components/problem-section.tsx`): Two-column layout with "Do you see me" child image and problem list.
- **Near-Miss Moment** (`components/near-miss-section.tsx`): Dark section with resignation signals headline and counter statistic.
- **Solution Framework** (`components/solution-framework-section.tsx`): Unified section merging ThreePillars, CategorySection, and EPScoreSection with "THE FORMULA" label and reframed pillar names (Adaptability, Utilisation, Productivity).
- Platform tabs order: Wellbeing → Performance → Compliance → AI Engine.

### Feature Specifications
- **Website Pages**: Comprehensive static and dynamic pages for marketing, solutions, industries, resources, partners, and interactive tools.
- **Collateral Generation**: Tools to generate printable sales documents (PDFs).
- **Interactive Tools**: Includes a "Manager's Signal Toolkit" and an "ROI Calculator."
- **Dynamic Content**: Industry-specific pages (`/industry/*`) use a shared template.
- **Access Control**: Specific pages are token-gated or hidden.
- **WorkSafe Framework Interactive Model**: An interactive public resource at `/resources/worksafe/` detailing the WorkSafe Victoria psychosocial hazards framework, including hazard cards, a phase explorer, and a Psychosocial Safety Hub directory.
- **Partnership Proposal Pages**: Dedicated, often hidden, pages for specific partners (e.g., NAB, CNX2, Watpac, Master Builders Victoria) showcasing tailored proposals for High Performance Professionals (HPP) programs and workforce intelligence solutions. These pages often feature custom branding, timelines, investment calculators, and lead capture forms.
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