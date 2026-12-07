const test = require('node:test');
const assert = require('node:assert/strict');
const InvalidCredentialsError = require('../src/errors/InvalidCredentialsError');

test('invalid credentials use a generic sign-in message', () => {
  const error = new InvalidCredentialsError();

  assert.equal(error.code, 401);
  assert.equal(error.message, 'Unable to sign in. Please try again.');
});
