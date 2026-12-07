const ApplicationError = require('./ApplicationError');

/**
 * A generic sign-in error that does not reveal which credential failed.
 */
class InvalidCredentialsError extends ApplicationError {
  constructor (message) {
    super(message || 'Unable to sign in. Please try again.', 401);
  }
}

module.exports = InvalidCredentialsError;
