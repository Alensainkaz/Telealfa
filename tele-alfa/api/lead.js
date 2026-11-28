// POST /api/lead — приём заявки: проверка, отправка в WhatsApp и копия на почту.
// Ключи только в переменных окружения Vercel (см. .env.example).

// shortcut: лимит частоты в памяти одного инстанса функции; если спам пойдёт, перейти на Vercel Firewall rate limiting или KV
const hits = new Map()
const LIMIT = 5
const WINDOW_MS = 10 * 60 * 1000

const clean = (v, max) => String(v ?? '').trim().slice(0, max)

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' })
  const body = req.body && typeof req.body === 'object' ? req.body : {}

  // honeypot: боту отвечаем «успехом» и ничего не отправляем
  if (body.website) return res.status(200).json({ ok: true })

  const ip = String(req.headers['x-forwarded-for'] ?? '').split(',')[0].trim() || 'unknown'
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= LIMIT) return res.status(429).json({ error: 'too_many_requests' })
  hits.set(ip, [...recent, now])

  const lead = {
    name: clean(body.name, 100),
    phone: clean(body.phone, 30),
    company: clean(body.company, 150),
    service: clean(body.service, 200),
    message: clean(body.message, 2000),
  }
  if (!lead.name || !/^7\d{10}$/.test(lead.phone.replace(/\D/g, '')) || !lead.service || body.consent !== true) {
    return res.status(400).json({ error: 'invalid' })
  }

  const text = [
    'Заявка с сайта telealfa.kz',
    `Имя: ${lead.name}`,
    `Телефон: ${lead.phone}`,
    lead.company && `Компания: ${lead.company}`,
    `Услуга: ${lead.service}`,
    lead.message && `Сообщение: ${lead.message}`,
    `Язык: ${body.locale === 'kk' ? 'KZ' : 'RU'}`,
  ]
    .filter(Boolean)
    .join('\n')

  const deliveries = [sendWhatsApp(text), sendEmail(text, lead)].filter(Boolean)
  if (!deliveries.length) return res.status(503).json({ error: 'not_configured' })

  const results = await Promise.allSettled(deliveries)
  results.forEach((r) => r.status === 'rejected' && console.error('lead delivery failed:', r.reason?.message))
  return results.some((r) => r.status === 'fulfilled')
    ? res.status(200).json({ ok: true })
    : res.status(502).json({ error: 'delivery_failed' })
}

// Пока реализован только Green-API (WHATSAPP_SENDER_ID = idInstance, WHATSAPP_TOKEN = apiTokenInstance).
// Для WhatsApp Cloud API нужен одобренный шаблон сообщения — добавить, когда клиент выберет провайдера.
function sendWhatsApp(text) {
  const { WHATSAPP_PROVIDER, WHATSAPP_TOKEN, WHATSAPP_SENDER_ID, WHATSAPP_TO } = process.env
  if (WHATSAPP_PROVIDER !== 'green-api' || !WHATSAPP_TOKEN || !WHATSAPP_SENDER_ID || !WHATSAPP_TO) return null
  return post(`https://api.green-api.com/waInstance${WHATSAPP_SENDER_ID}/sendMessage/${WHATSAPP_TOKEN}`, {
    chatId: `${WHATSAPP_TO}@c.us`,
    message: text,
  })
}

function sendEmail(text, lead) {
  const { RESEND_API_KEY, LEAD_EMAIL_FROM, LEAD_EMAIL_TO } = process.env
  if (!RESEND_API_KEY || !LEAD_EMAIL_FROM || !LEAD_EMAIL_TO) return null
  return post(
    'https://api.resend.com/emails',
    {
      from: LEAD_EMAIL_FROM,
      to: LEAD_EMAIL_TO,
      subject: `Заявка с сайта: ${lead.name.replace(/\s+/g, ' ')}`,
      text,
    },
    { Authorization: `Bearer ${RESEND_API_KEY}` },
  )
}

async function post(url, body, headers = {}) {
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  })
  if (!r.ok) throw new Error(`${new URL(url).host} responded ${r.status}`)
}
