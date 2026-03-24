import { createHmac } from "crypto";

export function generateEliToken(email: string): string {
  const secret = process.env.SESSION_SECRET || process.env.ELI_MASTER_PASSWORD || "eli-fallback-secret";
  const payload = `${email}:${Date.now()}`;
  const sig = createHmac("sha256", secret).update(payload).digest("hex").slice(0, 16);
  return Buffer.from(`${payload}:${sig}`).toString("base64");
}

export function verifyEliToken(token: string): { valid: boolean; email?: string } {
  try {
    const decoded = Buffer.from(token, "base64").toString();
    const parts = decoded.split(":");
    if (parts.length < 3) return { valid: false };
    const sig = parts.pop()!;
    const payload = parts.join(":");
    const secret = process.env.SESSION_SECRET || process.env.ELI_MASTER_PASSWORD || "eli-fallback-secret";
    const expected = createHmac("sha256", secret).update(payload).digest("hex").slice(0, 16);
    if (sig !== expected) return { valid: false };
    const email = parts[0];
    return { valid: true, email };
  } catch {
    return { valid: false };
  }
}
