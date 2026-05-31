import { Activity, Banknote, Cpu, KeyRound, LockKeyhole, ShieldAlert, ShieldCheck, Users, type LucideIcon } from "lucide-react";
import { Logo } from "@/components/logo";
import { modelRouterMatrix, pricingPlans } from "@/lib/platform-data";

type AdminStat = [LucideIcon, string, string, string];
type PolicyRow = [LucideIcon, string];

export default function AdminPage() {
  return (
    <main className="min-h-screen px-5 py-5 sm:px-8">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-md border border-white/10 bg-black/20 px-4 py-3 backdrop-blur-xl">
        <Logo />
        <a className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-ink" href="/">
          Public Site
        </a>
      </nav>

      <section className="mx-auto max-w-7xl py-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-aurora">Admin Command</p>
            <h1 className="mt-3 font-display text-4xl font-semibold sm:text-6xl">Unlimited owner controls.</h1>
            <p className="mt-4 max-w-2xl text-white/62">Admin gets free unlimited access, AI model controls, payments, users, revenue, security, server health, and audit logs.</p>
          </div>
          <div className="rounded-md border border-plasma/40 bg-plasma/10 px-4 py-3 text-sm text-plasma">
            MFA, encrypted sessions, and role-based access required
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {([
            [Users, "Users", "128,904", "Email verified accounts"],
            [Banknote, "Revenue", "Rs82.4L", "Razorpay + PayPal gross"],
            [Cpu, "GPU load", "68%", "Dual render cluster"],
            [ShieldCheck, "Security", "99.99%", "No critical incidents"]
          ] satisfies AdminStat[]).map(([Icon, label, value, detail]) => (
            <article className="glass rounded-lg p-5" key={String(label)}>
              <Icon className="h-6 w-6 text-plasma" />
              <div className="mt-5 text-3xl font-semibold">{String(value)}</div>
              <div className="mt-1 font-medium">{String(label)}</div>
              <p className="mt-2 text-sm text-white/52">{String(detail)}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
          <section className="glass rounded-lg p-5">
            <h2 className="text-xl font-semibold">AI Model Management</h2>
            <div className="mt-5 space-y-3">
              {modelRouterMatrix.map((route) => (
                <div className="grid gap-3 rounded-md border border-white/10 bg-black/20 p-4 md:grid-cols-[1fr_1fr_auto]" key={route.task}>
                  <div>
                    <div className="text-sm text-white/45">Task</div>
                    <div className="font-semibold">{route.task}</div>
                  </div>
                  <div>
                    <div className="text-sm text-white/45">Model</div>
                    <div className="font-semibold text-plasma">{route.model}</div>
                  </div>
                  <button className="rounded-md border border-white/12 px-4 py-2 text-sm font-semibold" type="button">
                    Tune
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <div className="glass rounded-lg p-5">
              <h2 className="text-xl font-semibold">Admin Login Policy</h2>
              <div className="mt-4 space-y-3 text-sm text-white/66">
                {([
                  [KeyRound, "Argon2 password hashing with rotating JWT refresh tokens"],
                  [LockKeyhole, "TOTP or passkey MFA before privileged access"],
                  [ShieldAlert, "Session risk scoring, IP anomaly checks, device binding"],
                  [Activity, "Immutable admin activity logs and alert webhooks"]
                ] satisfies PolicyRow[]).map(([Icon, text]) => (
                  <div className="flex gap-3 rounded-md border border-white/10 bg-black/20 p-3" key={String(text)}>
                    <Icon className="h-5 w-5 shrink-0 text-aurora" />
                    {String(text)}
                  </div>
                ))}
              </div>
            </div>

            <div className="glass rounded-lg p-5">
              <h2 className="text-xl font-semibold">Plan Controls</h2>
              <div className="mt-4 space-y-3">
                {pricingPlans.map((plan) => (
                  <div className="rounded-md border border-white/10 bg-black/20 p-4" key={plan.name}>
                    <div className="flex items-center justify-between">
                      <div className="font-semibold">{plan.name}</div>
                      <div className="text-sm text-plasma">{plan.price}</div>
                    </div>
                    <p className="mt-2 text-sm text-white/52">{plan.features.join(" / ")}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
