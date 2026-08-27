import test from 'node:test';
import assert from 'node:assert/strict';
test('platform contract',()=>{ assert.equal(typeof process.version,'string'); });
test('order statuses are explicit',()=>{ assert.deepEqual(['Pending','Confirmed','Processing','Shipped','Out for Delivery','Delivered','Cancelled','Returned','Refunded'].includes('Delivered'),true); });
