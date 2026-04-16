# FinFriend — Gamified Financial Literacy App

## Overview
A gamified financial literacy web app (React + Vite) targeting women, students, and low-income users. Built as a mobile-first PWA with warm, approachable design.

## Color Palette
- Eggshell `#F5EFE6` — background
- Warm Brown `#654633` — primary / CTAs
- Soft Peach `#FFB98D` — highlights
- Light Pink `#FEDEE9` — lesson 1 / badges
- Light Beige `#F8E5E5` — lesson 3 / cards
- Soft Lavender `#EAEAF4` — lesson 2 / profile

## Architecture
- **Frontend only** — no backend, localStorage for persistence
- **AuthContext** (`src/context/auth.tsx`) — manages user state (XP, FinCoins, streak, badges, completedModules, level, onboarded)
- **Curriculum data** (`src/data/curriculum.ts`) — 3 lessons × 6 modules × YouTube videos + MCQ quizzes
- **Routing** via Wouter with protected routes (redirect to /login if unauthenticated)

## Pages (13 total)
| Route | Page | Auth Required |
|---|---|---|
| `/` | Home / Landing | No |
| `/signup` | Sign Up | No |
| `/login` | Log In | No |
| `/onboarding` | Onboarding Quiz (3 questions) | Yes |
| `/dashboard` | Dashboard (stats, progress, lessons) | Yes |
| `/learning-hub` | Learning Hub (3 lessons) | Yes |
| `/lesson/:id/module/:id` | Module page (YouTube embeds) | No |
| `/lesson/:id/quiz` | Lesson Quiz (retry-on-wrong) | No |
| `/simulator` | Investment Simulator | Yes |
| `/badges` | Badges & Certificates | Yes |
| `/find-atm` | Find ATM / Banks (mock map) | Yes |
| `/advice` | Financial Advice Hub + Subsidy Checker | Yes |
| `/testimonials` | Community Stories + submit form | No |
| `/profile` | User profile + settings | Yes |

## Gamification
- +50 XP + 25 FinCoins per completed module
- +50 XP + 30 FinCoins per completed quiz
- Badges awarded for achievements
- 4 user levels: Beginner → Independent → Confident → Investor

## Components
- `Navbar` — fixed bottom bar with 6 tabs (Home, Learn, Simulate, ATM, Badges, Profile)
- Protected route wrapper checks auth + onboarding status

## Key Files
- `artifacts/finfriend/src/App.tsx` — root router with AuthProvider
- `artifacts/finfriend/src/context/auth.tsx` — full auth + XP/coins state
- `artifacts/finfriend/src/data/curriculum.ts` — all lesson/module/quiz data
- `artifacts/finfriend/src/components/navbar.tsx` — bottom navigation
- `artifacts/finfriend/src/index.css` — global CSS with palette variables
