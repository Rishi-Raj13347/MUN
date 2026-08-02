import { SignJWT, jwtVerify } from 'jose';

// Secret key for JWT signing. Using a randomly generated string from env, or fallback for dev.
const secretKey = process.env.GUIDES_SESSION_SECRET || "fallback-secret-for-development-only-do-not-use-in-prod";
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
