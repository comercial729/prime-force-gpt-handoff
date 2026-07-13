export default async function handler(request, response) {
  if (request.method !== 'POST') return response.status(405).json({ ok: false, error: 'method_not_allowed' });
  try {
    const body = request.body || {};
    const required = ['name', 'phone', 'privacy_consent'];
    for (const field of required) {
      if (!body[field]) return response.status(400).json({ ok: false, error: 'missing_' + field });
    }
    const payload = {
      name: String(body.name).slice(0, 120),
      phone: String(body.phone).slice(0, 40),
      email: body.email ? String(body.email).slice(0, 160) : '',
      interest: body.interest ? String(body.interest).slice(0, 120) : '',
      message: body.message ? String(body.message).slice(0, 1000) : '',
      formName: body.form_name || body.formName || 'prime_force_site',
      createdAt: new Date().toISOString()
    };
    if (process.env.LEAD_WEBHOOK_URL) {
      const webhook = await fetch(process.env.LEAD_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!webhook.ok) return response.status(502).json({ ok: false, error: 'webhook_failed' });
    } else {
      console.log('prime_force_lead', payload);
    }
    return response.status(200).json({ ok: true });
  } catch (error) {
    return response.status(500).json({ ok: false, error: 'server_error' });
  }
}
