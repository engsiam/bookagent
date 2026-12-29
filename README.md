# BookAgent — AI Booking Agent for Real Businesses

**রাত ২টায় customer message এলেও booking মিস হবে না।**

BookAgent is a production AI agent for small businesses (salon, clinic, grooming, repair, coaching): it understands customer chat, quotes real prices, shows open slots, collects name + mobile, confirms the booking, escalates unknown questions to the owner instead of guessing, and gives the owner a dashboard with bookings, expected revenue and a daily summary.

Built in public, part by part, on **Learn with Shohrab** (YouTube) — every video ships real code to this repo. Part 1 (live demo): https://youtu.be/VXVwENk3ZNg

## Why a business pays (value for money)
- **Lost orders recovered:** night/busy-hour messages become confirmed bookings, not "seen, no reply".
- **Staff time saved:** price/slot questions answered instantly, 24/7, in Bangla.
- **No wrong answers:** prices/slots come from data/tools; unknown questions escalate to the owner.
- **Owner clarity:** dashboard = today's bookings, expected income, pending actions, daily summary.

## Stack
TypeScript · Next.js (App Router) · Vercel AI SDK · OpenAI/Claude · Supabase (Postgres + RLS) · Tailwind-ready CSS. Free-tier friendly; runs in demo mode with zero API keys.

## Run
```bash
npm install && npm run dev   # http://localhost:3000  ·  dashboard: /dashboard
```
Copy `.env.example` to `.env.local` for LLM + Supabase. Schema: `supabase/schema.sql`.

## Roadmap (video = release)
| Part | Ships |
|---|---|
| 1 ✅ | Full demo: frontend, chat booking, dashboard (prototype) |
| 2 | Problem + product plan; this production repo + landing/chat API |
| 3 | Agent brain: LLM + tools (price/slot/booking), guardrails |
| 4 | Supabase live data, booking persistence |
| 5 | Owner dashboard actions + daily AI summary |
| 6 | Evals: agent ভুল করলে? test suite |
| 7 | Deploy + real business pilot |
| 8 | Sell it: pricing, client onboarding, WhatsApp channel |

## Pricing direction (pilot)
Setup ৳9,999–19,999 + ৳1,499–2,999/mo per business (validate with first pilot; USD pricing for overseas clients). One recovered booking/day pays for the month — that is the pitch.

## Author
Md. Shohrab Hossain · INFINISOFT TECHNOLOGY · https://infinisoftech.com · [LinkedIn](https://www.linkedin.com/in/md-shohrab-hossain-dev) · [GitHub](https://github.com/engsiam) · © 2026
