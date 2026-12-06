// Words, contacts and section visibility. GET is public; POST checks the passcode; PUT saves (passcode required).
const authed = (req, env) => env.ADMIN_TOKEN && req.headers.get('authorization') === `Bearer ${env.ADMIN_TOKEN}`;
export async function onRequestGet({ env }) {
  const o = await env.MEDIA.get('content.json');
  return new Response(o ? await o.text() : '{}', { headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
}
export async function onRequestPost({ env, request }) {
  if (!env.ADMIN_TOKEN) return new Response('ADMIN_TOKEN secret is not set. Add it in Pages > Settings > Variables and Secrets, then redeploy.', { status: 503 });
  if (!env.MEDIA) return new Response('MEDIA R2 binding is missing. Add it in Pages > Settings > Bindings, then redeploy.', { status: 503 });
  if (!authed(request, env)) return new Response('Unauthorized', { status: 401 });
  return new Response('ok');
}
export async function onRequestPut({ env, request }) {
  if (!authed(request, env)) return new Response('Unauthorized', { status: 401 });
  const txt = await request.text();
  if (txt.length > 50000) return new Response('Too large', { status: 413 });
  try { JSON.parse(txt); } catch (e) { return new Response('Bad JSON', { status: 400 }); }
  await env.MEDIA.put('content.json', txt, { httpMetadata: { contentType: 'application/json' } });
  return new Response('ok');
}
