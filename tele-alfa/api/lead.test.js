import { test } from 'node:test'
import assert from 'node:assert/strict'
import handler from './lead.js'

function call(body, ip) {
  const res = { code: 0 }
  res.status = (c) => ((res.code = c), res)
  res.json = (j) => ((res.payload = j), res)
  return handler({ method: 'POST', body, headers: { 'x-forwarded-for': ip } }, res).then(() => res)
}

const valid = { name: 'Иван', phone: '+7 (707) 343-71-71', service: 'Электромонтаж', consent: true }

test('honeypot gets fake success', async () => assert.equal((await call({ ...valid, website: 'x' }, '1')).code, 200))
test('invalid phone is rejected', async () => assert.equal((await call({ ...valid, phone: '+7 (707)' }, '2')).code, 400))
test('missing consent is rejected', async () => assert.equal((await call({ ...valid, consent: false }, '3')).code, 400))
test('no provider configured → 503', async () => assert.equal((await call(valid, '4')).code, 503))
test('rate limit', async () => {
  for (let i = 0; i < 5; i++) await call(valid, '5')
  assert.equal((await call(valid, '5')).code, 429)
})
