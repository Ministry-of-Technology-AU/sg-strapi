'use strict';

module.exports = {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/*{ strapi }*/) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }) {
    const cmPlugin = strapi.plugin('content-manager');
    if (!cmPlugin) return;

    const ctService = cmPlugin.service('content-types');
    const compService = cmPlugin.service('components');
    const targets = [
      ...Object.values(strapi.contentTypes)
        .filter((model) => model?.config?.metadatas)
        .map((model) => ({ service: ctService, model })),
      ...Object.values(strapi.components)
        .filter((model) => model?.config?.metadatas)
        .map((model) => ({ service: compService, model })),
    ];

    for (const { service, model } of targets) {
      const configuredMetadatas = model?.config?.metadatas;
      if (!service || !configuredMetadatas) continue;

      const conf = await service.findConfiguration(model);
      if (!conf?.metadatas) continue;

      let changed = false;
      for (const [field, defaults] of Object.entries(configuredMetadatas)) {
        const current = conf.metadatas[field];
        if (!current?.edit) continue;

        if (!current.edit.description && defaults.edit?.description) {
          current.edit.description = defaults.edit.description;
          changed = true;
        }
        if (current.edit.label === field && defaults.edit?.label) {
          current.edit.label = defaults.edit.label;
          changed = true;
        }
        if (!current.edit.placeholder && defaults.edit?.placeholder) {
          current.edit.placeholder = defaults.edit.placeholder;
          changed = true;
        }
        if (current.list?.label === field && defaults.list?.label) {
          current.list.label = defaults.list.label;
          changed = true;
        }
      }

      if (changed) {
        await service.updateConfiguration(model, conf);
      }
    }
  },
};
