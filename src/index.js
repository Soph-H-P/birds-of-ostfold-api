'use strict';

const seedData = require('./seed-data');

/**
 * Permissions the site needs in order to work.
 *
 * The React app calls some endpoints without a token (anyone can log a
 * sighting and upload a photo with it), and others with a logged-in user's
 * token. Setting them here means a fresh deploy works straight away instead
 * of needing someone to click through the admin panel.
 */
const PUBLIC_PERMISSIONS = [
  'api::sighting.sighting.find',
  'api::sighting.sighting.findOne',
  'api::sighting.sighting.create',
  'api::event.event.find',
  'api::event.event.findOne',
  'plugin::upload.content-api.upload',
];

const AUTHENTICATED_PERMISSIONS = [
  ...PUBLIC_PERMISSIONS,
  'api::sighting.sighting.update',
  'api::sighting.sighting.delete',
  'api::event.event.find',
  'api::event.event.findOne',
  'api::event.event.create',
  'api::event.event.update',
  'api::event.event.delete',
  'api::profile.profile.find',
  'api::profile.profile.findOne',
  'api::profile.profile.create',
  'api::profile.profile.update',
  'api::profile.profile.delete',
  'plugin::users-permissions.user.find',
  'plugin::users-permissions.user.findOne',
  'plugin::users-permissions.user.update',
  'plugin::users-permissions.user.destroy',
  'plugin::users-permissions.user.me',
  'plugin::upload.content-api.find',
  'plugin::upload.content-api.findOne',
  'plugin::upload.content-api.destroy',
];

async function setPermissions(strapi, roleType, actions) {
  const role = await strapi
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: roleType } });

  if (!role) {
    strapi.log.warn(`[setup] role "${roleType}" not found, skipping permissions`);
    return;
  }

  for (const action of actions) {
    const existing = await strapi
      .query('plugin::users-permissions.permission')
      .findOne({ where: { action, role: role.id } });

    if (existing) {
      if (!existing.enabled) {
        await strapi
          .query('plugin::users-permissions.permission')
          .update({ where: { id: existing.id }, data: { enabled: true } });
      }
    } else {
      await strapi
        .query('plugin::users-permissions.permission')
        .create({ data: { action, role: role.id, enabled: true } });
    }
  }

  strapi.log.info(`[setup] permissions applied for "${roleType}"`);
}

async function createUserWithProfile(strapi, { username, email, password, userRole }) {
  const authenticatedRole = await strapi
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'authenticated' } });

  const user = await strapi.plugin('users-permissions').service('user').add({
    username,
    email,
    password,
    provider: 'local',
    confirmed: true,
    blocked: false,
    userRole,
    role: authenticatedRole.id,
  });

  const profile = await strapi.entityService.create('api::profile.profile', {
    data: {
      username,
      userRole,
      userId: String(user.id),
      user: user.id,
    },
  });

  return { user, profile };
}

async function seed(strapi) {
  const existing = await strapi.entityService.count('api::sighting.sighting');
  if (existing > 0) {
    strapi.log.info('[setup] sightings already present, skipping seed');
    return;
  }

  strapi.log.info('[setup] seeding demo content');

  const accounts = {};
  for (const account of seedData.users) {
    const existingUser = await strapi
      .query('plugin::users-permissions.user')
      .findOne({ where: { email: account.email } });

    if (existingUser) {
      const existingProfile = await strapi
        .query('api::profile.profile')
        .findOne({ where: { userId: String(existingUser.id) } });
      accounts[account.key] = { user: existingUser, profile: existingProfile };
    } else {
      accounts[account.key] = await createUserWithProfile(strapi, account);
    }
  }

  for (const sighting of seedData.sightings) {
    const owner = accounts[sighting.owner];
    const daysAgo = sighting.daysAgo;
    const date = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);

    await strapi.entityService.create('api::sighting.sighting', {
      data: {
        species: sighting.species,
        description: sighting.description,
        lat: sighting.lat,
        lng: sighting.lng,
        nearestLocation: sighting.nearestLocation,
        date,
        public: sighting.public !== false,
        varified: sighting.varified !== false,
        username: owner.user.username,
        userId: String(owner.user.id),
        profileId: String(owner.profile.id),
        profile: owner.profile.id,
      },
    });
  }

  for (const event of seedData.events) {
    const date = new Date(Date.now() + event.daysAhead * 24 * 60 * 60 * 1000);
    await strapi.entityService.create('api::event.event', {
      data: {
        eventTitle: event.eventTitle,
        location: event.location,
        participants: event.participants,
        date,
      },
    });
  }

  strapi.log.info(
    `[setup] seeded ${seedData.sightings.length} sightings and ${seedData.events.length} events`
  );
}

module.exports = {
  register() {},

  async bootstrap({ strapi }) {
    try {
      await setPermissions(strapi, 'public', PUBLIC_PERMISSIONS);
      await setPermissions(strapi, 'authenticated', AUTHENTICATED_PERMISSIONS);
    } catch (error) {
      strapi.log.error('[setup] failed to apply permissions');
      strapi.log.error(error);
    }

    if (process.env.SEED_DEMO_CONTENT !== 'false') {
      try {
        await seed(strapi);
      } catch (error) {
        strapi.log.error('[setup] failed to seed demo content');
        strapi.log.error(error);
      }
    }
  },
};
