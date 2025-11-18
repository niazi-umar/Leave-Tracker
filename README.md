# Leave Tracker

A simple leave management application for a small construction company, built with Next.js and TypeScript.

## Phase 1: Task Management

This is the initial version with basic task management functionality. Future versions will expand into full leave request management with database persistence, authentication, and approval workflows.

## Prerequisites

- Node.js 18 or higher
- npm or yarn

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Current Features

- Add tasks with a simple form
- View list of all tasks
- Delete individual tasks
- In-memory state management (no persistence yet)

## What's Next?

See the roadmap in `app/page.tsx` comments for planned features:
- Transform tasks into leave requests
- Add database integration (Supabase/Postgres)
- Implement authentication and authorization
- Build approval workflow for managers
- Create calendar view for leave visualization

## Project Structure

```
/app
  layout.tsx      - Root layout
  page.tsx        - Main task management page
  globals.css     - Global styles
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
