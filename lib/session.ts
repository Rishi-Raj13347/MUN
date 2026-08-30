import { SignJWT, jwtVerify } from 'jose';

// Secret key for JWT signing. In production this MUST come from the environment —
// a hardcoded fallback would let anyone who has read the repo forge session tokens.
const secretKey = process.env.GUIDES_SESSION_SECRET ||
  (process.env.NODE_ENV === "production"
    ? (() => { throw new Error("GUIDES_SESSION_SECRET must be set in production"); })()
    : "dev-only-insecure-secret");
const encodedKey = new TextEncoder().encode(secretKey);

export async function createGuidesSessionToken(): Promise<string> {
  return new SignJWT({ authorized: true })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('30d')
    .sign(encodedKey);
}

export async function verifyGuidesSessionToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  try {
    const { payload } = await jwtVerify(token, encodedKey, {
      algorithms: ['HS256'],
    });
    return !!payload.authorized;
  } catch (err) {
    return false;
  }
}
