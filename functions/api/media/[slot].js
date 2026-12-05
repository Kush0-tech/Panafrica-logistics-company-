// GET serves a replaced picture; PUT and DELETE need the admin token (env ADMIN_TOKEN)
const ok = s => /^[a-z0-9-]{1,32}$/.test(s);
const authed = (req, env) => env.ADMIN_TOKEN && req.headers.get('authorization') === `Bearer ${env.ADMIN_TOKEN}`;
export async function onRequestGet({ params, env }) {
  if (!ok(params.slot)) return new Response('Bad slot', { status: 400 });
  const o = await env.MEDIA.get(params.slot);
  if (!o) return new Response('Not found', { status: 404 });
  return new Response(o.body, { headers: { 'content-type': o.httpMetadata?.contentType || 'image/jpeg', 'cache-control': 'public, max-age=31536000, immutable' } });
}
export async function onRequestPut({ params, env, request }) {
  if (!authed(request, env)) return new Response('Unauthorized', { status: 401 });
  if (!ok(params.slot)) return new Response('Bad slot', { status: 400 });
  const body = await request.arrayBuffer();
  if (body.byteLength > 8 * 1024 * 1024) return new Response('Too large', { status: 413 });
  await env.MEDIA.put(params.slot, body, { httpMetadata: { contentType: request.headers.get('content-type') || 'image/jpeg' } });
  return new Response('ok');
}
export async function onRequestDelete({ params, env, request }) {
  if (!authed(request, env)) return new Response('Unauthorized', { status: 401 });
  if (!ok(params.slot)) return new Response('Bad slot', { status: 400 });
  await env.MEDIA.delete(params.slot);
  return new Response('ok');
}
