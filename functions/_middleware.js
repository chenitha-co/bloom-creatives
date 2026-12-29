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
function htmlResponse(body, status = 200, headers = {}) {
  return new Response(body, { status, headers: {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store, no-cache, must-revalidate, private",
    "Pragma": "no-cache",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "Content-Security-Policy": "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
    ...headers
  }});
}
function loginPage(message = "") {
  const safe = message.replace(/[&<>"']/g, (c) =>
    ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[c]);
  return "<!doctype html><html lang='en'><head><meta charset='utf-8'>" +
    "<meta name='viewport' content='width=device-width,initial-scale=1'>" +
    "<meta name='robots' content='noindex,nofollow,noarchive'>" +
    "<title>Private Access | BLOOM CREATIVES</title><style>" +
    "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:#08070c;color:#fff;font-family:Arial,sans-serif}" +
    "main{width:min(100%,420px);padding:36px;border:1px solid #ffffff20;border-radius:24px;background:#15121d;box-shadow:0 24px 80px #0008}" +
    ".logo{width:66px;height:66px;object-fit:contain;margin-bottom:24px}h1{font-size:26px;line-height:1.2;margin:0 0 10px}p{color:#b9b2c8;line-height:1.6;margin:0 0 24px}" +
    "label{display:block;font-size:13px;margin-bottom:9px;color:#ded8eb}input{width:100%;padding:15px 14px;border:1px solid #514765;border-radius:12px;background:#0d0b12;color:#fff;font:inherit;outline:none}" +
    "input:focus{border-color:#a98bff;box-shadow:0 0 0 3px #8b5cf633}button{width:100%;margin-top:16px;padding:14px;border:0;border-radius:12px;background:#8055e8;color:#fff;font:600 15px Arial;cursor:pointer}" +
    ".error{color:#ffb4bd;font-size:13px;margin:0 0 14px}.foot{margin-top:24px;font-size:11px;color:#827b90;text-align:center;letter-spacing:.12em}</style></head><body><main>" +
    "<img class='logo' src='/assets/bloom-logo-hd.png' alt='BLOOM CREATIVES'><h1>Private Website Access</h1>" +
    "<p>This website is currently available to its owner only. Enter your password to continue.</p>" +
    (safe ? "<p class='error' role='alert'>" + safe + "</p>" : "") +
    "<form method='post' action='/__unlock' autocomplete='on'><label for='password'>Owner password</label>" +
    "<input id='password' name='password' type='password' autocomplete='current-password' required autofocus maxlength='1024'>" +
    "<button type='submit'>Unlock Website</button></form><div class='foot'>BLOOM CREATIVES · PRIVATE PREVIEW</div></main></body></html>";
}
function maintenancePage() {
  return "<!doctype html><html lang='en'><head><meta charset='utf-8'>" +
    "<meta name='viewport' content='width=device-width,initial-scale=1'>" +
    "<meta name='robots' content='noindex,nofollow,noarchive'>" +
    "<title>Coming Soon | BLOOM CREATIVES</title><style>" +
    "*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:#08070c;color:#fff;font-family:Arial,sans-serif;text-align:center}" +
    "main{width:min(100%,620px);padding:48px 32px;border:1px solid #ffffff20;border-radius:28px;background:linear-gradient(145deg,#191425,#0d0b12);box-shadow:0 24px 80px #0008}" +
    ".mark{width:76px;height:76px;object-fit:contain;margin-bottom:28px}h1{font-size:clamp(30px,6vw,48px);margin:0 0 16px;letter-spacing:-.04em}p{color:#c5bdd3;line-height:1.8;margin:0 auto;max-width:470px}.line{width:54px;height:3px;border-radius:9px;background:#9b78ef;margin:26px auto}.small{font-size:12px;letter-spacing:.18em;color:#a99bbd;text-transform:uppercase}</style></head><body><main>" +
    "<img class='mark' src='/assets/bloom-logo-hd.png' alt='BLOOM CREATIVES'>" +
    "<div class='small'>A new experience is growing</div><div class='line'></div>" +
    "<h1>We're crafting something beautiful.</h1>" +
    "<p>BLOOM CREATIVES is currently undergoing development and improvements. We're working behind the scenes to bring you a better experience. Please check back soon.</p>" +
    "<div class='line'></div><div class='small'>Thank you for your patience</div></main></body></html>";
}
function cookieValue(request) {
  const prefix = COOKIE_NAME + "=";
  for (const item of (request.headers.get("Cookie") || "").split(";")) {
    const part = item.trim();
    if (part.startsWith(prefix)) return part.slice(prefix.length);
  }
  return "";
}
async function passwordMatches(input, expected) {
  const encoder = new TextEncoder();
  const pair = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(input)),
    crypto.subtle.digest("SHA-256", encoder.encode(expected))
  ]);
  const a = new Uint8Array(pair[0]), b = new Uint8Array(pair[1]);
  let difference = 0;
  for (let i = 0; i < a.length; i++) difference |= a[i] ^ b[i];
  return difference === 0;
}
export async function onRequest({ request, env, next }) {
  const path = new URL(request.url).pathname;
  if (!env.BLOOM_SITE_PASSWORD || !env.BLOOM_SESSION_SECRET ||
      env.BLOOM_SESSION_SECRET.length < 32) {
    return htmlResponse("<!doctype html><html><meta charset='utf-8'><meta name='robots' content='noindex,nofollow'><title>Private Preview Setup</title><body style='background:#08070c;color:white;font-family:Arial;padding:48px'><h1>Private preview is not configured</h1><p>Check the encrypted Cloudflare Pages Production secrets.</p></body></html>", 503);
  }
  if (path === "/__owner-login" && request.method === "GET") return htmlResponse(loginPage());
  if (path === "/__unlock" && request.method === "POST") {
    let form;
    try { form = await request.formData(); }
    catch { return htmlResponse(loginPage("Please try again."), 400); }
    const password = form.get("password");
    if (typeof password !== "string" || password.length > 1024 ||
        !(await passwordMatches(password, env.BLOOM_SITE_PASSWORD))) {
      return htmlResponse(loginPage("Incorrect password. Please try again."), 401, {
        "Set-Cookie": COOKIE_NAME + "=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Strict"
      });
    }
    const token = await createSession(env.BLOOM_SESSION_SECRET);
    return new Response(null, { status: 303, headers: {
      "Location": "/", "Cache-Control": "no-store",
      "Set-Cookie": COOKIE_NAME + "=" + token + "; Path=/; Max-Age=" + SESSION_SECONDS + "; HttpOnly; Secure; SameSite=Strict"
    }});
  }
  if (path === "/__logout") {
    return new Response(null, { status: 303, headers: {
      "Location": "/", "Cache-Control": "no-store",
      "Set-Cookie": COOKIE_NAME + "=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Strict"
    }});
  }
  if (await validSession(cookieValue(request), env.BLOOM_SESSION_SECRET)) {\n    const upstream = await next();\n    const headers = new Headers(upstream.headers);\n    headers.set("Cache-Control", "private, no-store, no-cache, must-revalidate");\n    return new Response(upstream.body, { status: upstream.status, statusText: upstream.statusText, headers });\n  }
  return htmlResponse(maintenancePage());
}