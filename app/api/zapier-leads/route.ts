export async function POST(req: Request) {
  const webhookUrl = process.env.ZAPIER_LEADS_WEBHOOK_URL;
  if (!webhookUrl) {
    return new Response("Zapier webhook not configured", { status: 500 });
  }

  const body = await req.json();
  const { name, email, phone } = body;
  // Default stays "base44" for the existing pages; /ai sends its own source plus quiz context.
  const source = typeof body.source === "string" && body.source ? body.source : "base44";
  const extra =
    source === "base44"
      ? {}
      : {
          smsConsent: body.smsConsent,
          product: body.product,
          brand: body.brand,
          answers: body.answers,
          utm: body.utm,
          pageUrl: body.pageUrl,
        };

  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, phone, source, ...extra }),
  });

  return new Response(null, { status: res.ok ? 204 : 502 });
}
