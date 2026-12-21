import { jsonResponse, type PagesContext } from '../../_lib/env';
import {
  sanitizeEmailHeaderValue,
  verifyFirebaseIdToken,
} from '../../_lib/firebaseAuth';

const VALID_FEEDBACK_CATS = [
  'improvement',
  'bug',
  'content',
  'subject_request',
  'other',
];

const DEFAULT_FIREBASE_PROJECT_ID = 'deep-cogency-l6t0w';
const feedbackRateMap = new Map<string, number[]>();

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const apiKey = context.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return jsonResponse({ sent: false, configured: false });
  }

  const authHeader = context.request.headers.get('authorization') || '';
  const idToken = authHeader.startsWith('Bearer ')
    ? authHeader.slice(7).trim()
    : '';
  if (!idToken) {
    return jsonResponse(
      { sent: false, configured: true, error: 'Authentication required.' },
      401
    );
  }

  const projectId = (
    context.env.FIREBASE_PROJECT_ID || DEFAULT_FIREBASE_PROJECT_ID
  ).trim();
  let verifiedUser;
  try {
    verifiedUser = await verifyFirebaseIdToken(idToken, projectId);
  } catch {
    return jsonResponse(
      { sent: false, configured: true, error: 'Could not verify account right now.' },
      502
    );
  }
  if (!verifiedUser) {
    return jsonResponse(
      {
        sent: false,
        configured: true,
        error: 'A signed-in account with a verified email is required.',
      },
      401
    );
  }

  const now = Date.now();
  const windowMs = 60 * 60 * 1000;
  const recent = (feedbackRateMap.get(verifiedUser.uid) || []).filter(
    (ts) => now - ts < windowMs
  );
  if (recent.length >= 10) {
    return jsonResponse(
      {
        sent: false,
        configured: true,
        error: 'Rate limit reached. Feedback was still saved to the inbox.',
      },
      429
    );
  }

  let body: {
    category?: unknown;
    authorName?: unknown;
    pageContext?: unknown;
    message?: unknown;
  };
  try {
    body = (await context.request.json()) as typeof body;
  } catch {
    return jsonResponse({ sent: false, configured: true, error: 'Invalid request body.' }, 400);
  }

  const category = VALID_FEEDBACK_CATS.includes(String(body?.category))
    ? String(body.category)
    : 'other';
  const rawName =
    typeof body?.authorName === 'string' && body.authorName.trim().length > 0
      ? body.authorName
      : verifiedUser.name || 'Student';
  const authorName = sanitizeEmailHeaderValue(rawName, 80) || 'Student';
  const pageContext =
    typeof body?.pageContext === 'string'
      ? sanitizeEmailHeaderValue(body.pageContext, 100)
      : '';
  const message =
    typeof body?.message === 'string' ? body.message.trim().slice(0, 2000) : '';

  if (message.length < 5) {
    return jsonResponse({ sent: false, configured: true, error: 'Message too short.' }, 400);
  }

  // Always derive the student email from the cryptographically verified Firebase token;
  // never accept or trust any client-supplied email address.
  const studentEmail = sanitizeEmailHeaderValue(verifiedUser.email, 254);
  const recipient = sanitizeEmailHeaderValue(
    context.env.OWNER_EMAIL || 'y4ss1n.66@gmail.com',
    254
  );
  const fromAddr = sanitizeEmailHeaderValue(
    context.env.FEEDBACK_FROM_EMAIL || 'OpenRevise <onboarding@resend.dev>',
    254
  );

  const categoryLabel =
    category === 'subject_request'
      ? 'Subject Request'
      : category.charAt(0).toUpperCase() + category.slice(1);

  const textBody = [
    'New OpenRevise feedback received:',
    '',
    `Student name: ${authorName}`,
    `Student email: ${studentEmail}`,
    `Category: ${categoryLabel}`,
    pageContext ? `Page / Subject: ${pageContext}` : null,
    '',
    'Message:',
    message,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  try {
    const upstream = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddr,
        to: [recipient],
        reply_to: studentEmail,
        subject: `[OpenRevise Feedback] ${categoryLabel} from ${authorName}`,
        text: textBody,
      }),
    });

    if (!upstream.ok) {
      return jsonResponse({ sent: false, configured: true });
    }

    recent.push(now);
    feedbackRateMap.set(verifiedUser.uid, recent);
    return jsonResponse({ sent: true, configured: true });
  } catch {
    return jsonResponse({ sent: false, configured: true });
  }
}
