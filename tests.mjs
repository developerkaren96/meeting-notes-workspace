import test from 'node:test';
import assert from 'node:assert/strict';
import * as core from './.test-build/core.js';
test('formats timestamps', () => { assert.equal(core.timestamp(65.8),'01:05'); assert.equal(core.timestamp(-1),'00:00'); });
test('extracts action cues and exports notes', () => {
  const actions=core.actionItems([{start:0,speaker:'A',text:'Hello'},{start:5,speaker:'B',text:'I will review'}]);
  assert.deepEqual(actions,['I will review']); assert.match(core.markdown('Sync','Notes',actions),/- \[ \] I will review/);
});
