# AetherFrame AI Studio

Premium AI creative platform scaffold for video generation, image generation, avatars, voice, translation, scripts, canvas workflows, character systems, creator dashboards, admin controls, payments, credits, and GPU rendering architecture.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Routes

- `/` - cinematic landing page
- `/dashboard` - creator dashboard
- `/admin` - admin control panel
- `/api/ai/route` - AI model router contract
- `/api/render/queue` - render queue and credit estimate contract
- `/api/payments/checkout` - Razorpay/PayPal checkout contract demo

## Production Notes

See `docs/architecture.md` for the database model, AI orchestration pipeline, payment flow, security model, server layout, GPU worker plan, and deployment strategy.

This scaffold uses mock contracts where real paid services are required. Connect Razorpay, PayPal, model providers, PostgreSQL, Redis, S3/R2, and GPU workers before production launch.
