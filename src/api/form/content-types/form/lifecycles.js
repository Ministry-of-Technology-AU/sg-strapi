'use strict';

const { ApplicationError } = require('@strapi/utils').errors;

const UID = 'api::form.form';

module.exports = {
  beforeCreate(event) {
    const { data } = event.params;
    if (!data) return;

    if (data.anonymous === undefined || data.anonymous === null) {
      data.anonymous = false;
    } else {
      data.anonymous = Boolean(data.anonymous);
    }
  },

  async beforeUpdate(event) {
    const { data, where } = event.params;
    if (!data || !('anonymous' in data) || data.anonymous === undefined || !where) {
      return;
    }

    const existing = await strapi.db.query(UID).findOne({
      where,
      select: ['id', 'anonymous'],
    });
    if (!existing) return;

    const prevAnonymous = Boolean(existing.anonymous);
    const nextAnonymous = Boolean(data.anonymous);
    if (nextAnonymous !== prevAnonymous) {
      throw new ApplicationError('Form anonymity cannot be changed after creation.');
    }
    data.anonymous = prevAnonymous;
  },
};
