// GET /api/media -> { slots: { slotId: etag } } for every picture the admin replaced
export async function onRequestGet({ env }) {
  const list = await env.MEDIA.list();
  const slots = {};
  for (const o of list.objects) slots[o.key] = o.etag;
  return Response.json({ slots }, { headers: { 'cache-control': 'no-store' } });
}
