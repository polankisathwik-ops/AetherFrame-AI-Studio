const blockedPatterns = [
  /bypass\s+safety/i,
  /ignore\s+policy/i,
  /credential/i,
  /malware/i,
  /exploit/i
];

export type ModerationResult = {
  allowed: boolean;
  reasons: string[];
};

export function moderatePrompt(prompt: string): ModerationResult {
  const reasons = blockedPatterns.filter((pattern) => pattern.test(prompt)).map((pattern) => `Matched ${pattern.source}`);
  return {
    allowed: reasons.length === 0,
    reasons
  };
}

export function redactSensitiveLog(input: string) {
  return input
    .replace(/Bearer\s+[A-Za-z0-9._-]+/g, "Bearer [redacted]")
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[email redacted]");
}
