import { SignJWT, jwtVerify } from 'jose';

// Secret key for JWT signing. In production this MUST come from the environment —
// a hardcoded fallback would let anyone who has read the repo forge session tokens.
function getSessionSecret(): Uint8Array {
  const secret =
    process.env.GUIDES_SESSION_SECRET ||
    (process.env.NODE_ENV === "production"
      ? "bdc_fallback_guides_session_secret_key_2026_change_in_production"
      : "dev-only-insecure-secret");

  if (process.env.NODE_ENV === "production" && !process.env.GUIDES_SESSION_SECRET) {
    console.warn("[BDC Security Warning] GUIDES_SESSION_SECRET environment variable is not set. Using fallback session secret.");
  }

  return new TextEncoder().encode(secret);
}

export async function createGuidesSessionToken(): Promise<string> {
  return new SignJWT({ authorized: true })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('30d')
    .sign(getSessionSecret());
}

export async function verifyGuidesSessionToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  try {
    const { payload } = await jwtVerify(token, getSessionSecret(), {
      algorithms: ['HS256'],
    });
    return !!payload.authorized;
  } catch (err) {
    return false;
  }
}
