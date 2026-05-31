import { ArrowUpRight, BadgeCheck, Bell, Clapperboard, Clock3, Cloud, CreditCard, Database, Image as ImageIcon, Mic2, Plus, ShieldCheck, Users, type LucideIcon } from "lucide-react";
import { DashboardPreview } from "@/components/dashboard-preview";
import { Logo } from "@/components/logo";
import { pricingPlans } from "@/lib/platform-data";

type DashboardStat = [LucideIcon, string, string, string];
type TemplateRow = [LucideIcon, string, string];

export default function DashboardPage() {
  return (
    <main className="min-h-screen px-5 py-5 sm:px-8">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-md border border-white/10 bg-black/20 px-4 py-3 backdrop-blur-xl">
        <Logo />
        <div className="flex items-center gap-2">
          <button className="grid h-10 w-10 place-items-center rounded-md border border-white/12 bg-white/8" type="button">
            <Bell className="h-4 w-4" />
          </button>
          <a className="rounded-md bg-plasma px-4 py-2 text-sm font-semibold text-ink" href="/">
            Home
          </a>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl py-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-plasma">Creator Dashboard</p>
            <h1 className="mt-3 font-display text-4xl font-semibold sm:text-6xl">Create, render, translate, publish.</h1>
            <p className="mt-4 max-w-2xl text-white/62">A fast creator workspace with credits, project history, templates, team assets, prompt enhancement, autosave, and queue visibility.</p>
          </div>
          <button className="inline-flex w-fit items-center gap-2 rounded-md bg-white px-5 py-3 font-semibold text-ink" type="button">
            <Plus className="h-5 w-5" /> New AI Project
          </button>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {([
            [CreditCard, "Credits left", "18,420", "Annual unlimited policy active"],
            [Clock3, "Daily videos", "3 / 8", "Creator tier sample limit"],
            [Cloud, "Cloud storage", "2.1 TB", "R2/S3 signed asset vault"],
            [ShieldCheck, "Safety status", "Clean", "Moderation and anti-abuse enabled"]
          ] satisfies DashboardStat[]).map(([Icon, label, value, detail]) => (
            <article className="glass rounded-lg p-5" key={String(label)}>
              <Icon className="h-6 w-6 text-plasma" />
              <div className="mt-5 text-3xl font-semibold">{String(value)}</div>
              <div className="mt-1 font-medium">{String(label)}</div>
              <p className="mt-2 text-sm text-white/52">{String(detail)}</p>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <DashboardPreview />
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_0.9fr]">
          <section className="glass rounded-lg p-5">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-semibold">AI Templates</h2>
              <a className="text-sm text-plasma" href="#">Marketplace</a>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {([
                [Clapperboard, "SaaS Explainer", "Scene plan, voiceover, captions, 4K export"],
                [ImageIcon, "Thumbnail Pack", "Five visual styles, title testing, upscaling"],
                [Mic2, "Dubbing Flow", "Translate, clone voice, lip sync, subtitle QA"],
                [Users, "Team Review", "Shared comments, approvals, export history"]
              ] satisfies TemplateRow[]).map(([Icon, title, detail]) => (
                <button className="rounded-md border border-white/10 bg-black/20 p-4 text-left transition hover:border-plasma/50" key={String(title)} type="button">
                  <Icon className="h-5 w-5 text-aurora" />
                  <div className="mt-4 font-semibold">{String(title)}</div>
                  <p className="mt-2 text-sm text-white/52">{String(detail)}</p>
                </button>
              ))}
            </div>
          </section>

          <section className="glass rounded-lg p-5">
            <h2 className="text-xl font-semibold">Billing Snapshot</h2>
            <div className="mt-4 space-y-3">
              {pricingPlans.map((plan) => (
                <div className="flex items-center justify-between rounded-md border border-white/10 bg-black/20 p-4" key={plan.name}>
                  <div>
                    <div className="font-semibold">{plan.name}</div>
                    <div className="text-sm text-white/48">{plan.price}</div>
                  </div>
                  <BadgeCheck className={`h-5 w-5 ${plan.highlight ? "text-plasma" : "text-white/28"}`} />
                </div>
              ))}
            </div>
            <a className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-plasma px-4 py-3 font-semibold text-ink" href="/api/payments/checkout">
              Secure Checkout <ArrowUpRight className="h-4 w-4" />
            </a>
          </section>
        </div>
      </section>
    </main>
  );
}
