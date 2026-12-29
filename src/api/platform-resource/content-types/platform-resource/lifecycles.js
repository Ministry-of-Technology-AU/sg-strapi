'use strict';

const { ApplicationError } = require('@strapi/utils').errors;

const UID = 'api::platform-resource.platform-resource';

const hasText = (value) => typeof value === 'string' && value.trim() !== '';

const checkAtLeastOne = (link, content) => {
  if (!hasText(link) && !hasText(content)) {
    throw new ApplicationError(
      'Please fill in at least one of External Link or Written Content.'
    );
  }
};

// Collapse whitespace-only inputs to null so partial updates and DB values stay clean
const normalize = (data) => {
  if ('link' in data && !hasText(data.link)) data.link = null;
  if ('content' in data && !hasText(data.content)) data.content = null;
};

module.exports = {
  beforeCreate(event) {
    const { data } = event.params;
    normalize(data);
    checkAtLeastOne(data.link, data.content);
  },

  async beforeUpdate(event) {
    const { data, where } = event.params;
    normalize(data);
    // Updates can be partial (e.g. publish only sends publishedAt), so fill in missing fields from the stored row
    const existing = (await strapi.db.query(UID).findOne({ where, select: ['link', 'content'] })) || {};
    checkAtLeastOne(
      'link' in data ? data.link : existing.link,
      'content' in data ? data.content : existing.content
    );
  },
};
