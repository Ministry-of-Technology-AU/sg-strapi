'use strict';

const normalizeOptionalString = (data, field) => {
  if (field in data && typeof data[field] === 'string' && data[field].trim() === '') {
    data[field] = null;
  }
};

const normalizeFields = (data) => {
  if (!data) return;
  normalizeOptionalString(data, 'respondent_hash');
  normalizeOptionalString(data, 'respondent_email');
};

module.exports = {
  beforeCreate(event) {
    normalizeFields(event.params.data);
  },

  beforeUpdate(event) {
    normalizeFields(event.params.data);
  },
};
