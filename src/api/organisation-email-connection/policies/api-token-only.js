'use strict';

/**
 * Restrict access to server-side callers authenticating with a Strapi API token.
 */
module.exports = (policyContext) => {
  return policyContext.state?.auth?.strategy?.name === 'api-token';
};
