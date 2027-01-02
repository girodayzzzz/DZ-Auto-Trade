// Only public codes belong here. Assignments, contracts and decisions stay private.
const activeCodes = new Set([
  'P001', 'P002', 'P003', 'P004', 'P005',
  'P006', 'P007', 'P008', 'P009', 'P010',
]);
const allowedOrigins = new Set(['https://dzautotrade.si', 'https://www.dzautotrade.si']);
const maxBytes = 96;

function reply(status, code) {
  return Response.json(code ? { valid: true, code } : { valid: false }, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...(status === 405 ? { Allow: 'POST' } : {}),
    },
  });
}

export async function onRequest({ request }) {
  if (request.method !== 'POST') return reply(405);
  const origin = request.headers.get('Origin');
  if (!allowedOrigins.has(origin) || origin !== new URL(request.url).origin) return reply(403);
  if (request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return reply(415);
  }
  if (Number(request.headers.get('Content-Length')) > maxBytes) return reply(413);
  if (!request.body) return reply(400);

  // Limit streamed requests too, even if Content-Length is absent.
  const reader = request.body.getReader();
  const bytes = new Uint8Array(maxBytes);
  let length = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (length + value.length > maxBytes) {
        await reader.cancel();
        return reply(413);
      }
      bytes.set(value, length);
      length += value.length;
    }
    const input = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes.subarray(0, length)));
    if (!input || Object.keys(input).length !== 1 || typeof input.code !== 'string') return reply(400);
    const code = input.code.trim();
    if (!/^[A-Za-z][0-9]{3}$/.test(code)) return reply(200);
    const normalized = code.toUpperCase();
    return reply(200, activeCodes.has(normalized) ? normalized : null);
  } catch {
    return reply(400);
  }
}
