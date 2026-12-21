import { jsonResponse, type PagesContext } from '../../_lib/env';

export async function onRequestGet(context: PagesContext): Promise<Response> {
  const configured = Boolean(context.env.RESEND_API_KEY?.trim());
  return jsonResponse({ emailConfigured: configured });
}
