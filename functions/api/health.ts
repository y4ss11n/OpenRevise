import { jsonResponse } from '../_lib/env';

export async function onRequestGet(): Promise<Response> {
  return jsonResponse({ ok: true, timestamp: new Date().toISOString() });
}
