import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formatPhone, isPhoneComplete } from './phone.js'

test('formatPhone', () => {
  assert.equal(formatPhone(''), '')
  assert.equal(formatPhone('7'), '+7 (7')
  assert.equal(formatPhone('7073437171'), '+7 (707) 343-71-71')
  assert.equal(formatPhone('87073437171'), '+7 (707) 343-71-71')
  assert.equal(formatPhone('+7 (707) 343-71-719'), '+7 (707) 343-71-71')
  assert.equal(formatPhone('+7 (707) '), '+7 (707')
  assert.equal(formatPhone('+7 ('), '')
})

test('isPhoneComplete', () => {
  assert.ok(isPhoneComplete('+7 (707) 343-71-71'))
  assert.ok(!isPhoneComplete('+7 (707) 343-71'))
})
