'use strict';

/**
 * Demo content for Birds of Østfold.
 *
 * Species and locations are real for the county, so the map and the species
 * filter look plausible. Dates are relative to whenever the seed runs, so the
 * "recent sightings" list is never full of stale entries.
 */

module.exports = {
  users: [
    {
      key: 'admin',
      username: 'admin',
      email: 'admin@admin.com',
      password: 'Pass1234',
      userRole: 'admin',
    },
    {
      key: 'public',
      username: 'birdwatcher',
      email: 'public@public.com',
      password: 'Pass1234',
      userRole: 'member',
    },
  ],

  sightings: [
    {
      owner: 'admin',
      species: 'White-tailed eagle',
      description:
        'Adult bird working along the shoreline, mobbed by hooded crows the whole way. Settled on the ice edge for about ten minutes before drifting south.',
      lat: 59.01,
      lng: 10.96,
      nearestLocation: 'Akerøya, Hvaler',
      daysAgo: 3,
    },
    {
      owner: 'public',
      species: 'Bohemian waxwing',
      description:
        'Flock of roughly forty stripping the rowan outside the library. Gone within the hour, berries and all.',
      lat: 59.2185,
      lng: 10.9298,
      nearestLocation: 'Fredrikstad town centre',
      daysAgo: 5,
    },
    {
      owner: 'public',
      species: 'Common goldeneye',
      description:
        'Eight birds, mostly females, diving in the open water below the falls. Wings whistling on every take-off.',
      lat: 59.28,
      lng: 11.14,
      nearestLocation: 'Sarpsfossen, Sarpsborg',
      daysAgo: 6,
    },
    {
      owner: 'admin',
      species: 'Whooper swan',
      description:
        'Family party of five, two of them still grey juveniles, feeding on stubble at the edge of the field.',
      lat: 59.425,
      lng: 11.345,
      nearestLocation: 'Rakkestad',
      daysAgo: 8,
    },
    {
      owner: 'public',
      species: 'Eurasian bullfinch',
      description:
        'Pair on the feeder, male unmistakable in the grey light. Quiet piping call gave them away before I saw them.',
      lat: 59.2,
      lng: 11.17,
      nearestLocation: 'Skjebergkilen, Sarpsborg',
      daysAgo: 9,
    },
    {
      owner: 'public',
      species: 'Common eider',
      description:
        'Raft of around sixty off the point, riding a fair swell. A few drakes already in full breeding plumage.',
      lat: 59.045,
      lng: 11.02,
      nearestLocation: 'Kirkøy, Hvaler',
      daysAgo: 12,
    },
    {
      owner: 'admin',
      species: 'White-throated dipper',
      description:
        'One bird on its usual stone, bobbing between dives. Held station in the current for a good while.',
      lat: 59.16,
      lng: 11.45,
      nearestLocation: 'Femsjøen, Halden',
      daysAgo: 14,
    },
    {
      owner: 'public',
      species: 'Great grey shrike',
      description:
        'Perched on the top wire scanning the rough ground. Dropped once but came back up empty.',
      lat: 59.17,
      lng: 11.31,
      nearestLocation: 'Rokke, Halden',
      daysAgo: 16,
    },
    {
      owner: 'public',
      species: 'Northern goshawk',
      description:
        'Went through the woodpigeons like a thrown stone. Female, by the size of her.',
      lat: 59.4,
      lng: 10.85,
      nearestLocation: 'Vansjø, Våler',
      daysAgo: 19,
    },
    {
      owner: 'admin',
      species: 'Barnacle goose',
      description:
        'Several hundred on the mudflats at low tide, with a scattering of greylags among them.',
      lat: 59.335,
      lng: 10.78,
      nearestLocation: 'Kurefjorden, Råde',
      daysAgo: 23,
    },
    {
      owner: 'public',
      species: 'Eurasian oystercatcher',
      description:
        'Three birds picking along the tideline, noisy as ever. Late for the time of year.',
      lat: 59.185,
      lng: 10.98,
      nearestLocation: 'Øra Nature Reserve, Fredrikstad',
      daysAgo: 28,
    },
    {
      owner: 'public',
      species: 'Black woodpecker',
      description:
        'Heard first, that long carrying call, then found working a dead spruce near the track.',
      lat: 59.32,
      lng: 11.22,
      nearestLocation: 'Isesjøen, Sarpsborg',
      daysAgo: 34,
      public: false,
    },
    {
      owner: 'public',
      species: 'Tawny owl',
      description:
        'Calling from the churchyard trees just after dark. Answered by a second bird further off.',
      lat: 59.46,
      lng: 10.63,
      nearestLocation: 'Jeløya, Moss',
      daysAgo: 38,
      varified: false,
    },
    {
      owner: 'public',
      species: 'Smew',
      description:
        'One drake among the goldeneye, right at the far edge of the open water. Distant but that white head is hard to mistake.',
      lat: 59.29,
      lng: 11.11,
      nearestLocation: 'Tunevannet, Sarpsborg',
      daysAgo: 41,
      varified: false,
    },
  ],

  events: [
    {
      eventTitle: 'New Year waterfowl count',
      location: 'Øra Nature Reserve, Fredrikstad',
      participants: 'All welcome, telescopes useful',
      daysAhead: 16,
    },
    {
      eventTitle: 'Winter gull walk',
      location: 'Fredrikstad harbour',
      participants: 'Beginners welcome',
      daysAhead: 31,
    },
    {
      eventTitle: 'Owl listening evening',
      location: 'Rokke, Halden',
      participants: 'Adults and accompanied children',
      daysAhead: 48,
    },
    {
      eventTitle: 'Early spring goose watch',
      location: 'Kurefjorden, Råde',
      participants: 'All welcome, warm clothing advised',
      daysAhead: 74,
    },
    {
      eventTitle: 'Hvaler seabird boat trip',
      location: 'Skjærhalden, Hvaler',
      participants: 'Members only, places limited',
      daysAhead: 96,
    },
  ],
};
