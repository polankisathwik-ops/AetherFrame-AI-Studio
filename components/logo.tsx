import { Sparkles } from "lucide-react";

export function Logo() {
  return (
    <a className="flex items-center gap-3" href="/">
      <span className="grid h-10 w-10 place-items-center rounded-md bg-white text-ink shadow-glow">
        <Sparkles className="h-5 w-5" />
      </span>
      <span>
        <span className="block font-display text-lg font-semibold leading-5">AetherFrame</span>
        <span className="block text-xs uppercase tracking-[0.25em] text-white/48">AI Studio</span>
      </span>
    </a>
  );
}
