// 升中選校進階版 Worker 骨架 — 未部署、未開收費。
// 模式：BMC 購買電郵 + 6 位 OTP 解鎖（仿帶組百寶袋）。
// 密鑰（OTP_SECRET、MAIL_API_KEY）經 wrangler secret 設定，唔入 repo。
// TODO（開賣時）：BMC 購買名單同步入 KV、OTP 電郵寄送、/premium 內容派發。

const CORS = {
  "Access-Control-Allow-Origin": "https://cobbidea.github.io",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type,Authorization",
};

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...CORS },
  });
}

async function hmacHex(secret, msg) {
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(msg));
  return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, "0")).join("");
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { headers: CORS });

    if (url.pathname === "/request-otp" && request.method === "POST") {
      const { email } = await request.json().catch(() => ({}));
      if (!email) return json({ error: "email required" }, 400);
      const buyer = await env.BUYERS.get(`buyer:${email.toLowerCase()}`);
      if (!buyer) return json({ error: "not a buyer" }, 403);
      const code = String(Math.floor(100000 + Math.random() * 900000));
      const hash = await hmacHex(env.OTP_SECRET, `${email.toLowerCase()}:${code}`);
      await env.BUYERS.put(`otp:${email.toLowerCase()}`, hash, { expirationTtl: 600 });
      // TODO: 用 MAIL_API_KEY 經電郵服務寄 code 畀買家
      return json({ ok: true });
    }

    if (url.pathname === "/verify" && request.method === "POST") {
      const { email, code } = await request.json().catch(() => ({}));
      if (!email || !code) return json({ error: "email and code required" }, 400);
      const stored = await env.BUYERS.get(`otp:${email.toLowerCase()}`);
      const hash = await hmacHex(env.OTP_SECRET, `${email.toLowerCase()}:${code}`);
      if (!stored || stored !== hash) return json({ error: "invalid code" }, 401);
      await env.BUYERS.delete(`otp:${email.toLowerCase()}`);
      const exp = Date.now() + 24 * 3600 * 1000;
      const token = await hmacHex(env.OTP_SECRET, `${email.toLowerCase()}:${exp}`);
      return json({ ok: true, token, exp });
    }

    if (url.pathname.startsWith("/premium/")) {
      // TODO: 驗證 Authorization token 後派進階內容
      return json({ error: "not launched" }, 501);
    }

    return json({ error: "not found" }, 404);
  },
};
