import { NextResponse } from "next/server";
import { routeAiTask, type AiTask } from "@/lib/ai-router";
import { moderatePrompt } from "@/lib/security";

export async function POST(request: Request) {
  const body = (await request.json()) as { task?: AiTask; prompt?: string; premium?: boolean };
  const prompt = body.prompt ?? "";
  const moderation = moderatePrompt(prompt);

  if (!body.task) {
    return NextResponse.json({ error: "Missing task" }, { status: 400 });
  }

  if (!moderation.allowed) {
    return NextResponse.json({ error: "Prompt rejected by safety policy", reasons: moderation.reasons }, { status: 422 });
  }

  return NextResponse.json({
    route: routeAiTask(body.task, { premium: body.premium }),
    prompt,
    status: "ready_for_queue"
  });
}
