const { test } = require('node:test');
const assert = require('node:assert/strict');
const { summarize } = require('./planner.js');
test('empty list has zero progress', () => {
  assert.deepEqual(summarize([]), { completed: 0, total: 0, fraction: 0 });
});
test('progress counts completed tasks', () => {
  assert.deepEqual(summarize([{done:true},{done:false}]), { completed: 1, total: 2, fraction: 0.5 });
});
