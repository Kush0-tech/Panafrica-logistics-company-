// GET serves a replaced picture; PUT and DELETE need the admin token (env ADMIN_TOKEN)
const ok = s => /^[a-z0-9-]{1,32}$/.test(s);
const authed = (req, env) => env.ADMIN_TOKEN && req.headers.get('authorization') === `Bearer ${env.ADMIN_TOKEN}`;
export async function onRequestGet({ params, env, request }) {
  if (!ok(params.slot)) return new Response('Bad slot', { status: 400 });
  const ranged = request.headers.has('range');
  const o = await env.MEDIA.get(params.slot, ranged ? { range: request.headers } : undefined);
  if (!o) return new Response('Not found', { status: 404 });
  const h = { 'content-type': o.httpMetadata?.contentType || 'image/jpeg', 'cache-control': 'public, max-age=31536000, immutable', 'accept-ranges': 'bytes' };
  if (ranged && o.range) {
    const { offset = 0, length = o.size - offset } = o.range;
    h['content-range'] = `bytes ${offset}-${offset + length - 1}/${o.size}`; h['content-length'] = String(length);
    return new Response(o.body, { status: 206, headers: h });
  }
  h['content-length'] = String(o.size);
  return new Response(o.body, { headers: h });
}
export async function onRequestPut({ params, env, request }) {
  if (!authed(request, env)) return new Response('Unauthorized', { status: 401 });
  if (!ok(params.slot)) return new Response('Bad slot', { status: 400 });
  const body = await request.arrayBuffer();
  const type = request.headers.get('content-type') || 'image/jpeg';
  if (body.byteLength > (type.startsWith('video/') ? 40 : 8) * 1024 * 1024) return new Response('Too large', { status: 413 });
  await env.MEDIA.put(params.slot, body, { httpMetadata: { contentType: type } });
  return new Response('ok');
}
export async function onRequestDelete({ params, env, request }) {
  if (!authed(request, env)) return new Response('Unauthorized', { status: 401 });
  if (!ok(params.slot)) return new Response('Bad slot', { status: 400 });
  await env.MEDIA.delete(params.slot);
  return new Response('ok');
}
