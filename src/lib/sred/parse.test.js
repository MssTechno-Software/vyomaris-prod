import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseAmount } from './parse.js'

test('English amounts', () => {
  assert.deepEqual(parseAmount('1,250,000'), { value: 1_250_000 })
  assert.deepEqual(parseAmount('$ 5000.50'), { value: 5000.5 })
  assert.deepEqual(parseAmount('  '), { value: 0, empty: true })
  assert.deepEqual(parseAmount(''), { value: 0, empty: true })
})

test('French amounts', () => {
  assert.deepEqual(parseAmount('1 250 000', 'fr'), { value: 1_250_000 })
  assert.deepEqual(parseAmount('1 250 000 $', 'fr'), { value: 1_250_000 })
  assert.deepEqual(parseAmount('2 500,75', 'fr'), { value: 2500.75 })
})

test('rejects negatives and text', () => {
  assert.deepEqual(parseAmount('-100'), { error: 'negative' })
  assert.deepEqual(parseAmount('$-100'), { error: 'negative' })
  assert.deepEqual(parseAmount('abc'), { error: 'number' })
  assert.deepEqual(parseAmount('12a'), { error: 'number' })
  assert.deepEqual(parseAmount('1.2.3'), { error: 'number' })
  assert.deepEqual(parseAmount('5e6'), { error: 'number' })
})
