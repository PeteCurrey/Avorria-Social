# Avorria Social Studio

A premium agency SaaS CRM for social marketing — built with Next.js 14, powered by Claude AI.

## Quick Start

```bash
git clone https://github.com/YOUR_USERNAME/avorria-social.git
cd avorria-social
npm install
cp .env.local.example .env.local
# Add your Anthropic API key to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Demo Accounts

| Role         | Email                            | Password   | Access         |
|--------------|----------------------------------|------------|----------------|
| Owner        | alex@avorria.com                 | demo123    | Full access    |
| Manager      | priya@avorria.com                | demo123    | No admin       |
| Creator      | james@avorria.com                | demo123    | Content only   |
| Client Portal| portal@luminaryskincare.com      | client123  | Read-only view |

---

## Environment Variables

Create `.env.local` (copy from `.env.local.example`):

```env
NEXT_PUBLIC_ANTHROPIC_API_KEY=sk-ant-api03-...
```

Get your key at [console.anthropic.com](https://console.anthropic.com)

---

## Deploying to Vercel (Recommended — 2 minutes)

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Add environment variable: `NEXT_PUBLIC_ANTHROPIC_API_KEY`
4. Click Deploy ✓

---

## Deploying to Netlify

```bash
npm run build
# Drag the .next folder into Netlify dashboard
# OR connect your GitHub repo and set build command: npm run build
```

---

## Deploying to GitHub Pages

GitHub Pages doesn't natively support Next.js SSR. Use Vercel or Netlify instead, both have free tiers.

---

## Project Structure

```
avorria-social/
├── app/
│   ├── layout.js          # Root layout (fonts, metadata)
│   └── page.js            # Entry point → AppShell
├── src/
│   ├── components/
│   │   ├── ui/            # Shared design system (Button, Card, Modal, etc.)
│   │   ├── AppShell.js    # Root client component with all providers
│   │   ├── auth/          # Login page
│   │   ├── layout/        # Sidebar navigation
│   │   ├── clients/       # Client CRM + portal views
│   │   ├── content/       # AI Content Studio
│   │   ├── calendar/      # Content Calendar
│   │   ├── analytics/     # Analytics Dashboard
│   │   └── settings/      # Settings + Team Management
│   ├── context/
│   │   ├── ThemeContext.js  # Dark / Light / System theming
│   │   ├── AuthContext.js   # Authentication + session
│   │   └── AppContext.js    # Global app state
│   ├── data/
│   │   └── store.js         # Seed data, users, roles, clients, posts
│   ├── hooks/
│   │   └── useClaude.js     # Claude AI API hook
│   └── styles/
│       └── globals.css      # Global styles + animations
├── .env.local.example
├── next.config.js
├── jsconfig.json            # Path aliases (@/...)
└── package.json
```

---

## Features

- **Auth + Role-Based Access** — Owner, Manager, Creator, Client Portal
- **Client CRM** — Full profiles, brand voice guide, goals, platform connections
- **AI Content Studio** — Brief → Claude generates 3 on-brand variations
- **Content Calendar** — Week view with scheduling, Claude draft assist
- **Analytics** — Reach, impressions, engagement charts
- **Team Management** — Invite/remove members, role assignment
- **Agency Branding** — Customise name, logo, accent colour (live preview)
- **Client Portal** — White-label dashboard for each client
- **Dark / Light / System** theme toggle
- **Data Export** — CSV and JSON export

---

## Tech Stack

- **Framework** — Next.js 14 (App Router)
- **UI** — Custom design system (no component library)
- **Charts** — Recharts
- **Icons** — Lucide React
- **Fonts** — Instrument Serif + DM Sans (Google Fonts)
- **AI** — Anthropic Claude (claude-sonnet-4-20250514)
- **State** — React Context API
- **Storage** — localStorage (no backend required)
