import assert from 'node:assert/strict'
import {predict} from './pulse.mjs'
const cases = [
  [
    "6000, 2",
    "Within threshold"
  ],
  [
    "6000, 14",
    "Review payment"
  ],
  [
    "70000, 2",
    "Review payment"
  ],
  [
    "9000, 3",
    "Within threshold"
  ],
  [
    "0, 1",
    "Check input"
  ],
  [
    "abc",
    "Check input"
  ],
  [
    "5000, 1.5",
    "Check input"
  ],
  [
    "5000, 1",
    "Within threshold"
  ]
]
for (const [input, expected] of cases) assert.equal(predict(input)[0], expected, input)
console.log(cases.length, 'checks passed')
