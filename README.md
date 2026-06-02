# EduVault Dashboard — Frontend Intern Challenge

A production-ready, dark-themed, responsive Bento Grid learning dashboard constructed with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Supabase SSR**.

---

## Key Features

1. **Aesthetic dark theme**: Customized charcoal (`#09090b`), slate, and dark zinc base styles with glowing borders and vibrant pink/purple mesh gradients.
2. **Responsive Bento Grid layout**:
   - **Desktop**: Full collapsible sidebar + 3-column Bento Grid.
   - **Tablet**: Collapsed icon-only sidebar + 2-column Grid.
   - **Mobile**: Sticky bottom navigation bar + single-column stack.
3. **Advanced Framer Motion Animations**:
   - Dynamic `layoutId` active indicators that slide smoothly between tabs.
   - In-view springs on progress bars (`stiffness: 300`, `damping: 20`) with 0 layout shift.
   - Staggered calendar pops inside the git-style Activity Grid.
4. **Supabase SSR Integrations**: Async cookie client instances built for server and client scopes using `@supabase/ssr`.
5. **Robust Developer Fallback**: A custom `error.tsx` boundary that provides helpful installation instructions AND an **interactive Developer Sandbox Mode** toggle that previews the entire dashboard using local mock data.

---

## Project Structure

```
frontend-intern-challenge/
├── app/
│   ├── favicon.ico
│   ├── globals.css         # Tailwind v4 theme configurations, grid patterns, mesh gradients
│   ├── layout.tsx          # Font loads (Outfit, Inter), SEO metadata, layout wrapper
│   ├── page.tsx            # RSC (Server Component) fetching courses from Supabase
│   ├── loading.tsx         # CLS-free pulse shimmer skeleton page
│   └── error.tsx           # Graceful error handler & active Developer Sandbox mockup
├── components/
│   ├── Sidebar.tsx         # Collapsible desktop, icon tablet, and mobile bottom bar
│   ├── HeroTile.tsx        # Welcome tile with calendar dates and flame pulse streak
│   ├── CourseGrid.tsx      # Responsive Bento wrapper for cards
│   ├── CourseCard.tsx      # Module cards with custom springs and dynamic icon lookup
│   └── ActivityTile.tsx    # Interactive git-style contribution calendar with hover tooltips
├── lib/
│   └── supabase/
│       ├── client.ts       # Browser client for client components
│       └── server.ts       # Server client using Next.js 15 cookies() handlers
├── types/
│   └── index.ts            # Type definitions for Course & SidebarItem
├── .env.example
├── next.config.ts
├── postcss.config.mjs
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites

Ensure you have **Node.js 18.x** or higher installed.

### 1. Database Setup

Create a new project on your [Supabase Dashboard](https://supabase.com) and execute the following queries in the **SQL Editor**:

```sql
-- 1. Create the courses table
create table courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer default 0 check (progress >= 0 and progress <= 100),
  icon_name text default 'book',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Seed mock courses data
insert into courses (title, progress, icon_name) values
  ('Advanced TypeScript Patterns', 85, 'terminal'),
  ('Responsive Web Architecture', 65, 'layout'),
  ('Fullstack Database Systems', 40, 'database'),
  ('AI-Agent Engineering with SDKs', 20, 'cpu'),
  ('Web Application Optimization', 50, 'globe'),
  ('Decentralized APIs & Security', 10, 'shield');
```

### 2. Install Project Dependencies

Run the following commands in the root of your project:

```bash
# Install packages
npm install
```

### 3. Environment Variables Configuration

Copy `.env.example` into a new `.env.local` file:

```bash
cp .env.example .env.local
```

Fill in your project credentials retrieved from the Supabase API settings:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key-here
```

### 4. Running the Development Server

Deploy the Next.js dev server:

```bash
npm run dev
```

Open your browser at [http://localhost:3000](http://localhost:3000) to view the application.

---

## Architecture & Performance Strategies

- **Zero Layout Shifts**: We mapped Lucide icons using a high-performance static dictionary mapping. This completely avoids dynamic dynamic importing jumps and minimizes bundle inflation.
- **Hardware Accelerated Animations**: All animations in Framer Motion target exclusively GPU-accelerated CSS properties (`transform` and `opacity`) to maintain 60 FPS transitions on mobile viewports.
- **Strict Server Components**: Course data fetching is executed on the server, serving pre-rendered semantic HTML and reducing clientside bundle weights.
- **Graceful DB Fallbacks**: If you launch the application without Supabase environment keys, the custom error page isolates the error and lets you preview the fully animated dashboard with local mock data at the click of a button!
