const subjects = new Map([
  ['shopify', 'Shopify'],
  ['role', 'Job opportunity'],
  ['technical', 'Technical collaboration'],
  ['general', 'General inquiry'],
]);

export async function contact(request, env, transport = fetch) {
  const origin = request.headers.get('Origin');
  if (
    !origin ||
    origin !== env.PORTFOLIO_ORIGIN ||
    new URL(request.url).pathname != '/contact'
  )
    return new Response(null, { status: 403 });
  const headers = {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Cache-Control': 'no-store',
    Vary: 'Origin',
  };
  const finish = (status) =>
    Response.json({ accepted: status === 202 }, { status, headers });
  if (request.method === 'OPTIONS')
    return new Response(null, { status: 204, headers });
  if (request.method !== 'POST') return finish(405);
  if (request.headers.get('Content-Type')?.split(';')[0] !== 'application/json')
    return finish(415);
  try {
    const limit = await env.CONTACT_LIMIT.limit({
      key: request.headers.get('CF-Connecting-IP') || 'unknown',
    });
    if (!limit.success) return finish(429);
    const reader = request.body?.getReader();
    if (!reader) return finish(400);
    const decoder = new TextDecoder();
    let raw = '',
      size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 12288) {
        await reader.cancel();
        return finish(413);
      }
      raw += decoder.decode(value, { stream: true });
    }
    let data;
    try {
      data = JSON.parse(raw + decoder.decode());
    } catch {
      return finish(400);
    }
    const { id, topic, reply, message, token } = data ?? {};
    if (
      ![id, reply, message, token].every(
        (v) => typeof v === 'string' && v.trim(),
      ) ||
      !subjects.has(topic) ||
      !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(id) ||
      reply.length > 254 ||
      !/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(reply) ||
      message.length > 1200 ||
      token.length > 2048
    )
      return finish(400);
    const check = await transport(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        body: new URLSearchParams({
          secret: env.TURNSTILE_SECRET,
          response: token,
        }),
      },
    );
    if (!check.ok) return finish(502);
    const result = await check.json();
    if (
      result.success !== true ||
      result.hostname !== new URL(origin).hostname ||
      result.action !== 'portfolio'
    )
      return finish(403);
    const sent = await transport('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + env.RESEND_API_KEY,
        'Content-Type': 'application/json',
        'Idempotency-Key': id,
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM,
        to: [env.CONTACT_TO],
        reply_to: reply,
        subject: '[Portfolio] ' + subjects.get(topic),
        text: message.trim(),
      }),
    });
    return finish(sent.ok && (await sent.json()).id ? 202 : 502);
  } catch {
    return finish(502);
  }
}
export default { fetch: (request, env) => contact(request, env) };
