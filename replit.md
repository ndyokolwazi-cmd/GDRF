# Global Disaster Relief Foundation (GDRF) Website

## Overview

This is a full-stack web application for the Global Disaster Relief Foundation (GDRF), a nonprofit organization registered in South Africa. The application serves as the foundation's digital presence, providing information about their mission, work, and enabling community engagement through contact forms and blog content.

## System Architecture

The application follows a modern full-stack architecture with clear separation between frontend and backend components:

- **Frontend**: React-based SPA using Vite for build tooling
- **Backend**: Express.js REST API server
- **Database**: PostgreSQL with Drizzle ORM
- **UI Framework**: Tailwind CSS with shadcn/ui components
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for client-side routing

## Key Components

### Frontend Architecture
- **React 18** with TypeScript for type safety
- **Vite** as the build tool and development server
- **Tailwind CSS** with custom design system using CSS variables
- **shadcn/ui** component library for consistent UI components
- **Wouter** for lightweight client-side routing
- **TanStack Query** for efficient server state management and caching
- **React Hook Form** with Zod validation for form handling

### Backend Architecture
- **Express.js** server with TypeScript
- **RESTful API** design with structured endpoints
- **Drizzle ORM** for type-safe database interactions
- **Neon Database** (PostgreSQL) as the primary data store
- **Repository pattern** implemented through storage layer abstraction

### Database Schema
The application uses three main entities:
- **Users**: Basic user authentication system
- **Contact Messages**: Stores inquiries and contact form submissions
- **Blog Posts**: Content management for news and updates with featured post support

## Data Flow

1. **Client Requests**: Frontend makes API calls using TanStack Query
2. **API Layer**: Express routes handle requests and validation
3. **Business Logic**: Storage layer abstracts database operations
4. **Database**: Drizzle ORM manages PostgreSQL interactions
5. **Response**: JSON responses sent back to client
6. **State Management**: TanStack Query handles caching and synchronization

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: PostgreSQL database connectivity
- **drizzle-orm**: Type-safe ORM for database operations
- **@tanstack/react-query**: Server state management
- **@radix-ui/***: Accessible UI primitives
- **react-hook-form**: Form handling and validation
- **zod**: Runtime type validation

### Development Tools
- **TypeScript**: Static type checking
- **Vite**: Fast build tool and dev server
- **ESBuild**: Fast JavaScript bundler for production
- **Tailwind CSS**: Utility-first CSS framework

## Deployment Strategy

The application is configured for deployment on Replit with the following setup:

### Development Mode
- **Command**: `npm run dev`
- **Port**: 5000
- **Features**: Hot module replacement, development error overlay

### Production Build
- **Build**: `npm run build` - Builds both frontend (Vite) and backend (ESBuild)
- **Start**: `npm run start` - Runs the production server
- **Deployment**: Autoscale deployment target on Replit

### Environment Configuration
- **Database**: Requires `DATABASE_URL` environment variable
- **Modules**: Node.js 20, Web, PostgreSQL 16
- **File Structure**: Separates client and server code with shared schemas

## Recent Changes

✓ Updated homepage tagline to "Empowering Communities, Restoring Lives"
✓ Restructured focus areas to three key programs: Disaster Preparedness, Skills Development, and Community Upliftment
✓ Added Nelson Mandela quote and Ubuntu philosophy to About page
✓ Created dedicated Computer Centre page with program details
✓ Added Featured Programs section with Computer Centre and Nelson Mandela Capture Site Partnership highlights
✓ Implemented Get Involved section with four CTAs: Donate, Volunteer, Partner, and Sponsor
✓ Updated impact statistics to reflect actual numbers (400+ students, 10+ emergency responses)
✓ Enhanced social media links in footer with proper accessibility and engagement messaging
✓ Updated navigation to include Computer Centre as a dedicated page
✓ Created comprehensive Gallery page with image filtering by categories (Community Upliftment, Skills Development, Disaster Preparedness, Fundraising)
✓ Replaced generic stock images in "Our Work" page with actual GDRF campaign photos
✓ Added modal functionality for full-size image viewing in gallery
✓ Integrated Gallery link in navigation menu and footer
✓ Created dedicated Archives page for storing newsletters, reports, and historical documents
✓ Added Archives tab to main navigation and footer links
✓ Implemented search and filter functionality for archive documents
✓ Added July 2025 newsletter content to News section covering fire incident and Mandela Month activities
✓ Added 10 new fundraising images to Gallery from Charity Golf Day 2024 event
✓ Organized all golf day photos under unified "Charity Golf Day 2024" naming convention
✓ Added 5 Nelson Mandela Day 2025 images showcasing July 18th partnership with Mandela Capture Site
✓ Documented educational programs, school learner participation, and community garden initiatives
✓ Added 3 additional Nelson Mandela Day images from July 19th Owethu Waste Group partnership
✓ Featured Ekujabuleni Children's Home donation and snack pack distribution activities
✓ Created promotional banner system for October 3rd Golf Day with dismissible overlay
✓ Integrated SnapScan QR code for donations and banking details on Contact page
✓ Added Golf Day inquiry option to contact form for event registration
✓ Created Campaigns page with Giving Tuesday 2025 Hygiene Pack Initiative
✓ Updated social media links site-wide (Instagram: @gdrf_npc, Facebook: Global Disaster Relief Foundation)
✓ Added Nov-Dec 2025 Festive Newsletter covering Giving Tuesday, Old Mutual donation, and 2026 plans
✓ Created rotating holiday closure carousel banner (December 2025 closure, January 2026 reopening, festive greetings)

## Changelog

```
Changelog:
- December 20, 2025. Added holiday closure carousel banner, updated social media links, added Nov-Dec 2025 newsletter
- June 24, 2025. Initial setup and content updates per user requirements
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
```