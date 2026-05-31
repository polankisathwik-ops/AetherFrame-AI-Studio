import { NextResponse } from "next/server";
import { estimateCredits, scoreRenderPriority, type RenderJob } from "@/lib/render-queue";

export async function POST(request: Request) {
  const job = (await request.json()) as RenderJob;
  const credits = estimateCredits(job);
  const priorityScore = scoreRenderPriority(job);

  return NextResponse.json({
    jobId: job.id,
    credits,
    priorityScore,
    state: "queued",
    workerPool: job.resolution === "8K" || job.type === "video" ? "gpu-render-cluster" : "standard-workers"
  });
}
