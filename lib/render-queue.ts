import type { PlanCode } from "@/lib/plans";
import { planLimits } from "@/lib/plans";

export type RenderJob = {
  id: string;
  userId: string;
  plan: PlanCode;
  type: "video" | "image" | "voice" | "avatar" | "translation";
  prompt: string;
  resolution: "1080p" | "4K" | "8K";
  durationSeconds?: number;
};

export function scoreRenderPriority(job: RenderJob) {
  const plan = planLimits[job.plan];
  const base = plan.queuePriority === "owner" ? 1000 : plan.queuePriority === "priority" ? 500 : 100;
  const mediaWeight = job.type === "video" || job.type === "avatar" ? 80 : 30;
  const resolutionWeight = job.resolution === "8K" ? 70 : job.resolution === "4K" ? 40 : 10;
  return base + mediaWeight + resolutionWeight;
}

export function estimateCredits(job: RenderJob) {
  const duration = Math.max(job.durationSeconds ?? 8, 1);
  const typeMultiplier = job.type === "video" ? 12 : job.type === "avatar" ? 10 : job.type === "image" ? 4 : 2;
  const resolutionMultiplier = job.resolution === "8K" ? 4 : job.resolution === "4K" ? 2 : 1;
  return Math.ceil(duration * typeMultiplier * resolutionMultiplier);
}
