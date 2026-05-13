# Hintro Frontend Dashboard

A complete, production-quality frontend dashboard application built for Hintro, matching the provided Figma design and integrating with the mock backend API.

## Features

- **Pixel-Perfect UI**: Built with Tailwind CSS and CSS variables for a consistent, responsive design system.
- **Dynamic User States**: Toggle between User 1 (Empty States) and User 2 (Active Data) to test UI variations directly from the Navbar.
- **Robust API Integration**: Uses Axios and TanStack Query (React Query) for efficient data fetching, caching, and state management.
- **Feedback Flow**: Sidebar includes a functional feedback modal that persists data to `localStorage` and includes smooth success animations via Framer Motion.
- **Data Formatting**: Automatically formats API data (e.g., converting 3871 seconds to "1 hr 4 mins").
- **Responsive Design**: Adapts gracefully to mobile, tablet, and desktop viewports.

## Tech Stack

- **React 18** (TypeScript)
- **Vite** (Build Tool)
- **Tailwind CSS v4** (Styling & Theming)
- **React Router v6** (Navigation)
- **Axios** (API Client)
- **TanStack Query v5** (Server State Management)
- **Framer Motion** (Animations & Transitions)
- **Lucide React** (Icons)

## Project Architecture

```text
src/
 ├── api/             # Axios client configuration
 ├── components/
 │    ├── common/     # Reusable UI components (Cards, Skeletons, Empty States)
 │    ├── dashboard/  # Dashboard-specific components (Stats Grid, Call History)
 │    ├── feedback/   # Feedback modal flow
 │    └── layout/     # App Layout, Sidebar, Navbar
 ├── hooks/           # Custom React Query hooks for API endpoints
 ├── pages/           # Route components (DashboardHome)
 ├── store/           # Global Context (User toggle state)
 ├── types/           # TypeScript interfaces for API responses
 ├── utils/           # Helper functions for date/time formatting
 ├── index.css        # Global styles and Tailwind theme variables
 └── main.tsx         # App entry point with Providers
```

## Setup & Run Instructions

### 1. Install Dependencies

Ensure you have Node.js installed, then run:

```bash
npm install
```

### 2. Run the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### 3. Build for Production

```bash
npm run build
```

This will create an optimized production bundle in the `dist` directory.

## Assumptions & Decisions

- **Routing**: Setup a basic `react-router-dom` structure. The sidebar links for "Call History" and "Settings" are routed to placeholder pages since only the Dashboard was specified in detail.
- **User Toggle**: To meet the requirement of testing both `u1` and `u2`, a quick toggle was added to the Navbar. This updates the global context and triggers a refetch of all React Query data automatically.
- **Styling**: Leveraged CSS variables inside `@theme` for Tailwind CSS v4, allowing for a highly extensible and non-hardcoded color palette.
- **Feedback**: The feedback data is stored locally as stringified JSON in `localStorage` under the key `hintro_feedback` to persist across page reloads.

## Deployment

This project can be easily deployed to Vercel, Netlify, or any static hosting provider.
Simply connect the repository and set the build command to `npm run build` and the output directory to `dist`.
