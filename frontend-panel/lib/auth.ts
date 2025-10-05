import { cookies } from "next/headers";
import crypto from "crypto";

export interface AdminUser {
  id: string;
  email: string;
  authToken: string;
  twoFactorEnabled: boolean;
}

export function generateAuthToken(): string {
  return crypto.randomBytes(32).toString("base64url");
}

export function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password).digest("hex");
}

export function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

export function generate2FASecret(): string {
  return crypto.randomBytes(20).toString("base64url");
}

export function verify2FAToken(secret: string, token: string): boolean {
  const timeStep = Math.floor(Date.now() / 30000);
  const hash = crypto
    .createHmac("sha1", secret)
    .update(timeStep.toString())
    .digest("hex");
  const expectedToken = Number.parseInt(hash.slice(-6), 16)
    .toString()
    .slice(-6)
    .padStart(6, "0");
  return token === expectedToken;
}

export async function getCurrentAdmin(): Promise<AdminUser | null> {
  const cookieStore = await cookies();
  const authToken = cookieStore.get("admin_auth_token")?.value;

  if (!authToken) {
    return null;
  }

  return {
    id: "demo-admin-id",
    email: "admin@zus.pl",
    authToken,
    twoFactorEnabled: false,
  };
}

export async function setAuthCookie(token: string) {
  const cookieStore = await cookies();
  cookieStore.set("admin_auth_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365,
  });
}

export async function clearAuthCookie() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_auth_token");
}
