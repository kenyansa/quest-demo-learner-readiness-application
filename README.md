# Quest Learner Readiness Application

A **mobile-first React + TypeScript dashboard** that visualizes learner readiness, activities, and a goal-based plan using structured dummy data.

---

## Features Overview

The app answers four questions, in this order:

1. **How ready am I?** An overall score in plain words.
2. **Ready for what?** The learner picks a goal: university, technical college, a job or a business. Each goal has its own target for every skill.
3. **What should I do next?** One activity with clear steps, chosen from the skill furthest from its target.
4. **Where am I strong, and where can I grow?** Every skill against its target, with a page showing what makes up the score.

Also included:

- Readiness compass: one quadrant per skill, with a line marking the goal
- Activities with steps, deadlines, "mark as done" and undo
- The goal and finished activities are remembered on the device
- Keyboard and screen reader support, and reduced motion when the device asks for it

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

The video shows an earlier version, before goals, the readiness compass and activity steps were added.

## UI & Component Architecture

### UI Primitives (`components/ui`)

Reusable, stateless UI building blocks such as **Button**, **Card**, **Badge**, **Progress**, and **Avatar**.  
These components are style-driven and shared across the application to ensure visual consistency and reusability.

### Dashboard Components (`components/dashboard`)

Feature-level components that build the dashboard from the primitives:

- **Readiness hero**: the score, the goal picker and the readiness compass
- **Next move**: the focus skill and one activity
- **Skill breakdown**: each skill against its target
- **Activity card and list**: shared by the dashboard, activities and skill pages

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

- `readiness.json` – the learner, overall score, and each skill with the areas behind its score
- `goals.json` – the goals and their target for each skill
- `activities.json` – activities with steps. One with a `dueDate` is a deadline

```json
{
  "id": "work",
  "label": "Find a job",
  "shortLabel": "work",
  "targets": { "academics": 55, "career_skills": 80, "life_skills": 80, "entrepreneurship": 50 }
}
```

The targets are sample values, not official entry requirements. Tests check that area scores average to the skill score, and skill scores to the overall score.

### Usage Pattern

- Imported via helper functions in `utils/mock.ts`
- Strongly typed using shared interfaces from `types/`
- Treated as immutable API responses to mirror real backend integration

## Business Logic & Utilities

Pure functions in `lib/`, each with unit tests:

- `goal-fit.ts` compares skills with the goal. The focus skill has the widest gap, and the lowest score breaks a tie.
- `activities.ts` puts each activity in one group: deadlines, picked for your goal, more to try, or done.
- `persistent-store.ts` keeps a small value in `localStorage`. It ignores invalid data and still works when storage is blocked.

Statuses such as "On target" are worked out from scores and never stored, so they cannot disagree with the data.

---

## Styling

- Tailwind CSS with a global stylesheet (`globals.css`)
- Headings use Bricolage Grotesque, self-hosted under the SIL Open Font License
- Brand colours defined once as theme tokens in its `@theme` block
- Neutral background color and full-height layout
- Mobile-first styling approach with responsive breakpoints

---

## Assumptions & Trade-offs

### Assumptions

- Data structure is stable and controlled
- Single-user context (no authentication or authorization)
- Client-side computation is sufficient for comparing skills with goals

### Trade-offs

- No state management library. Two small stores use React's `useSyncExternalStore`
- No backend. The goal and finished activities live in `localStorage`, so they stay on one device
- Minimal animation to prioritize clarity and maintainability
- CSS and SVG instead of a chart library, because there is one snapshot of four scores
- Finishing an activity does not change a score, because scores come from the school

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
- Extracted business logic (e.g. comparing skills with a goal) into utility modules to keep components declarative
- Clearly delineated layouts, pages, and routing to mirror real-world application scaling
- Chose patterns that support team growth and feature expansion while remaining appropriate for the interview scope

---
