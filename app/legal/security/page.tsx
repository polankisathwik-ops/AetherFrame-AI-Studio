import { Logo } from "@/components/logo";

export default function SecurityPage() {
  return (
    <main className="min-h-screen px-5 py-5 sm:px-8">
      <nav className="mx-auto flex max-w-5xl items-center justify-between rounded-md border border-white/10 bg-black/20 px-4 py-3 backdrop-blur-xl">
        <Logo />
        <a className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-ink" href="/">
          Home
        </a>
      </nav>
      <section className="mx-auto max-w-5xl py-12">
        <h1 className="font-display text-4xl font-semibold">Security</h1>
        <p className="mt-4 text-white/62">AetherFrame is designed for MFA, encrypted sessions, rate limits, moderation, signed media URLs, audit logs, DDoS protection, backups, and secure payment gateways.</p>
      </section>
    </main>
  );
}
