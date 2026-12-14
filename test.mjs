import { test } from 'node:test'
import assert from 'node:assert/strict'
import { plan } from './plan.mjs'

test('每盘都够用，多余的整盘不计入', () => {
  for (const capacity of [6, 12, 24, 48]) {
    for (let plants = 1; plants <= 99999; plants++) {
      const { trays, spare } = plan(plants, capacity)
      assert.ok(Number.isInteger(trays) && trays * capacity >= plants)
      assert.ok((trays - 1) * capacity < plants)
      if (spare !== undefined) assert.equal(spare, trays * capacity - plants)
    }
  }
})
