import {
  BadgeCheck,
  ChevronRight,
  CloudLightning,
  CreditCard,
  Crown,
  Globe2,
  LockKeyhole,
  Play,
  Sparkles,
  type LucideIcon
} from "lucide-react";
import { DashboardPreview } from "@/components/dashboard-preview";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { modelRouterMatrix, platformModules, pricingPlans, showcaseVideos } from "@/lib/platform-data";

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      <Hero />
      <FeatureCloud />
      <Showcase />
      <RouterSection />
      <DashboardSection />
      <Pricing />
      <Architecture />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen px-5 pb-16 pt-5 sm:px-8">
      <div className="absolute inset-0 grid-sheen opacity-60" />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/40 to-transparent" />
      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between rounded-md border border-white/10 bg-black/20 px-4 py-3 backdrop-blur-xl">
        <Logo />
        <div className="hidden items-center gap-7 text-sm text-white/72 lg:flex">
          <a href="#features">AI Tools</a>
          <a href="#showcase">Showcase</a>
          <a href="#pricing">Pricing</a>
          <a href="/dashboard">Dashboard</a>
          <a href="/admin">Admin</a>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-ink" href="/dashboard">
            Launch Studio
          </a>
        </div>
      </nav>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 pt-16 lg:grid-cols-[1.02fr_0.98fr] lg:pt-24">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm text-white/78">
            <Sparkles className="h-4 w-4 text-plasma" />
            AI creative studio, cloud render engine, creator marketplace
          </div>
          <h1 className="max-w-5xl font-display text-5xl font-semibold leading-[0.96] tracking-normal sm:text-7xl lg:text-8xl">
            AetherFrame <span className="cinema-text">AI Studio</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70">
            Generate cinematic videos, motion graphics, avatars, voices, scripts, translations, and brand assets from one premium creator workflow.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a className="inline-flex items-center justify-center gap-2 rounded-md bg-plasma px-6 py-4 font-semibold text-ink shadow-glow" href="/dashboard">
              Start Creating <ChevronRight className="h-5 w-5" />
            </a>
            <a className="inline-flex items-center justify-center gap-2 rounded-md border border-white/15 bg-white/8 px-6 py-4 font-semibold text-white" href="#showcase">
              <Play className="h-5 w-5" /> Watch Demos
            </a>
          </div>
          <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3 text-sm">
            {[
              ["8K", "premium export"],
              ["2x GPU", "render clusters"],
              ["24/7", "queue orchestration"]
            ].map(([value, label]) => (
              <div className="glass rounded-md p-4" key={value}>
                <div className="text-2xl font-semibold text-white">{value}</div>
                <div className="mt-1 text-white/55">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-plasma/20 via-violet/20 to-aurora/15 blur-3xl" />
          <div className="glass relative overflow-hidden rounded-lg p-3 shadow-panel">
            <div className="aspect-[16/11] overflow-hidden rounded-md bg-black">
              <div className="relative h-full">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(109,247,255,.38),transparent_25%),linear-gradient(140deg,#111827,#09090f_55%,#18222d)]" />
                <div className="absolute inset-8 rounded-full border border-plasma/25" />
                <div className="absolute left-10 top-10 h-24 w-24 rounded-md border border-white/20 bg-white/8 backdrop-blur-md" />
                <div className="absolute bottom-10 right-10 h-36 w-52 rounded-md border border-aurora/25 bg-aurora/10 backdrop-blur-md" />
                <div className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-plasma/10 shadow-glow" />
                <div className="absolute inset-x-5 bottom-5 grid grid-cols-4 gap-2">
                  {["Script", "Scene", "Voice", "Render"].map((step) => (
                    <div className="rounded-md border border-white/10 bg-black/45 p-3 text-xs text-white/70" key={step}>
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCloud() {
  return (
    <section id="features" className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-plasma">Studio Modules</p>
            <h2 className="mt-3 max-w-3xl font-display text-4xl font-semibold sm:text-6xl">One workflow for every creator asset.</h2>
          </div>
          <p className="max-w-md text-white/62">Video, image, avatar, voice, translation, script, canvas, and character systems share credits, storage, team permissions, and render queues.</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {platformModules.map((module) => (
            <article className="glass rounded-lg p-5 transition hover:-translate-y-1 hover:border-plasma/45" key={module.title}>
              <module.icon className="h-7 w-7 text-plasma" />
              <h3 className="mt-5 text-xl font-semibold">{module.title}</h3>
              <p className="mt-3 min-h-16 text-sm leading-6 text-white/62">{module.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {module.tags.map((tag) => (
                  <span className="rounded-full border border-white/10 bg-white/8 px-3 py-1 text-xs text-white/62" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Showcase() {
  return (
    <section id="showcase" className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-9 flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-aurora">Live Previews</p>
            <h2 className="mt-3 font-display text-4xl font-semibold sm:text-6xl">Trending AI showcases.</h2>
          </div>
          <a className="hidden rounded-md border border-white/15 px-4 py-3 text-sm font-semibold text-white/72 md:block" href="/dashboard">
            Open Gallery
          </a>
        </div>
        <div className="scrollbar-hide flex gap-4 overflow-x-auto pb-2">
          {showcaseVideos.map((video) => (
            <article className="group min-w-[280px] overflow-hidden rounded-lg border border-white/12 bg-white/8 md:min-w-[360px]" key={video.title}>
              <div className="relative aspect-video overflow-hidden bg-black">
                <div className={`absolute inset-0 ${video.gradient}`} />
                <div className="absolute inset-0 bg-[linear-gradient(transparent,rgba(0,0,0,.74))]" />
                <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/35 px-3 py-1 text-xs text-white/76">{video.type}</div>
                <div className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink transition group-hover:scale-110">
                  <Play className="h-6 w-6 fill-current" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold">{video.title}</h3>
                <p className="mt-2 text-sm text-white/58">{video.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function RouterSection() {
  return (
    <section className="px-5 py-20 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-plasma">AI Router</p>
          <h2 className="mt-3 font-display text-4xl font-semibold sm:text-6xl">The best model for every job.</h2>
          <p className="mt-5 text-white/62">AetherFrame routes prompts through task classifiers, safety checks, cost scoring, latency budgets, and fallback paths across premium multimodal models.</p>
        </div>
        <div className="glass rounded-lg p-4">
          <div className="grid gap-3">
            {modelRouterMatrix.map((route) => (
              <div className="grid gap-3 rounded-md border border-white/10 bg-black/20 p-4 md:grid-cols-[1fr_1fr_auto]" key={route.task}>
                <div>
                  <div className="text-sm text-white/50">Task</div>
                  <div className="font-semibold">{route.task}</div>
                </div>
                <div>
                  <div className="text-sm text-white/50">Primary model</div>
                  <div className="font-semibold text-plasma">{route.model}</div>
                </div>
                <div className="flex items-center gap-2 text-sm text-aurora">
                  <BadgeCheck className="h-4 w-4" />
                  {route.policy}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DashboardSection() {
  return (
    <section className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-aurora">Creator OS</p>
            <h2 className="mt-3 font-display text-4xl font-semibold sm:text-6xl">Dashboard built for daily output.</h2>
          </div>
          <a className="inline-flex w-fit items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-ink" href="/dashboard">
            Open Dashboard <ChevronRight className="h-4 w-4" />
          </a>
        </div>
        <DashboardPreview />
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-plasma">Pricing</p>
          <h2 className="mt-3 font-display text-4xl font-semibold sm:text-6xl">Plans for every render tempo.</h2>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <article className={`rounded-lg border p-6 ${plan.highlight ? "border-plasma bg-plasma/10 shadow-glow" : "border-white/12 bg-white/8"}`} key={plan.name}>
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-semibold">{plan.name}</h3>
                {plan.highlight && <Crown className="h-6 w-6 text-aurora" />}
              </div>
              <div className="mt-5 text-4xl font-semibold">{plan.price}</div>
              <p className="mt-2 text-sm text-white/58">{plan.duration}</p>
              <ul className="mt-6 space-y-3 text-sm text-white/72">
                {plan.features.map((feature) => (
                  <li className="flex gap-2" key={feature}>
                    <BadgeCheck className="h-4 w-4 shrink-0 text-plasma" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a className="mt-7 inline-flex w-full items-center justify-center rounded-md bg-white px-4 py-3 font-semibold text-ink" href="/dashboard/billing">
                Choose Plan
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Architecture() {
  const rows: [LucideIcon, string, string][] = [
    [CloudLightning, "GPU render mesh", "Two high-performance GPU servers, load-balanced workers, resumable queue jobs, failover policies."],
    [LockKeyhole, "Enterprise security", "JWT sessions, OAuth, MFA, rate limits, moderation filters, payment tokenization, audit logs."],
    [CreditCard, "Payments", "Razorpay and PayPal checkout, subscriptions, invoices, tax metadata, gateway settlements."],
    [Globe2, "Global delivery", "S3/R2 storage, CDN distribution, signed URLs, regional upload acceleration."]
  ];

  return (
    <section className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="glass rounded-lg p-6 md:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-aurora">Infrastructure</p>
              <h2 className="mt-3 font-display text-4xl font-semibold">Production architecture included.</h2>
              <p className="mt-5 text-white/62">The scaffold includes backend contracts for authentication, credits, queues, payments, AI routing, storage, and admin controls.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {rows.map(([Icon, title, copy]) => (
                <div className="rounded-md border border-white/10 bg-black/20 p-5" key={String(title)}>
                  <Icon className="h-6 w-6 text-plasma" />
                  <h3 className="mt-4 font-semibold">{String(title)}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/58">{String(copy)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="px-5 py-20 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
        {[
          ["Maya Rao", "Motion designer", "AetherFrame feels like a render farm, storyboard room, and creative director in one interface."],
          ["Leo Martins", "SaaS founder", "We can produce launch clips, subtitles, voiceovers, and product scenes without leaving the dashboard."],
          ["Hana Kim", "Creator", "The character consistency and multilingual dubbing flow are exactly what creator teams need."]
        ].map(([name, role, quote]) => (
          <figure className="glass rounded-lg p-6" key={name}>
            <blockquote className="text-lg leading-8 text-white/78">"{quote}"</blockquote>
            <figcaption className="mt-6 text-sm text-white/52">
              <span className="font-semibold text-white">{name}</span> / {role}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-display text-4xl font-semibold">FAQ</h2>
        <div className="mt-6 divide-y divide-white/10 rounded-lg border border-white/10 bg-white/8">
          {[
            ["How are credits tracked?", "Every generation is metered by media type, model, duration, resolution, and queue priority. Free tiers are capped by daily usage."],
            ["Can premium users export long videos?", "Yes. Annual premium is modeled for unlimited videos and 4K/8K exports with policy, queue, and fair-use controls."],
            ["How do payments reach the admin bank?", "Razorpay and PayPal handle secure checkout and settlement to verified merchant accounts. The app stores only transaction metadata."],
            ["What protects the platform?", "MFA, role-based access, encrypted secrets, rate limits, DDoS/CDN protections, prompt safety checks, moderation, and audit logging."]
          ].map(([q, a]) => (
            <details className="group p-5" key={q}>
              <summary className="cursor-pointer list-none font-semibold">{q}</summary>
              <p className="mt-3 text-sm leading-6 text-white/62">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <Logo />
        <div className="flex flex-wrap gap-5 text-sm text-white/58">
          <a href="/legal/terms">Terms</a>
          <a href="/legal/privacy">Privacy</a>
          <a href="/legal/security">Security</a>
          <a href="mailto:hello@aetherframe.ai">Contact</a>
        </div>
      </div>
    </footer>
  );
}
