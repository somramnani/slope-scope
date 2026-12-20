import type { Resort } from "@/lib/types";

const checkedAt = "2026-08-27T00:00:00.000Z";

function officialCamera(
  id: string,
  label: string,
  sourceUrl: string,
  sourceName: string,
): Resort["cameras"][number] {
  return {
    id,
    label,
    sourceUrl,
    sourceName,
    displayMode: "official-link",
    sourceCheckedAt: checkedAt,
    status: "link-only",
  };
}

/**
 * These seeds intentionally use official-page links until each direct camera endpoint is
 * separately reviewed for permission and framing compatibility. This avoids proxying,
 * scraping, or re-hosting resort content.
 */
export const seedResorts: Resort[] = [
  {
    id: "belleayre",
    slug: "belleayre",
    name: "Belleayre Mountain",
    state: "NY",
    region: "Catskills",
    latitude: 42.1396,
    longitude: -74.5029,
    weatherLocation: "Highmount, NY",
    weatherUrl:
      "https://weather.com/us/new-york/pine-hill/postcode/12441/today",
    officialUrl: "https://www.belleayre.com/",
    tagline: "A classic Catskills day with a high-mountain feel.",
    cameras: [
      officialCamera(
        "belleayre-discovery",
        "Discovery Lodge",
        "https://www.belleayre.com/mountain/web-cams/",
        "Belleayre Mountain",
      ),
    ],
    operations: {
      sourceName: "Belleayre Mountain",
      sourceUrl: "https://www.belleayre.com/mountain/conditions/",
      status: "Check official report",
    },
  },
  {
    id: "hunter",
    slug: "hunter-mountain",
    name: "Hunter Mountain",
    state: "NY",
    region: "Catskills",
    latitude: 42.2146,
    longitude: -74.2151,
    weatherLocation: "Hunter, NY",
    weatherUrl: "https://weather.com/us/new-york/hunter/postcode/12442/today",
    officialUrl: "https://www.huntermtn.com/",
    tagline:
      "Big vertical, classic East Coast laps, and a deep camera network.",
    cameras: [
      officialCamera(
        "hunter-base",
        "Live mountain cams",
        "https://www.huntermtn.com/the-mountain/mountain-conditions/mountain-cams.aspx",
        "Hunter Mountain",
      ),
    ],
    operations: {
      sourceName: "Hunter Mountain",
      sourceUrl:
        "https://www.huntermtn.com/the-mountain/mountain-conditions.aspx",
      status: "Check official report",
    },
  },
  {
    id: "windham",
    slug: "windham-mountain",
    name: "Windham Mountain",
    state: "NY",
    region: "Catskills",
    latitude: 42.2924,
    longitude: -74.2564,
    weatherLocation: "Windham, NY",
    weatherUrl: "https://weather.com/us/new-york/windham/postcode/12496/today",
    officialUrl: "https://windhammountainclub.com/",
    tagline: "A polished Catskills escape with terrain for a full weekend.",
    cameras: [
      officialCamera(
        "windham-official",
        "Official mountain view",
        "https://windhammountainclub.com/",
        "Windham Mountain Club",
      ),
    ],
    operations: {
      sourceName: "Windham Mountain Club",
      sourceUrl: "https://windhammountainclub.com/",
      status: "Check official report",
    },
  },
  {
    id: "plattekill",
    slug: "plattekill",
    name: "Plattekill Mountain",
    state: "NY",
    region: "Catskills",
    latitude: 42.2813,
    longitude: -74.653,
    weatherLocation: "Roxbury, NY",
    weatherUrl: "https://weather.com/us/new-york/roxbury/postcode/12474/today",
    officialUrl: "https://plattekill.com/",
    tagline: "Independent, family-run skiing with steep Catskills character.",
    cameras: [
      officialCamera(
        "plattekill-mountain",
        "Mountain cams",
        "https://plattekill.com/on-the-trail/#webCams",
        "Plattekill Mountain",
      ),
    ],
    operations: {
      sourceName: "Plattekill Mountain",
      sourceUrl: "https://plattekill.com/",
      status: "Check official report",
    },
  },
  {
    id: "catamount",
    slug: "catamount",
    name: "Catamount Mountain Resort",
    state: "NY",
    region: "Berkshires",
    latitude: 42.1726,
    longitude: -73.4838,
    weatherLocation: "Hillsdale, NY",
    weatherUrl:
      "https://weather.com/us/new-york/hillsdale/postcode/12529/today",
    officialUrl: "https://www.catamountski.com/",
    tagline:
      "A compact NY–MA border mountain with a surprisingly varied pitch.",
    cameras: [
      officialCamera(
        "catamount-mountain",
        "Official mountain view",
        "https://catamountski.com/winter/the-mountain/mountain-conditions",
        "Catamount Mountain Resort",
      ),
    ],
    operations: {
      sourceName: "Catamount Mountain Resort",
      sourceUrl: "https://www.catamountski.com/snow-report/",
      status: "Check official report",
    },
  },
  {
    id: "gore",
    slug: "gore-mountain",
    name: "Gore Mountain",
    state: "NY",
    region: "Adirondacks",
    latitude: 43.6757,
    longitude: -74.006,
    weatherLocation: "North Creek, NY",
    weatherUrl:
      "https://weather.com/us/new-york/north-creek/postcode/12853/today",
    officialUrl: "https://goremountain.com/",
    tagline: "New York’s largest ski mountain, made for long Adirondack days.",
    cameras: [
      officialCamera(
        "gore-mountain",
        "Official mountain view",
        "https://goremountain.com/the-mountain/webcam/",
        "Gore Mountain",
      ),
    ],
    operations: {
      sourceName: "Gore Mountain",
      sourceUrl: "https://goremountain.com/mountain-report/",
      status: "Check official report",
    },
  },
  {
    id: "mountain-creek",
    slug: "mountain-creek",
    name: "Mountain Creek",
    state: "NJ",
    region: "New Jersey",
    latitude: 41.1909,
    longitude: -74.5082,
    weatherLocation: "Vernon, NJ",
    weatherUrl: "https://weather.com/us/new-jersey/vernon/postcode/07462/today",
    officialUrl: "https://mountaincreek.com/",
    tagline:
      "The quick-hit North Jersey escape for park laps and night skiing.",
    cameras: [
      officialCamera(
        "mountain-creek-live",
        "Live Cam",
        "https://mountaincreek.com/skiing-riding/mountain-report/live-cam/",
        "Mountain Creek",
      ),
    ],
    operations: {
      sourceName: "Mountain Creek",
      sourceUrl: "https://mountaincreek.com/",
      status: "Check official report",
    },
  },
  {
    id: "thunder-ridge",
    slug: "thunder-ridge",
    name: "Thunder Ridge",
    state: "NY",
    region: "Hudson Valley",
    latitude: 41.5468,
    longitude: -73.5854,
    weatherLocation: "Patterson, NY",
    weatherUrl:
      "https://weather.com/us/new-york/patterson/postcode/12563/today",
    officialUrl: "https://thunderridgeski.com/",
    tagline: "A low-commitment Hudson Valley day for local skiers and riders.",
    cameras: [
      officialCamera(
        "thunder-ridge-mountain",
        "Official mountain view",
        "https://thunderridgeski.com/the-mountain/snow-report/",
        "Thunder Ridge",
      ),
    ],
    operations: {
      sourceName: "Thunder Ridge",
      sourceUrl: "https://thunderridgeski.com/conditions/",
      status: "Check official report",
    },
  },
  {
    id: "west-mountain",
    slug: "west-mountain",
    name: "West Mountain",
    state: "NY",
    region: "Adirondacks",
    latitude: 43.3075,
    longitude: -73.6474,
    weatherLocation: "Queensbury, NY",
    weatherUrl:
      "https://weather.com/us/new-york/queensbury/postcode/12804/today",
    officialUrl: "https://westmountain.com/",
    tagline:
      "A friendly, accessible option close to Glens Falls and Lake George.",
    cameras: [
      officialCamera(
        "west-mountain-mountain",
        "Official mountain view",
        "https://westmountain.com/trail-conditions/",
        "West Mountain",
      ),
    ],
    operations: {
      sourceName: "West Mountain",
      sourceUrl: "https://westmountain.com/mountain-conditions/",
      status: "Check official report",
    },
  },
  {
    id: "whiteface",
    slug: "whiteface",
    name: "Whiteface Mountain",
    state: "NY",
    region: "Adirondacks",
    latitude: 44.3658,
    longitude: -73.9026,
    weatherLocation: "Wilmington, NY",
    weatherUrl:
      "https://weather.com/us/new-york/wilmington/postcode/12997/today",
    officialUrl: "https://whiteface.com/",
    tagline:
      "Olympic history, massive views, and the greatest vertical in the East.",
    cameras: [
      officialCamera(
        "whiteface-mountain",
        "Official mountain view",
        "https://whiteface.com/mountain/webcams/",
        "Whiteface Mountain",
      ),
    ],
    operations: {
      sourceName: "Whiteface Mountain",
      sourceUrl: "https://whiteface.com/mountain/conditions/",
      status: "Check official report",
    },
  },
];
