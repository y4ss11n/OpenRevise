const GOOGLE_SECURETOKEN_JWK_URL =
  'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';

const EMAIL_FORMAT_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface JwkKey extends JsonWebKey {
  kid?: string;
  alg?: string;
  kty?: string;
}

interface JwkCache {
  keys: Map<string, CryptoKey>;
  expiresAt: number;
}

let cachedJwks: JwkCache | null = null;

export interface VerifiedFirebaseUser {
  uid: string;
  email: string;
  emailVerified: boolean;
  name?: string;
}

function base64UrlToBytes(input: string): Uint8Array {
  const padded = input
    .replace(/-/g, '+')
    .replace(/_/g, '/')
    .padEnd(Math.ceil(input.length / 4) * 4, '=');
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function decodeJwtJson(segment: string): Record<string, unknown> | null {
  try {
    const bytes = base64UrlToBytes(segment);
    const text = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(text);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

function parseMaxAgeSeconds(cacheControl: string | null): number {
  if (!cacheControl) return 3600;
  const match = cacheControl.match(/max-age=(\d+)/i);
  if (!match) return 3600;
  const parsed = Number(match[1]);
  if (!Number.isFinite(parsed) || parsed <= 0) return 3600;
  return Math.min(parsed, 86400);
}

async function fetchGoogleJwks(forceRefresh: boolean): Promise<Map<string, CryptoKey>> {
  const now = Date.now();
  if (!forceRefresh && cachedJwks && now < cachedJwks.expiresAt) {
    return cachedJwks.keys;
  }

  const res = await fetch(GOOGLE_SECURETOKEN_JWK_URL, {
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) {
    throw new Error('Failed to fetch Firebase signing keys.');
  }

  const data = (await res.json()) as { keys?: JwkKey[] };
  if (!Array.isArray(data?.keys) || data.keys.length === 0) {
    throw new Error('Invalid Firebase signing key set.');
  }

  const keyMap = new Map<string, CryptoKey>();
  for (const jwk of data.keys) {
    if (!jwk.kid || jwk.kty !== 'RSA') continue;
    const cryptoKey = await crypto.subtle.importKey(
      'jwk',
      jwk,
      { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
      false,
      ['verify']
    );
    keyMap.set(jwk.kid, cryptoKey);
  }

  if (keyMap.size === 0) {
    throw new Error('No usable Firebase RS256 signing keys found.');
  }

  const maxAgeSec = parseMaxAgeSeconds(res.headers.get('cache-control'));
  cachedJwks = {
    keys: keyMap,
    expiresAt: now + maxAgeSec * 1000,
  };
  return keyMap;
}

/**
 * Cryptographically verifies a Firebase Auth ID token (RS256) using Google's
 * public JWKs and Web Crypto API so it works in both Node.js and Cloudflare Workers.
 * Requires no IAM permissions or service account keys.
 */
export async function verifyFirebaseIdToken(
  idToken: string,
  expectedProjectId: string
): Promise<VerifiedFirebaseUser | null> {
  if (!idToken || !expectedProjectId) return null;

  const parts = idToken.trim().split('.');
  if (parts.length !== 3) return null;

  const [headerB64, payloadB64, signatureB64] = parts;
  const header = decodeJwtJson(headerB64);
  const payload = decodeJwtJson(payloadB64);
  if (!header || !payload) return null;

  if (header.alg !== 'RS256') return null;
  const kid = typeof header.kid === 'string' ? header.kid.trim() : '';
  if (!kid) return null;

  const nowSec = Math.floor(Date.now() / 1000);
  const exp = typeof payload.exp === 'number' ? payload.exp : 0;
  const iat = typeof payload.iat === 'number' ? payload.iat : 0;
  const authTime = typeof payload.auth_time === 'number' ? payload.auth_time : 0;
  const aud = typeof payload.aud === 'string' ? payload.aud : '';
  const iss = typeof payload.iss === 'string' ? payload.iss : '';
  const sub = typeof payload.sub === 'string' ? payload.sub.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim() : '';
  const emailVerified = payload.email_verified === true;
  const name = typeof payload.name === 'string' ? payload.name.trim() : undefined;

  if (aud !== expectedProjectId) return null;
  if (iss !== `https://securetoken.google.com/${expectedProjectId}`) return null;
  if (!sub || sub.length > 128) return null;
  if (exp <= nowSec) return null;
  if (iat > nowSec + 60) return null;
  if (authTime > nowSec + 60) return null;
  if (!emailVerified || !email || email.length > 254 || !EMAIL_FORMAT_REGEX.test(email)) {
    return null;
  }

  let keys = await fetchGoogleJwks(false);
  let key = keys.get(kid);
  if (!key) {
    keys = await fetchGoogleJwks(true);
    key = keys.get(kid);
  }
  if (!key) return null;

  let signatureBytes: Uint8Array;
  try {
    signatureBytes = base64UrlToBytes(signatureB64);
  } catch {
    return null;
  }

  const signedBytes = new TextEncoder().encode(`${headerB64}.${payloadB64}`);
  const isValid = await crypto.subtle.verify(
    'RSASSA-PKCS1-v1_5',
    key,
    signatureBytes as BufferSource,
    signedBytes as BufferSource
  );
  if (!isValid) return null;

  return {
    uid: sub,
    email,
    emailVerified: true,
    name: name && name.length > 0 ? name.slice(0, 80) : undefined,
  };
}

export function sanitizeEmailHeaderValue(value: string, maxLen: number): string {
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen);
}
