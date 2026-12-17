# Quest Learner Readiness Application

A **mobile-first React + TypeScript dashboard** that visualizes learner readiness, activities, and rule-based insights using structured dummy data.

---

## Features Overview

- Readiness dashboard with score visualization and progress messaging
- Skill breakdown with a score and status for each skill, sortable by strongest or focus first
- Coach insight that links to the skill to focus on next
- School grade and stage (for example, Grade 11, senior school)
- “Up next” recommendations and a full activities list, with overdue deadlines marked
- Keyboard and screen reader support, and reduced motion when the device asks for it
- Centralized icon system
- Modular UI components with clear separation of concerns
- Mobile-first layout with responsive extension points
- Typed dummy data simulating real API responses

---

## Tech Stack

- **React + TypeScript**
- **Vite**
- **Tailwind CSS**
- **React Router**
- **lucide-react** (icons)
- **Vitest** (unit tests)
- Local JSON files as mock APIs

---

## Getting Started (Local Setup)

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm or pnpm

### Installation

```bash
git clone git@github.com:kenyansa/quest-demo-learner-readiness-application.git
OR
git clone https://github.com/kenyansa/quest-demo-learner-readiness-application.git
cd quest-demo-learner-readiness-application
npm install

```

### Running Locally

```bash
npm run dev
```

The application runs at http://localhost:5175

### Checks

```bash
npm test
npm run lint
npm run build
```

---

## Project Walkthrough

▶️ [Watch the 5 minute Loom walkthrough](https://www.loom.com/share/f481e7981d5745219f4f9cfd664a9a17)

The video shows an earlier version. Since then, levels became school grades, the Journey and Achievements placeholders were removed, and the Activities page, skill status labels and sorting were added.

## UI & Component Architecture

### UI Primitives (`components/ui`)

Reusable, stateless UI building blocks such as **Button**, **Card**, **Badge**, **Progress**, and **Avatar**.  
These components are style-driven and shared across the application to ensure visual consistency and reusability.

### Dashboard Components (`components/dashboard`)

Feature-level components responsible for composing UI primitives into meaningful dashboard sections:

- **Cards**: Readiness summary, coach insight, and “Up next”
- **Skills**: Skill breakdown and per-skill rows
- Supporting visual components such as progress rings and contextual messages

### Layouts (`layouts`)

Shared application scaffolding:

- `AppLayout` composes the overall page structure
- `Sidebar`, `MobileNav`, and `Topbar` provide responsive navigation depending on screen size

### Pages (`pages`)

Route-level containers responsible for:

- Composing layout and feature components
- Selecting and passing data
- Acting as navigation boundaries

Each route has its own folder. Files use kebab-case, and imports from another folder use the `@/` alias for `src/`.

### Routing (`routes`)

Centralized routing configuration using React Router, including a fallback **NotFound** route for all invalid paths.

---

## Dummy Data & Data Flow

### Data Sources

Located in `src/json/`:

- `readiness.json` – readiness scores and skill metrics
- `activities.json` – recommended, optional and deadline activities

The learner's grade is a number from 7 to 12. `lib/grade.ts` turns it into a label and school stage:

```json
{
  "learner": {
    "id": "learner_001",
    "name": "Amani K.",
    "grade": 11,
    "gradeEndsOn": "2027-11-01"
  }
}
```

### Usage Pattern

- Imported via helper functions in `utils/mock.ts`
- Strongly typed using shared interfaces from `types/`
- Treated as immutable API responses to mirror real backend integration

## Business Logic & Utilities

### Insights Computation (`lib/insights.ts`)

Encapsulates derived logic away from UI components:

- Finds the strongest skill and the skill to focus on next
- Writes the message from the gap between them, with a different message when scores are within 15 points
- Returns nothing when there are no skills, and the card is hidden

This approach keeps components declarative and makes the logic easily testable or replaceable with server-side insights.

---

## Styling

- Tailwind CSS with a global stylesheet (`globals.css`)
- Brand colours defined once as theme tokens in its `@theme` block
- Neutral background color and full-height layout
- Mobile-first styling approach with responsive breakpoints

---

## Assumptions & Trade-offs

### Assumptions

- Data structure is stable and controlled
- Single-user context (no authentication or authorization)
- Client-side computation is sufficient for insights

### Trade-offs

- No global state management library (kept intentionally lightweight)
- No real backend or persistence layer
- Minimal animation to prioritize clarity and maintainability
- CSS and SVG instead of a chart library, because there is one snapshot of four scores
- Skill and overall statuses come from the JSON, as they would from an API, and are not recalculated from scores

---

## Extension Ideas

### Real API Integration

- Replace JSON files with REST or GraphQL endpoints
- Introduce data fetching libraries such as React Query or SWR

### Scalability

- Transition to a feature-based module structure as the app grows
- Add route guards and role-based layouts

### Responsiveness

- Enhanced tablet and large-screen layouts
- Progressive disclosure patterns for mobile views

### Performance

- Memoization for derived and expensive computations
- Code splitting at the route level

## Why these architectural decisions?

- Prioritized clarity, scalability, and maintainability over premature complexity
- Separated UI primitives from feature-level components to encourage reuse and consistent styling
- Extracted business logic (e.g. insight computation) into utility modules to keep components declarative
- Clearly delineated layouts, pages, and routing to mirror real-world application scaling
- Chose patterns that support team growth and feature expansion while remaining appropriate for the interview scope

---
