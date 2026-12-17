// Temporary public suspension gate for the production Pages site.
// Remove this file to restore normal site traffic. No content or R2 media is changed.
const PAGE = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="robots" content="noindex,nofollow">
  <meta name="theme-color" content="#14251d">
  <title>Temporarily Unavailable | PanAfrica Logistics</title>
  <style>
    :root{color-scheme:dark;font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
    *{box-sizing:border-box}
    body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:radial-gradient(ellipse at 50% 0%,#294a39 0,#14251d 55%,#0c1712 100%);color:#f2ead9}
    main{width:min(100%,620px);padding:clamp(28px,6vw,56px);border:1px solid rgba(242,234,217,.18);border-radius:26px;background:rgba(242,234,217,.07);box-shadow:0 28px 90px rgba(0,0,0,.3);text-align:center}
    .mark{width:54px;height:54px;margin:0 auto 24px;border:1px solid rgba(242,234,217,.4);border-radius:17px;display:grid;place-items:center;font-size:25px;color:#e0b76b}
    .eyebrow{margin:0 0 14px;color:#e0b76b;font-size:12px;font-weight:700;letter-spacing:.19em;text-transform:uppercase}
    h1{margin:0;font-size:clamp(30px,7vw,48px);line-height:1.08;letter-spacing:-.04em}
    p{margin:18px auto 0;max-width:440px;color:rgba(242,234,217,.78);font-size:16px;line-height:1.7}
    footer{margin-top:34px;padding-top:22px;border-top:1px solid rgba(242,234,217,.14);font-size:13px;color:rgba(242,234,217,.55)}
  </style>
</head>
<body>
  <main>
    <div class="mark" aria-hidden="true">P</div>
    <p class="eyebrow">PanAfrica Logistics</p>
    <h1>Website temporarily unavailable</h1>
    <p>Our website is temporarily offline. Please contact PanAfrica Logistics directly for service enquiries and assistance.</p>
    <footer>PanAfrica Logistics · Zimbabwe</footer>
  </main>
</body>
</html>`;

export async function onRequest() {
  return new Response(PAGE, {
    status: 503,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store, no-cache, must-revalidate, max-age=0",
      "retry-after": "3600",
      "x-robots-tag": "noindex, nofollow"
    }
  });
}
