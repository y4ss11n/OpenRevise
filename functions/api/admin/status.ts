import { jsonResponse, type PagesContext } from '../../_lib/env';
import { verifyFirebaseIdToken } from '../../_lib/firebaseAuth';

const DEFAULT_FIREBASE_PROJECT_ID = 'deep-cogency-l6t0w';

export async function onRequestGet(context: PagesContext): Promise<Response> {
  const authHeader = context.request.headers.get('authorization') || '';
  const idToken = authHeader.startsWith('Bearer ')
    ? authHeader.slice(7).trim()
    : '';
  if (!idToken) {
    return jsonResponse({ isAdmin: false });
  }

  const projectId = (
    context.env.FIREBASE_PROJECT_ID || DEFAULT_FIREBASE_PROJECT_ID
  ).trim();
  try {
    const verified = await verifyFirebaseIdToken(idToken, projectId);
    if (!verified) {
      return jsonResponse({ isAdmin: false });
    }
    const ownerEmail = (context.env.OWNER_EMAIL || 'y4ss1n.66@gmail.com')
      .trim()
      .toLowerCase();
    const isAdmin =
      verified.emailVerified && verified.email.toLowerCase() === ownerEmail;
    return jsonResponse({ isAdmin });
  } catch {
    return jsonResponse({ isAdmin: false });
  }
}
