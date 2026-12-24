import { createHash, randomBytes } from "node:crypto";

export const createSessionToken = () => {
  const token = randomBytes(32).toString("base64url");
  const tokenHash = createHash("sha256").update(token).digest("hex");
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

  return { token, tokenHash, expiresAt };
};
