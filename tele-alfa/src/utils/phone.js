// Маска +7 (___) ___-__-__. Скобки и дефисы добавляются только перед следующей цифрой, чтобы Backspace не застревал.
export function phoneDigits(value) {
  const raw = String(value ?? '')
  let d = raw.replace(/\D/g, '')
  if (raw.trim().startsWith('+7') || (d.length === 11 && /^[78]/.test(d))) d = d.slice(1)
  return d.slice(0, 10)
}

export function formatPhone(value) {
  const d = phoneDigits(value)
  if (!d) return ''
  let out = `+7 (${d.slice(0, 3)}`
  if (d.length > 3) out += `) ${d.slice(3, 6)}`
  if (d.length > 6) out += `-${d.slice(6, 8)}`
  if (d.length > 8) out += `-${d.slice(8, 10)}`
  return out
}

export const isPhoneComplete = (value) => phoneDigits(value).length === 10
