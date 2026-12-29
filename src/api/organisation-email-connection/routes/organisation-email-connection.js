'use strict';

/**
 * organisation-email-connection router
 */

const { createCoreRouter } = require('@strapi/strapi').factories;

const serverOnlyConfig = {
  policies: ['api::organisation-email-connection.api-token-only'],
};

module.exports = createCoreRouter(
  'api::organisation-email-connection.organisation-email-connection',
  {
    config: {
      find: serverOnlyConfig,
      findOne: serverOnlyConfig,
      create: serverOnlyConfig,
      update: serverOnlyConfig,
      delete: serverOnlyConfig,
    },
  }
);
