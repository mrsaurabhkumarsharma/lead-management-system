const assert = require('assert');
const { validateLead, pickOwner } = require('../Code.gs');
assert.deepStrictEqual(validateLead({ name: 'Test User', phone: '9999900000', email: 'a@b.co' }), []);
assert.deepStrictEqual(validateLead({ name: '', phone: 'x', email: 'bad' }), ['name', 'phone', 'email']);
assert.strictEqual(pickOwner(0), 'Sales Person A');
assert.strictEqual(pickOwner(4), 'Sales Person B');
console.log('ok');
