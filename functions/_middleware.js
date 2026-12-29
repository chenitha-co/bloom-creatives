const COOKIE_NAME = "__Host-bloom_owner";
const SESSION_SECONDS = 12 * 60 * 60;

function base64url(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function fromBase64url(value) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(normalized + "=".repeat((4 - normalized.length % 4) % 4));
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}
async function hmacKey(secret) {
  return crypto.subtle.importKey("raw", new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}
async function createSession(secret) {
  const payload = base64url(new TextEncoder().encode(JSON.stringify({
    exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS, v: 1
  })));
  const signature = await crypto.subtle.sign("HMAC", await hmacKey(secret),
    new TextEncoder().encode(payload));
  return payload + "." + base64url(new Uint8Array(signature));
}
async function validSession(token, secret) {
  if (!token || token.length > 1024) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  try {
    const valid = await crypto.subtle.verify("HMAC", await hmacKey(secret),
      fromBase64url(parts[1]), new TextEncoder().encode(parts[0]));
    if (!valid) return false;
    const payload = JSON.parse(new TextDecoder().decode(fromBase64url(parts[0])));
    return payload.v === 1 && Number.isInteger(payload.exp) &&
      payload.exp > Math.floor(Date.now() / 1000);
  } catch { return false; }
}
async function constantTimeMatch(input, expected) {
  const encoder = new TextEncoder();
  const [aDigest, bDigest] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(input)),
    crypto.subtle.digest("SHA-256", encoder.encode(expected))
  ]);
  const a = new Uint8Array(aDigest);
  const b = new Uint8Array(bDigest);
  let difference = 0;
  for (let i = 0; i < a.length; i++) difference |= a[i] ^ b[i];
  return difference === 0;
}
function htmlResponse(body, status = 200, headers = {}) {
  return new Response(body, { status, headers: {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store, no-cache, must-revalidate, private",
    "Pragma": "no-cache",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "Content-Security-Policy": "default-src 'none'; img-src 'self'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; form-action 'self'; base-uri 'none'; frame-ancestors 'none'; script-src 'none'",
    ...headers
  }});
}
function maintenancePage() {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex,nofollow,noarchive">
  <meta name="theme-color" content="#08070c">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet">
  <title>Coming Soon | BLOOM CREATIVES</title>
  <style>
    *{box-sizing:border-box}
    body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:#08070c;color:#fff;font-family:'Outfit',sans-serif;text-align:center}
    main{width:min(100%,680px);padding:clamp(34px,7vw,64px) clamp(24px,6vw,52px);border:1px solid #ffffff20;border-radius:28px;background:linear-gradient(145deg,#191425,#0d0b12);box-shadow:0 24px 80px #0008}
    .brand{font-size:13px;font-weight:600;letter-spacing:.24em;color:#fff;margin-bottom:34px}
    .eyebrow{font-size:11px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:#b8a5e8}
    .line{width:48px;height:3px;border-radius:9px;background:#9b78ef;margin:24px auto}
    h1{font-size:clamp(32px,6vw,52px);line-height:1.08;letter-spacing:-.045em;margin:0 0 20px;font-weight:600}
    p{color:#c5bdd3;line-height:1.8;margin:0 auto;max-width:500px;font-size:15px}
    .foot{margin-top:30px;font-size:11px;letter-spacing:.16em;color:#958aa5;text-transform:uppercase}
  </style>
</head>
<body>
  <main>
    <div class="brand">BLOOM CREATIVES</div>
    <div class="eyebrow">A new experience is growing</div>
    <div class="line"></div>
    <h1>We're crafting something beautiful.</h1>
    <p>BLOOM CREATIVES is currently undergoing development and improvements. We're working behind the scenes to bring you a better experience. Please check back soon.</p>
    <div class="line"></div>
    <div class="foot">Thank you for your patience</div>
  </main>
</body>
</html>`;
}
function cookieValue(request) {
  const prefix = COOKIE_NAME + "=";
  for (const item of (request.headers.get("Cookie") || "").split(";")) {
    const part = item.trim();
    if (part.startsWith(prefix)) return part.slice(prefix.length);
  }
  return "";
}
export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  if (!env.BLOOM_PREVIEW_TOKEN || env.BLOOM_PREVIEW_TOKEN.length < 32 ||
      !env.BLOOM_SESSION_SECRET || env.BLOOM_SESSION_SECRET.length < 32) {
    return htmlResponse("<!doctype html><html lang='en'><meta charset='utf-8'><meta name='robots' content='noindex,nofollow'><title>Preview Setup | BLOOM CREATIVES</title><body style='background:#08070c;color:white;font-family:Arial,sans-serif;padding:48px'><h1>Private preview setup required</h1><p>The site owner needs to complete the encrypted Cloudflare Pages settings.</p></body></html>", 503);
  }

  const previewValues = url.searchParams.getAll("preview");
  if (previewValues.length === 1 &&
      await constantTimeMatch(previewValues[0], env.BLOOM_PREVIEW_TOKEN)) {
    const session = await createSession(env.BLOOM_SESSION_SECRET);
    url.searchParams.delete("preview");
    return new Response(null, { status: 303, headers: {
      "Location": url.pathname + (url.search ? url.search : ""),
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
      "Set-Cookie": COOKIE_NAME + "=" + session + "; Path=/; Max-Age=" + SESSION_SECONDS + "; HttpOnly; Secure; SameSite=Strict"
    }});
  }

  if (await validSession(cookieValue(request), env.BLOOM_SESSION_SECRET)) {
    const upstream = await next();
    const headers = new Headers(upstream.headers);
    headers.set("Cache-Control", "private, no-store, no-cache, must-revalidate");
    headers.set("Referrer-Policy", "no-referrer");
    return new Response(upstream.body, {
      status: upstream.status, statusText: upstream.statusText, headers
    });
  }

  return htmlResponse(maintenancePage(), 503, { "Retry-After": "3600" });
}

// Deployment trigger: keep the private preview middleware active.
