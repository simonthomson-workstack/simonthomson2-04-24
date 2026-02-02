# Everperform

## Overview

Everperform is an AI-powered workforce intelligence platform that unites performance, wellbeing, and compliance data into a single platform. The application provides organizations with the "EP Score" - a unified metric linking performance, wellbeing, and compliance across all organizational levels. The platform targets HR leaders, board directors, people managers, and compliance officers with features including predictive analytics, psychosocial risk management, WHS compliance automation, and real-time dashboards.

### Website Pages
- **Home** (`/`) - Hero, trust logos, stats, platform features, EP Score, industries preview, ROI calculator, testimonials, integrations, CTA
- **Industries** (`/industries`) - 8 industry profiles (Healthcare, Financial Services, Manufacturing, Technology, Government, Professional Services, Retail, Education) with challenges, solutions, and compliance info
- **Solutions** (`/solutions`) - Role-based solutions for HR Leaders, Board Directors, and People Managers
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
- **Animations**: Framer Motion for page transitions and interactions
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

## Design System

### Everperform Design System Integration
The site implements the Everperform Design System with the following tokens:

**Typography:**
- Primary font: Open Sans (fallback for Open Sauce One)
- Monospace: Courier New
- Typography scale utilities: `.text-display-1`, `.text-display-2`, `.text-heading-1` through `.text-heading-4`, `.text-body`, `.text-body-large`, `.text-body-small`

**Brand Palette (CSS variables):**
- `--brand-50` through `--brand-950`: Purple/indigo brand colors
- `--brand-600`: Primary brand color (#3831FA equivalent)
- Dark mode equivalents for all brand colors

**Design Tokens:**
- Text colors: `--text-primary`, `--text-subtle`, `--text-placeholder`, `--text-reverse`
- Background: `--background-2`, `--background-3`, `--background-panel`
- Borders: `--border-lowContrast`, `--border-mediumContrast`, `--border-highContrast`
- Shadows: `--shadow-soft`, `--shadow-breadcrumb`
- Spacing: Modal sizes from 384px to 704px

**Utility Classes:**
- Gradients: `.gradient-ai-summary`, `.gradient-reports-paywall`
- Shadows: `.shadow-soft`, `.shadow-breadcrumb`
- Transitions: `.transition-default` (200ms), `.transition-expand` (300ms)
- Glass effects: `.glass`, `.glass-heavy`, `.glass-card`, `.glass-nav`, `.glass-button`

**Apple Glass Mode:**
- Frosted glass aesthetic with backdrop-blur (12px-24px)
- Semi-transparent backgrounds with subtle borders
- Applied to navigation, cards, dropdowns, footer