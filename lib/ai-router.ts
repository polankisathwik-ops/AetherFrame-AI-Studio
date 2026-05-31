export type AiTask =
  | "animation"
  | "storytelling"
  | "graphics"
  | "script"
  | "video"
  | "image"
  | "voice"
  | "translation"
  | "avatar";

export type AiRoute = {
  primaryModel: string;
  fallbackModels: string[];
  queue: "standard" | "priority" | "gpu" | "realtime";
  safetyPolicy: "text" | "image" | "video" | "voice" | "multimodal";
};

const routes: Record<AiTask, AiRoute> = {
  animation: { primaryModel: "Seedance Pro", fallbackModels: ["Kling", "Sora"], queue: "gpu", safetyPolicy: "video" },
  storytelling: { primaryModel: "Claude Opus", fallbackModels: ["ChatGPT Pro", "Gemini"], queue: "standard", safetyPolicy: "text" },
  graphics: { primaryModel: "Nano Banana Pro", fallbackModels: ["Gemini", "ChatGPT Pro"], queue: "gpu", safetyPolicy: "image" },
  script: { primaryModel: "Claude Opus", fallbackModels: ["ChatGPT Pro", "Gemini"], queue: "standard", safetyPolicy: "text" },
  video: { primaryModel: "Sora", fallbackModels: ["Seedance Pro", "Kling"], queue: "gpu", safetyPolicy: "video" },
  image: { primaryModel: "Nano Banana Pro", fallbackModels: ["Gemini"], queue: "gpu", safetyPolicy: "image" },
  voice: { primaryModel: "Voice Studio", fallbackModels: ["Gemini"], queue: "realtime", safetyPolicy: "voice" },
  translation: { primaryModel: "Gemini", fallbackModels: ["ChatGPT Pro", "Claude Opus"], queue: "realtime", safetyPolicy: "multimodal" },
  avatar: { primaryModel: "Kling", fallbackModels: ["Sora", "Seedance Pro"], queue: "gpu", safetyPolicy: "video" }
};

export function routeAiTask(task: AiTask, options?: { premium?: boolean; needsRealtime?: boolean }): AiRoute {
  const route = routes[task];
  if (options?.needsRealtime) {
    return { ...route, queue: "realtime" };
  }
  if (options?.premium && route.queue === "standard") {
    return { ...route, queue: "priority" };
  }
  return route;
}
