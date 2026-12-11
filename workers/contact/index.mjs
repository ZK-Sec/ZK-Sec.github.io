const ORIGIN = 'https://www.zeroknowledges.com';
const PATH = '/api/project-inquiry';
const RECIPIENT = 'contact@zeroknowledges.com';
const SENDER = 'inquiries@forms.zeroknowledges.com';
const MAX_BODY_BYTES = 24 * 1024;
const EMAIL_PATTERN = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$/;

function result(status, code) {
  return Response.json({ code }, { status, headers: { 'Cache-Control': 'no-store' } });
}

async function parseBody(request) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error('Empty request');
  const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: false });
  let bytes = 0;
  let json = '';

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new RangeError('Body too large');
      }
      json += decoder.decode(value, { stream: true });
    }
    return JSON.parse(json + decoder.decode());
  } finally {
    reader.releaseLock();
  }
}

function validField(value, maxLength) {
  return typeof value === 'string' && value.trim().length > 0 && value.length <= maxLength;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.origin !== ORIGIN || url.pathname !== PATH) return result(404, 'not_found');
    if (request.method !== 'POST') return result(405, 'method_not_allowed');
    if (request.headers.get('Origin') !== ORIGIN) return result(403, 'forbidden');
    if (request.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/json') {
      return result(415, 'unsupported_content_type');
    }
    if (Number(request.headers.get('Content-Length')) > MAX_BODY_BYTES) return result(413, 'too_large');
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    if (env.INQUIRY_RATE) {
      const { success } = await env.INQUIRY_RATE.limit({ key: ip });
      if (!success) return result(429, 'rate_limited');
    } else if (env.EDGE_RATE_LIMIT !== 'enabled') {
      return result(503, 'unavailable');
    }

    let data;
    try {
      data = await parseBody(request);
    } catch (error) {
      if (error instanceof RangeError) return result(413, 'too_large');
      return result(400, 'invalid_input');
    }
    if (!data || !validField(data.company, 200) || !validField(data.email, 254)
      || !EMAIL_PATTERN.test(data.email.trim()) || !validField(data.message, 5256)
      || (data.website !== undefined && data.website !== '')) {
      return result(400, 'invalid_input');
    }

    const company = data.company.trim();
    const email = data.email.trim();
    const message = data.message.trim();
    try {
      await env.EMAIL.send({
        from: { email: SENDER, name: 'Zero Knowledge Security' },
        to: RECIPIENT,
        replyTo: email,
        subject: 'New project inquiry | Zero Knowledge Security',
        text: `Name or company: ${company}\nWork email: ${email}\n\n${message}`,
      });
      return result(200, 'sent');
    } catch {
      return result(502, 'delivery_unavailable');
    }
  },
};
