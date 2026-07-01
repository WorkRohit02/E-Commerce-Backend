//          Ye Page Nahi Aata


const test = require('node:test');
const assert = require('node:assert/strict');
const { buildVerificationEmailContent, buildOrderConfirmationEmailContent } = require('../src/services/email.service');

test('buildVerificationEmailContent includes verification link', () => {
  const result = buildVerificationEmailContent('Alice', 'https://example.com/verify-token');

  assert.match(result.subject, /verify/i);
  assert.match(result.html, /https:\/\/example\.com\/verify-token/);
  assert.match(result.text, /verify/i);
});

test('buildOrderConfirmationEmailContent includes order information', () => {
  const order = {
    _id: 'order-123',
    totalAmount: 1999,
    orderStatus: 'placed'
  };

  const result = buildOrderConfirmationEmailContent('Alice', order);

  assert.match(result.subject, /order/i);
  assert.match(result.html, /order-123/);
  assert.match(result.text, /1999/);
});
