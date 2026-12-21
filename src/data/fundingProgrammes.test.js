import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fundingProgrammes as all, fundingFilters, filterProgrammes } from './fundingProgrammes.js'

const locale = (lng) => JSON.parse(readFileSync(new URL(`../i18n/locales/${lng}/funding.json`, import.meta.url), 'utf8'))
const ids = (filters) => filterProgrammes(all, filters).map((p) => p.id)

test('every programme uses known values, a dated check and an https source', () => {
  assert.equal(new Set(all.map((p) => p.id)).size, all.length)
  for (const p of all) {
    assert.ok(fundingFilters.type.includes(p.fundingType), p.id)
    assert.ok(fundingFilters.status.includes(p.applicationStatus), p.id)
    assert.ok(p.startupStages.length && p.startupStages.every((s) => fundingFilters.stage.includes(s)), p.id)
    assert.ok(['CA', 'ON', 'AB'].includes(p.location), p.id)
    assert.ok(['all', 'tech'].includes(p.industries), p.id)
    assert.match(p.officialUrl, /^https:\/\//, p.id)
    assert.match(p.lastVerified, /^\d{4}-\d\d-\d\d$/, p.id)
  }
})

test('every programme and filter option has complete text in both languages', () => {
  for (const lng of ['en', 'fr']) {
    const t = locale(lng)
    assert.deepEqual(Object.keys(t.items).sort(), all.map((p) => p.id).sort(), lng)
    for (const p of all) {
      const item = t.items[p.id]
      for (const k of ['name', 'provider', 'description', 'geography', 'repayment', 'deadline', 'sourceNotes']) assert.ok(item[k], `${lng} ${p.id}.${k}`)
      assert.ok(item.eligibility.length, `${lng} ${p.id}.eligibility`)
    }
    for (const [k, values] of Object.entries(fundingFilters)) for (const v of values) assert.ok(t.finder.options[k][v], `${lng} ${k}.${v}`)
  }
})

test('loans are never classed as grants', () => {
  for (const id of ['csbfp', 'futurpreneur', 'women-loan-fund', 'bdc-startup', 'bdc-small-business', 'feddev-ontario']) {
    assert.ok(!ids({ type: 'grant' }).includes(id), id)
  }
})

test('filters combine, and national programmes match every location', () => {
  assert.equal(ids().length, all.length)
  assert.deepEqual(ids({ type: 'grant', location: 'ON' }).sort(), ['canexport-smes', 'nrc-irap', 'starter-company-plus'])
  assert.ok(!ids({ location: 'other' }).includes('feddev-ontario'))
  assert.deepEqual(ids({ type: 'equity', stage: 'idea' }), [])
  assert.deepEqual(ids({ amount: 'over350k' }).sort(), ['csbfp', 'feddev-ontario'])
})

test('open programmes come first and closed ones after the rest that take applications', () => {
  const s = filterProgrammes(all).map((p) => p.applicationStatus)
  assert.equal(s[0], 'open')
  assert.ok(s.lastIndexOf('confirm') < s.indexOf('closed'))
})
