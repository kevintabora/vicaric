import { createHash } from "node:crypto";
import f from "../../../content/form.json";
import { base } from "../../../config/site";
const limits = new Map();
export async function POST(req) {
  const env = process.env,
    fail = (status, error) => Response.json({ error }, { status });
  const origin = req.headers.get("origin");
  if (
    ![
      base,
      env.VERCEL_URL && "https://" + env.VERCEL_URL,
      env.NODE_ENV === "development" && new URL(req.url).origin,
    ]
      .filter(Boolean)
      .includes(origin)
  )
    return fail(403);
  if (
    !req.headers.get("content-type")?.startsWith("application/json") ||
    !req.body
  )
    return fail(400);
  const now = Date.now(),
    ip = env.VERCEL
      ? req.headers.get("x-vercel-forwarded-for") ||
        req.headers.get("x-real-ip")
      : "local";
  for (let [k, v] of limits) if (v.until <= now) limits.delete(k);
  let entry = limits.get(ip) || { until: now + 60000, count: 0 };
  limits.set(ip, entry);
  if (++entry.count > 5)
    return fail(429, "Please wait a minute before trying again.");
  let data;
  try {
    let chunks = [],
      size = 0;
    for await (const chunk of req.body) {
      size += chunk.length;
      if (size > 24000) return fail(413);
      chunks.push(chunk);
    }
    data = JSON.parse(Buffer.concat(chunks).toString());
  } catch {
    return fail(400);
  }
  const keys = [
    "name",
    "email",
    "organization",
    "title",
    "phone",
    "area",
    "message",
  ];
  if (
    !data ||
    data.website ||
    data.consent !== "on" ||
    keys.some((k) => typeof (data[k] ?? "") !== "string")
  )
    return fail(400);
  let x = Object.fromEntries(
    keys.map((k) => [
      k,
      (data[k] || "")
        .replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, " ")
        .trim(),
    ]),
  );
  if (
    keys.some(
      (k) =>
        x[k].length > (k === "message" ? 4000 : 200) ||
        (k !== "message" && x[k].includes("\n")),
    ) ||
    !x.name ||
    !x.message ||
    !f.areas.includes(x.area) ||
    !/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
      x.email,
    )
  )
    return fail(422, "Check your name, email, area of interest and message.");
  if (env.NODE_ENV === "development" && env.CONTACT_TEST === "true")
    return Response.json({ test: true });
  if (!env.RESEND_API_KEY || !env.CONTACT_FROM_EMAIL || !env.CONTACT_TO_EMAIL)
    return fail(503);
  const text = keys
    .map((k) => k.toUpperCase() + "\n" + (x[k] || "—"))
    .join("\n\n");
  try {
    let res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + env.RESEND_API_KEY,
        "Content-Type": "application/json",
        "Idempotency-Key": createHash("sha256").update(text).digest("hex"),
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM_EMAIL,
        to: [env.CONTACT_TO_EMAIL],
        reply_to: x.email,
        subject: "New Vicaric Inquiry — " + x.area,
        text,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (res.ok && (await res.json()).id) return Response.json({ sent: true });
  } catch {}
  return fail(502);
}
