# AetherFrame AI Studio Production Architecture

## Platform Goal

AetherFrame is a premium AI creative studio for AI video generation, image creation, avatars, voices, translation, script generation, infinite canvas workflows, character systems, creator dashboards, and admin operations.

## Brand System

- Name: AetherFrame AI Studio
- Tone: cinematic, futuristic, creator-first, premium SaaS
- Logo: star-frame mark with plasma cyan and aurora accent
- Themes: dark default with light theme support through design tokens
- Typography: futuristic display style through `--font-display`, clean product body style through `--font-body`
- UI language: glass panels, tight controls, high contrast CTAs, motion-ready preview surfaces

## Application Stack

- Frontend: Next.js, React, Tailwind CSS, Framer Motion-ready component boundaries
- Backend: Next.js API routes for the scaffold, expandable to Node.js/Express services
- AI services: Python workers behind queue consumers for model calls, video rendering, media processing, and safety review
- Database: PostgreSQL recommended for users, payments, credits, jobs, teams, audits, and subscriptions
- Storage: Cloudflare R2 or AWS S3 for source assets, generated media, previews, thumbnails, captions, voices, and exports
- CDN: Cloudflare or AWS CloudFront for signed media delivery
- Auth: JWT access tokens, rotating refresh tokens, OAuth, Google login, MFA for admin
- Payments: Razorpay and PayPal with webhook verification and settlement to verified merchant accounts

## Core Services

### Web App

Runs the landing page, creator dashboard, admin dashboard, checkout entry, templates marketplace, community feed, and account settings.

### API Gateway

Handles authentication, rate limiting, request validation, idempotency keys, audit logging, and service routing.

### AI Orchestration Engine

Classifies each request by task, media type, budget, policy, latency, and quality target. It selects the best provider:

- Seedance Pro: animation and motion graphics
- Gemini: translation, multimodal QA, language/media reasoning
- Claude Opus: scripts, long-form storytelling, scene breakdowns
- Nano Banana Pro: image rendering, image edits, upscaling, background removal
- Sora: cinematic video generation
- Kling: anime, avatars, character video
- ChatGPT Pro: prompt enhancement, assistant flows, creative routing

### Render Queue

Use Redis/BullMQ or managed queues. Jobs are prioritized by plan, media type, duration, and resolution. Store resumable state transitions:

- `created`
- `moderating`
- `queued`
- `generating`
- `rendering`
- `encoding`
- `preview_ready`
- `completed`
- `failed`

### GPU Worker Cluster

Minimum production layout:

- Server 1: GPU render worker pool, encoder workers, media preview generation
- Server 2: GPU render worker pool, failover workers, model adapter workers
- Load balancer: distributes API and worker callbacks
- Autoscaling: scale workers by queue age, GPU load, and failed job rate

### Media Pipeline

1. User submits prompt and settings.
2. Prompt enhancer creates a clean production prompt.
3. Safety filters scan prompt, references, voice inputs, and output metadata.
4. AI router selects provider and fallback.
5. Queue creates a metered render job.
6. GPU worker generates scenes/assets.
7. Encoder creates MP4, MOV, GIF, alpha/transparent exports where supported.
8. Preview is stored and delivered by signed CDN URL.
9. Final download is logged in export history.

## Database Model

Recommended tables:

- `users`: identity, email verification, OAuth providers, MFA state
- `sessions`: refresh token families, device binding, risk metadata
- `teams`: team workspaces, roles, invitations
- `plans`: Basic, Creator, Annual, Admin
- `subscriptions`: gateway customer IDs, status, renewal, invoices
- `credits_ledger`: grants, deductions, refunds, admin adjustments
- `daily_usage`: per-user counters for free/basic restrictions
- `projects`: saved creative projects and canvas metadata
- `assets`: source and generated media records
- `render_jobs`: prompt, route, provider, queue state, credits, outputs
- `ai_models`: model configuration, availability, fallback order
- `payments`: gateway, order ID, signature status, tax fields
- `coupons`: coupon, referral, affiliate attribution
- `notifications`: render status, billing, team comments
- `audit_logs`: admin actions, login events, security events

## Access Rules

- Free user: 1 video per day
- Basic: Rs100 or $5, limited credits, 5 AI videos daily, standard rendering
- Creator: Rs750 or $15 for 3 months, 8 AI videos daily, better export quality, priority queue
- Annual: Rs2000 or $50 yearly, unlimited credits/tools/videos, 4K/8K export, priority support, cloud backup
- Admin: unlimited access, unlimited rendering, full controls

## Payment Flow

1. User selects plan.
2. API creates Razorpay order or PayPal order.
3. Frontend opens secure checkout.
4. Gateway handles cards, wallets, UPI, PayPal, currency conversion, and payment security.
5. Webhook verifies signature and updates `payments`, `subscriptions`, and `credits_ledger`.
6. Invoice and GST/tax metadata are generated.
7. Gateway settles funds to the verified admin merchant/bank account. The app never stores raw card or bank credentials.

## Security Plan

- SSL/TLS everywhere
- CDN and DDoS protection
- Web application firewall
- Strict CORS and CSP
- JWT access tokens with short TTL
- Rotating refresh tokens
- OAuth and Google login
- MFA for admin
- Role-based permissions
- Password hashing with Argon2 or bcrypt
- Secrets in cloud secret manager
- Database encryption at rest
- Signed upload/download URLs
- Rate limiting per account, IP, device, and endpoint
- Bot detection and abuse scoring
- Prompt injection and illegal content filters
- AI moderation before and after generation
- Payment webhook signature verification
- Immutable audit logs for admin actions
- Automated backups and restore tests

## Deployment Strategy

### Recommended Cloud Layout

- Web/API: AWS ECS/Fargate, Google Cloud Run, Azure Container Apps, or Kubernetes
- Database: managed PostgreSQL with read replica and automated backups
- Queue: Redis Enterprise, AWS ElastiCache, or Upstash Redis
- Storage: Cloudflare R2 or AWS S3
- CDN: Cloudflare or CloudFront
- Workers: GPU VM autoscaling group or Kubernetes GPU node pool
- Observability: OpenTelemetry, Grafana, Sentry, Loki/CloudWatch

### Zero Downtime

- Blue/green or rolling deployments
- DB migrations with expand/contract pattern
- Queue workers drain before shutdown
- Health checks for web, API, queue, GPU workers, and storage
- Feature flags for new AI providers and pricing changes

### Performance Goals

- Landing page served through CDN
- API p95 below 300 ms for non-generation requests
- Uploads use direct-to-storage signed URLs
- Preview generation starts as soon as first render segment is ready
- Queue age alerts by plan tier
- GPU failover when worker heartbeat is stale

## Local Scaffold

The current repository includes:

- Cinematic landing page at `/`
- Creator dashboard at `/dashboard`
- Admin panel at `/admin`
- AI router endpoint at `/api/ai/route`
- Render queue endpoint at `/api/render/queue`
- Payment checkout demo endpoint at `/api/payments/checkout`
- Shared business logic under `lib/`

Production integrations need real provider keys, webhook secrets, database persistence, storage credentials, and GPU worker deployment.
