# Rekindle — Build Progress (Web)

## Spec Summary
- Private friend catch-up web app, no social graph
- Bestie tiers + per-friend together tags
- Local event suggestions + AI drafted messages
- 5 friends free, $12/month pro
- Website — no app store, works on all devices

## Stack
- Frontend: React + Vite → Vercel
- Backend: Node/Express → Railway
- Database + Auth: Supabase
- Email: Resend or SendGrid
- Payments: Stripe
- Events: Ticketmaster + Eventbrite APIs
- AI: Claude API (claude-sonnet-4-6)

## Status
- [x] Prototype UI complete (rekindle-mvp.jsx)
- [ ] Session 1 — Setup + onboarding screens 1-2 + deploy to Vercel
- [ ] Session 2 — Onboarding screens 3-4 + payoff screen
- [ ] Session 3 — Dashboard + friend list UI
- [ ] Session 4 — Friend detail screen
- [ ] Session 5 — Supabase schema + auth
- [ ] Session 6 — Express API + friend CRUD
- [ ] Session 7 — Event APIs integration
- [ ] Session 8 — Claude API message drafting
- [ ] Session 9 — Email digest + nudges
- [ ] Session 10 — Stripe payments
- [ ] Session 11 — Polish + mobile responsiveness
- [ ] Session 12 — Landing page + launch

## Decisions Made
- Website not native app
- Option B paywall (5 friends free)
- Per-friend together tags, no user profile
- User sends message themselves
- Email nudges instead of push notifications
- Sunday evening email digest
- Default 10 mile event radius
