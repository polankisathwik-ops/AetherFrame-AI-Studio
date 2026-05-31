import {
  Bot,
  BrainCircuit,
  Clapperboard,
  Globe2,
  Image as ImageIcon,
  Layers3,
  Mic2,
  PenTool,
  UserRoundCog,
  WandSparkles
} from "lucide-react";

export const platformModules = [
  {
    title: "AI Video Generation",
    description: "Motion graphics, SaaS explainers, product launches, reels, cinematic videos, anime clips, logo reveals, and 3D-style animations.",
    icon: Clapperboard,
    tags: ["MP4", "MOV", "GIF", "4K/8K", "Transparent"]
  },
  {
    title: "AI Image Generation",
    description: "Posters, thumbnails, concept art, branding assets, product images, backgrounds, inpainting, outpainting, and batch rendering.",
    icon: ImageIcon,
    tags: ["HD", "Upscale", "Remove BG", "Batch"]
  },
  {
    title: "AI Avatar System",
    description: "Talking presenters, digital humans, influencer avatars, mascots, lip sync, emotion controls, webcam capture, and clone avatars.",
    icon: Bot,
    tags: ["Lip sync", "Emotion", "Webcam", "Clone"]
  },
  {
    title: "AI Voice Models",
    description: "Text-to-speech, dubbing, voice cloning, narration, emotional voiceovers, noise removal, and multilingual studio audio.",
    icon: Mic2,
    tags: ["TTS", "Dubbing", "Clone", "Noise clean"]
  },
  {
    title: "Translation Engine",
    description: "Text, subtitle, voice, captions, dubbing, and real-time localization across English, Hindi, Telugu, Tamil, Spanish, French, Arabic, Japanese, Korean, and more.",
    icon: Globe2,
    tags: ["Captions", "Dubbing", "Live", "Locale QA"]
  },
  {
    title: "Script Generation",
    description: "YouTube scripts, Reels hooks, ad copy, explainer scripts, tone controls, templates, brainstorming, scene breakdowns, and storyboards.",
    icon: PenTool,
    tags: ["Hooks", "Tone", "Scenes", "Templates"]
  },
  {
    title: "AI Canvas",
    description: "Infinite creative canvas with drag-and-drop editing, visual scripting, storyboarding, motion planning, assets, timelines, and collaboration.",
    icon: Layers3,
    tags: ["Canvas", "Timeline", "Teams", "Autosave"]
  },
  {
    title: "AI Character System",
    description: "Consistent characters, anime styles, cinematic personas, outfits, facial expressions, voice links, and reusable presets.",
    icon: UserRoundCog,
    tags: ["Presets", "Anime", "Outfits", "Voice"]
  }
];

export const modelRouterMatrix = [
  { task: "Animation and motion graphics", model: "Seedance Pro", policy: "speed + motion fidelity" },
  { task: "Storytelling and scripts", model: "Claude Opus", policy: "long context + structure" },
  { task: "Image rendering and edits", model: "Nano Banana Pro", policy: "visual precision" },
  { task: "Cinematic video generation", model: "Sora", policy: "high-end realism" },
  { task: "Anime and character video", model: "Kling", policy: "style consistency" },
  { task: "Prompt enhancement and chat", model: "ChatGPT Pro", policy: "creative routing" },
  { task: "Multimodal QA and translation", model: "Gemini", policy: "language + media reasoning" }
];

export const showcaseVideos = [
  {
    title: "Holographic SaaS Launch",
    type: "Product Animation",
    detail: "UI flythrough, kinetic typography, multilingual captions.",
    gradient: "bg-[radial-gradient(circle_at_30%_20%,rgba(109,247,255,.9),transparent_22%),linear-gradient(135deg,#111827,#2d1b69,#07111f)]"
  },
  {
    title: "Creator Reel Kit",
    type: "Social Video",
    detail: "Nine-second hook variants with voice and caption packs.",
    gradient: "bg-[radial-gradient(circle_at_70%_30%,rgba(198,255,75,.65),transparent_24%),linear-gradient(135deg,#1b1f12,#0f172a,#25171b)]"
  },
  {
    title: "Anime Brand Mascot",
    type: "Character System",
    detail: "Preset identity, expression controls, and consistent scenes.",
    gradient: "bg-[radial-gradient(circle_at_55%_40%,rgba(255,107,107,.72),transparent_25%),linear-gradient(135deg,#1f1021,#0b1020,#12231f)]"
  },
  {
    title: "Logo Reveal Engine",
    type: "Motion Graphics",
    detail: "Transparent export, alpha channel, MP4/MOV/GIF output.",
    gradient: "bg-[radial-gradient(circle_at_44%_30%,rgba(143,92,255,.72),transparent_24%),linear-gradient(135deg,#0b0d18,#091d22,#10121a)]"
  },
  {
    title: "Before After Ads",
    type: "Marketing",
    detail: "Product image cleanup, upscaling, copy, and ad export.",
    gradient: "bg-[radial-gradient(circle_at_34%_42%,rgba(109,247,255,.62),transparent_24%),linear-gradient(135deg,#10121a,#1f1b12,#07111f)]"
  }
];

export const pricingPlans = [
  {
    name: "Basic",
    price: "Rs100 / $5",
    duration: "Monthly starter access",
    highlight: false,
    features: ["Limited daily credits", "5 AI videos daily", "Standard rendering", "Basic AI tools", "Limited exports"]
  },
  {
    name: "Creator",
    price: "Rs750 / $15",
    duration: "3 month creator plan",
    highlight: true,
    features: ["8 AI videos daily", "More AI tools", "Faster rendering", "Priority queue", "More storage"]
  },
  {
    name: "Annual",
    price: "Rs2000 / $50",
    duration: "Yearly premium access",
    highlight: false,
    features: ["Unlimited credits", "Unlimited AI tools", "Unlimited AI videos", "4K/8K export", "Priority support", "Cloud backup"]
  }
];

export const toolShortcuts = [
  WandSparkles,
  BrainCircuit,
  Clapperboard,
  ImageIcon,
  Mic2,
  Globe2
];
