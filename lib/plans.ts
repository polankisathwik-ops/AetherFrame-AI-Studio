export type PlanCode = "free" | "basic" | "creator" | "annual" | "admin";

export type PlanLimits = {
  dailyVideos: number | "unlimited";
  creditsPerMonth: number | "unlimited";
  maxResolution: "1080p" | "4K" | "8K";
  queuePriority: "standard" | "priority" | "owner";
  storageGb: number | "unlimited";
};

export const planLimits: Record<PlanCode, PlanLimits> = {
  free: {
    dailyVideos: 1,
    creditsPerMonth: 150,
    maxResolution: "1080p",
    queuePriority: "standard",
    storageGb: 5
  },
  basic: {
    dailyVideos: 5,
    creditsPerMonth: 1000,
    maxResolution: "1080p",
    queuePriority: "standard",
    storageGb: 25
  },
  creator: {
    dailyVideos: 8,
    creditsPerMonth: 5000,
    maxResolution: "4K",
    queuePriority: "priority",
    storageGb: 250
  },
  annual: {
    dailyVideos: "unlimited",
    creditsPerMonth: "unlimited",
    maxResolution: "8K",
    queuePriority: "priority",
    storageGb: 2000
  },
  admin: {
    dailyVideos: "unlimited",
    creditsPerMonth: "unlimited",
    maxResolution: "8K",
    queuePriority: "owner",
    storageGb: "unlimited"
  }
};

export function canCreateVideo(plan: PlanCode, videosCreatedToday: number) {
  const dailyLimit = planLimits[plan].dailyVideos;
  if (dailyLimit === "unlimited") return true;
  return videosCreatedToday < dailyLimit;
}
