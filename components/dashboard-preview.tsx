import { Activity, Bell, Clapperboard, Clock3, Database, Gauge, Image as ImageIcon, Layers3, Mic2, Users, type LucideIcon } from "lucide-react";

type IconRow = [LucideIcon, string];
type StatRow = [LucideIcon, string, string];

export function DashboardPreview() {
  return (
    <div className="glass overflow-hidden rounded-lg shadow-panel">
      <div className="grid min-h-[640px] lg:grid-cols-[250px_1fr]">
        <aside className="border-r border-white/10 bg-black/20 p-5">
          <div className="mb-8 text-sm font-semibold uppercase tracking-[0.25em] text-white/46">Workspace</div>
          <div className="space-y-2">
            {([
              [Clapperboard, "Video Studio"],
              [ImageIcon, "Image Lab"],
              [Mic2, "Voice & Dubbing"],
              [Layers3, "AI Canvas"],
              [Users, "Team Space"],
              [Database, "Assets"]
            ] satisfies IconRow[]).map(([Icon, label]) => (
              <div className="flex items-center gap-3 rounded-md px-3 py-3 text-sm text-white/70 hover:bg-white/8" key={String(label)}>
                <Icon className="h-4 w-4 text-plasma" />
                {String(label)}
              </div>
            ))}
          </div>
        </aside>
        <section className="p-5 md:p-7">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="font-display text-3xl font-semibold">Creator Command Center</h3>
              <p className="mt-1 text-sm text-white/56">Credits, active renders, templates, history, and team activity.</p>
            </div>
            <div className="flex gap-2">
              <button className="grid h-10 w-10 place-items-center rounded-md border border-white/12 bg-white/8" type="button">
                <Bell className="h-4 w-4" />
              </button>
              <button className="rounded-md bg-plasma px-4 py-2 text-sm font-semibold text-ink" type="button">
                New Render
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {([
              [Gauge, "Credits", "18,420"],
              [Activity, "Queued", "27"],
              [Clock3, "Avg render", "01:42"],
              [Database, "Storage", "2.1 TB"]
            ] satisfies StatRow[]).map(([Icon, label, value]) => (
              <div className="rounded-md border border-white/10 bg-black/20 p-4" key={String(label)}>
                <Icon className="h-5 w-5 text-aurora" />
                <div className="mt-4 text-2xl font-semibold">{String(value)}</div>
                <div className="text-sm text-white/48">{String(label)}</div>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-md border border-white/10 bg-black/20 p-5">
              <div className="mb-4 flex items-center justify-between">
                <h4 className="font-semibold">Render Pipeline</h4>
                <span className="rounded-full bg-aurora/15 px-3 py-1 text-xs text-aurora">Healthy</span>
              </div>
              <div className="space-y-3">
                {[
                  ["SaaS launch explainer", "Seedance Pro", "4K", "78%"],
                  ["Anime mascot intro", "Kling", "1080p", "41%"],
                  ["Product ad storyboard", "Sora", "8K", "18%"]
                ].map(([title, model, resolution, progress]) => (
                  <div className="rounded-md border border-white/10 bg-white/5 p-4" key={title}>
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <div className="font-medium">{title}</div>
                        <div className="mt-1 text-xs text-white/48">{model} / {resolution}</div>
                      </div>
                      <div className="text-sm text-plasma">{progress}</div>
                    </div>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-plasma" style={{ width: progress }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-md border border-white/10 bg-black/20 p-5">
              <h4 className="font-semibold">Prompt Composer</h4>
              <textarea
                className="mt-4 h-32 w-full resize-none rounded-md border border-white/10 bg-black/35 p-4 text-sm text-white outline-none placeholder:text-white/34"
                defaultValue="Create a cinematic SaaS product launch with holographic UI panels, confident voiceover, multilingual captions, and a clean logo reveal."
              />
              <div className="mt-3 grid grid-cols-2 gap-2">
                {["Enhance", "Storyboard", "Voice", "Render"].map((action) => (
                  <button className="rounded-md border border-white/10 bg-white/8 px-3 py-3 text-sm font-semibold" key={action} type="button">
                    {action}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
