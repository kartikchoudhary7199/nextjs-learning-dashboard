# Next-Gen Learning Dashboard

A futuristic student learning dashboard built with Next.js, Tailwind CSS, Supabase and Framer Motion.

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Supabase
- Framer Motion
- Lucide React
- Vercel

## Features

- Dark Bento Grid Dashboard
- Dynamic Course Data from Supabase
- Animated Progress Bars
- Interactive Sidebar Navigation
- Activity Heatmap Widget
- Responsive Layout
- Error Handling
- Loading Skeletons
- Framer Motion Animations

## Architecture

### Server Components
- Course data fetching from Supabase
- Initial page rendering

### Client Components
- Sidebar interactions
- Progress animations
- Hover animations

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

## Local Setup

```bash
npm install
npm run dev
```

## Deployment

Deployed using Vercel.

## Author

Kartik Choudhary