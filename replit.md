# Everperform

## Overview

Everperform is an AI-powered workforce intelligence platform designed to integrate performance, wellbeing, and compliance data into a unified "EP Score." This platform aims to provide organizations with predictive analytics, psychosocial risk management, WHS compliance automation, and real-time dashboards. It targets HR leaders, board directors, people managers, and compliance officers, offering solutions to improve organizational transparency, drive strategic success, and ensure a healthy, compliant, and high-performing workforce. The project envisions becoming the leading platform for comprehensive workforce intelligence, enabling data-driven decision-making across all levels of an organization.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Routing**: Wouter
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode)
- **UI Components**: shadcn/ui (built on Radix UI primitives)
- **Animations**: Framer Motion for transitions, interactions, and parallax effects
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Framework**: Express.js 5.x on Node.js
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints
- **Build Process**: esbuild for server, Vite for client

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Defined in `shared/schema.ts`, shared between client and server
- **Validation**: Zod schemas generated from Drizzle schemas
- **Storage**: Interface-based storage abstraction with an in-memory implementation for flexibility

### Project Structure
- **Monorepo**: Client, server, and shared code in a single repository.
- **Client**: React frontend (`client/`)
- **Server**: Express backend (`server/`)
- **Shared**: Common code like database schemas and validators (`shared/`)
- **Migrations**: Drizzle database migrations (`migrations/`)

### Key Design Patterns
- **Schema-First Validation**: Drizzle schemas define types and Zod validators.
- **Path Aliases**: For organized imports (`@/`, `@shared/`).
- **Theme System**: CSS custom properties for dynamic theming.
- **Parallax Effects**: Utilizes Framer Motion for depth and engaging visuals.

### Feature Specifications
- **Website Pages**: A comprehensive set of static and dynamic pages covering marketing, solutions, industries, resources, partner information, and interactive tools.
- **Collateral Generation**: Tools for generating printable sales documents (sales decks, capability statements) as PDFs.
- **Interactive Tools**: Includes a "Manager's Signal Toolkit" for guided conversations and an "ROI Calculator".
- **Dynamic Content**: Industry-specific pages (`/industry/*`) use a shared template with tailored content.
- **Access Control**: Specific pages (e.g., `/eli`, `/partners/forvismazars`) are hidden or token-gated.
- **NAB HPP Partnership**: Hidden partnership proposal pages for NAB × Eveda × Everperform "High Performance Professionals" program:
  - `/partners/NAB-HPP/` (alias `/partners/eveda/`) — Premium dark landing page with partnership overview, pilot timeline, interactive pricing calculator, portal mockup, and exclusive events
  - `/partners/NAB-HPP/Performer/` — Full individual health & wellbeing dashboard with: persona selector (50 HubX personas), Body section (body composition, cardiovascular, blood lipids, liver/kidney function, respiratory, urine analysis with color-coded risk bands), Mind section (Everperform synthesised wellbeing, psychosocial safety, engagement, stress, work-life balance, resilience), combined Body & Mind composite score, device integrations (Oura Ring sleep/readiness/HRV, Apple Watch activity rings/resting HR/VO₂ max/steps), 6-month trend charts (Recharts), goal-setting cards with progress bars, upcoming appointments panel, and privacy controls with data sharing toggles
  - `/partners/coach/` — Team coach monitoring dashboard with heatmap table, risk distribution overview, search/filter/sort, and click-through to individual performer views
  - Shared data: `client/src/data/nab-hpp-data.ts` contains 50 persona profiles, heatmap scoring, metric labels/units, and risk color mappings parsed from the Eveda HubX Excel workbook
- **EP Score**: Core metric unifying performance, wellbeing, and compliance data.
- **AI Studio**: No-code platform for custom automation and AI agents.

## External Dependencies

### Database
- **PostgreSQL**: Primary data store.
- **Drizzle Kit**: For database schema management and migrations.

### Third-Party Services
- **OpenAI**: For AI capabilities.
- **Google Generative AI**: Alternative AI provider.
- **Stripe**: For payment processing.
- **Nodemailer**: For email delivery.

### Session Management
- **express-session**: Server-side session management.
- **connect-pg-simple**: PostgreSQL store for sessions.

### Key NPM Packages
- **react-day-picker**: Calendar component.
- **embla-carousel-react**: Carousel functionality.
- **recharts**: Data visualization.
- **vaul**: Drawer component.
- **input-otp**: OTP input handling.