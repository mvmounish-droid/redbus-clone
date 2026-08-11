# redBus Clone - Bus Ticket Booking Platform

A full-featured bus ticket booking application inspired by redBus, India's largest online bus ticket booking platform. Built with Next.js 16, TypeScript, Tailwind CSS, Prisma, and shadcn/ui.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)
![Prisma](https://img.shields.io/badge/Prisma-6-2d3748?logo=prisma)
![shadcn/ui](https://img.shields.io/badge/shadcn/ui-latest-black)

## Features

- **City Search** - Search from 20+ Indian cities with auto-complete
- **Bus Search** - Find buses across 15 popular routes with 75+ buses
- **Advanced Filters** - Filter by bus type, departure time, price range, and sort options
- **Seat Selection** - Interactive seat map with visual availability (Sleeper & Seater layouts)
- **Booking Flow** - Complete passenger details form with validation
- **Payment Simulation** - Demo payment page with fare breakdown
- **Booking Confirmation** - Digital ticket with booking reference, journey & passenger details
- **Responsive Design** - Fully responsive from mobile to desktop
- **Toast Notifications** - Real-time feedback using Sonner

## Tech Stack

| Technology | Purpose |
|-----------|----------|
| Next.js 16 (App Router) | Full-stack React framework |
| TypeScript 5 | Type-safe development |
| Tailwind CSS 4 | Utility-first styling |
| shadcn/ui | UI component library |
| Prisma ORM | Database management (SQLite) |
| Zustand | Client-side state management |
| Lucide React | Icon library |
| Framer Motion | Animations |
| date-fns | Date utilities |

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Main page (SPA with view routing)
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   └── api/
│       ├── buses/route.ts    # Bus search API
│       ├── booking/route.ts  # Booking API
│       ├── cities/route.ts   # Cities API
│       └── seats/route.ts    # Seat availability API
├── components/
│   ├── redbus/
│   │   ├── SearchHeader.tsx       # Search bar with city/date pickers
│   │   ├── SearchResults.tsx      # Results list with filters
│   │   ├── FilterPanel.tsx        # Sort & filter sidebar
│   │   ├── BusCard.tsx            # Individual bus result card
│   │   ├── SeatSelector.tsx       # Interactive seat map
│   │   ├── BookingForm.tsx        # Passenger details & payment
│   │   ├── BookingConfirmation.tsx # Ticket/confirmation page
│   │   └── HeroSection.tsx        # Landing page content
│   └── ui/                    # shadcn/ui components
├── store/
│   └── bus-store.ts          # Zustand state management
├── lib/
│   ├── db.ts                 # Prisma client
│   └── utils.ts              # Utility functions
prisma/
├── schema.prisma             # Database schema
└── seed.ts                   # Seed data script
```

## Getting Started

### Prerequisites

- Node.js 18+
- Bun (recommended) or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/redbus-clone.git
cd redbus-clone

# Install dependencies
bun install

# Set up database
bun run db:push

# (Optional) Seed the database with sample data
npx tsx prisma/seed.ts

# Start development server
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

Create a `.env` file in the root:

```env
DATABASE_URL="file:./db/custom.db"
```

## Database Schema

The application uses the following models:

- **City** - Indian cities with state information
- **BusOperator** - Bus operator companies with ratings
- **Bus** - Bus details (type, capacity, amenities)
- **Route** - Route schedules (from/to, times, prices, dates)
- **Seat** - Individual seat configuration and availability
- **Booking** - Booking records with passenger details

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cities` | List all available cities |
| GET | `/api/buses?from=X&to=Y&date=Z` | Search buses with filters |
| GET | `/api/seats?busId=X` | Get seat layout for a bus |
| POST | `/api/booking` | Create a new booking |

## Sample Data

The seed script creates:
- 20 Indian cities
- 10 bus operators
- 75 buses across 15 popular routes
- 8 days of schedule data
- ~2500 seats with realistic availability

## Popular Routes Included

- Mumbai ↔ Pune, Goa
- Bangalore ↔ Chennai, Mysore, Hyderabad, Mangalore
- Delhi ↔ Jaipur, Lucknow
- Chennai ↔ Coimbatore, Trivandrum
- Hyderabad ↔ Vizag
- And more...

## License

MIT

---

Built as a demonstration project. Not affiliated with redBus or ibibo Group.
