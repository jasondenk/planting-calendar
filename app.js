const calendarGrid = document.querySelector("#calendar-grid");
const monthLabel = document.querySelector("#month-label");
const selectedDateLabel = document.querySelector("#selected-date");
const selectedSummary = document.querySelector("#selected-summary");
const guideContent = document.querySelector("#guide-content");
const weatherContent = document.querySelector("#weather-content");
const seasonalContent = document.querySelector("#seasonal-content");
const locationLabel = document.querySelector("#location-label");
const locateButton = document.querySelector("#locate-button");
const prevMonthButton = document.querySelector("#prev-month");
const nextMonthButton = document.querySelector("#next-month");

const moonSigns = [
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces",
];

const biodynamicMap = {
  Aries: { element: "Fire", focus: "Fruit", tagClass: "tag-fruit", advice: "Favor fruiting crops, seed saving, and vigorous growth tasks." },
  Taurus: { element: "Earth", focus: "Root", tagClass: "tag-root", advice: "Good for root crops, transplanting sturdy starts, and soil work." },
  Gemini: { element: "Air", focus: "Flower", tagClass: "tag-flower", advice: "Useful for flowering herbs, pollinator plants, and light pruning." },
  Cancer: { element: "Water", focus: "Leaf", tagClass: "tag-leaf", advice: "Best for leafy greens, irrigation work, and moisture-sensitive crops." },
  Leo: { element: "Fire", focus: "Fruit", tagClass: "tag-fruit", advice: "Supports fruiting plants, harvesting for flavor, and seed crops." },
  Virgo: { element: "Earth", focus: "Root", tagClass: "tag-root", advice: "Well-suited to root vegetables, bed prep, and compost incorporation." },
  Libra: { element: "Air", focus: "Flower", tagClass: "tag-flower", advice: "A strong day for blossoms, companion flowers, and balanced pruning." },
  Scorpio: { element: "Water", focus: "Leaf", tagClass: "tag-leaf", advice: "Lean into leafy growth, watering, mulching, and transplant recovery." },
  Sagittarius: { element: "Fire", focus: "Fruit", tagClass: "tag-fruit", advice: "Good for vine crops, grains, and jobs that support fruit set." },
  Capricorn: { element: "Earth", focus: "Root", tagClass: "tag-root", advice: "Emphasize roots, structure, trellising, and long-term soil resilience." },
  Aquarius: { element: "Air", focus: "Flower", tagClass: "tag-flower", advice: "Useful for flowering crops, seed heads, and ventilation-related tasks." },
  Pisces: { element: "Water", focus: "Leaf", tagClass: "tag-leaf", advice: "Prioritize leafy plantings, foliar health, and moisture retention." },
};

const phaseNames = [
  { limit: 1.84566, name: "New Moon", glyph: "●" },
  { limit: 5.53699, name: "Waxing Crescent", glyph: "◔" },
  { limit: 9.22831, name: "First Quarter", glyph: "◑" },
  { limit: 12.91963, name: "Waxing Gibbous", glyph: "◕" },
  { limit: 16.61096, name: "Full Moon", glyph: "○" },
  { limit: 20.30228, name: "Waning Gibbous", glyph: "◕" },
  { limit: 23.99361, name: "Last Quarter", glyph: "◐" },
  { limit: 27.68493, name: "Waning Crescent", glyph: "◔" },
  { limit: Infinity, name: "New Moon", glyph: "●" },
];

const weatherDescriptions = {
  0: "Sunny",
  1: "Mostly sunny",
  2: "Partly cloudy",
  3: "Cloudy",
  45: "Fog",
  48: "Freezing fog",
  51: "Light drizzle",
  53: "Drizzle",
  55: "Heavy drizzle",
  56: "Freezing drizzle",
  57: "Heavy freezing drizzle",
  61: "Light rain",
  63: "Rain",
  65: "Heavy rain",
  66: "Freezing rain",
  67: "Heavy freezing rain",
  71: "Light snow",
  73: "Snow",
  75: "Heavy snow",
  77: "Snow grains",
  80: "Rain showers",
  81: "Heavy showers",
  82: "Violent showers",
  85: "Snow showers",
  86: "Heavy snow showers",
  95: "Thunderstorm",
  96: "Storm with hail",
  99: "Severe storm with hail",
};

const state = {
  visibleMonth: startOfMonth(new Date()),
  selectedDate: new Date(),
  weatherByDate: new Map(),
  astroTimingByDate: new Map(),
  place: null,
  coords: null,
};

const regionGroups = {
  northernCooler: new Set(["MT", "ND", "SD", "MN", "WI", "MI", "NY", "VT", "NH", "ME", "MA", "CT", "RI", "PA", "NJ"]),
  warmestWest: new Set(["NV", "UT", "AZ", "NM", "CO", "WY", "ID"]),
  drierWest: new Set(["WA", "OR", "CA", "NV", "ID", "MT", "WY", "UT", "AZ", "NM", "CO"]),
  drierPlains: new Set(["ND", "SD", "NE", "KS", "OK", "TX"]),
  wetterEast: new Set(["NY", "PA", "NJ", "DE", "MD", "DC", "VA", "WV", "NC", "SC", "GA", "FL", "OH", "MI"]),
};

const stateToCode = {
  Alabama: "AL",
  Alaska: "AK",
  Arizona: "AZ",
  Arkansas: "AR",
  California: "CA",
  Colorado: "CO",
  Connecticut: "CT",
  Delaware: "DE",
  Florida: "FL",
  Georgia: "GA",
  Hawaii: "HI",
  Idaho: "ID",
  Illinois: "IL",
  Indiana: "IN",
  Iowa: "IA",
  Kansas: "KS",
  Kentucky: "KY",
  Louisiana: "LA",
  Maine: "ME",
  Maryland: "MD",
  Massachusetts: "MA",
  Michigan: "MI",
  Minnesota: "MN",
  Mississippi: "MS",
  Missouri: "MO",
  Montana: "MT",
  Nebraska: "NE",
  Nevada: "NV",
  "New Hampshire": "NH",
  "New Jersey": "NJ",
  "New Mexico": "NM",
  "New York": "NY",
  "North Carolina": "NC",
  "North Dakota": "ND",
  Ohio: "OH",
  Oklahoma: "OK",
  Oregon: "OR",
  Pennsylvania: "PA",
  "Rhode Island": "RI",
  "South Carolina": "SC",
  "South Dakota": "SD",
  Tennessee: "TN",
  Texas: "TX",
  Utah: "UT",
  Vermont: "VT",
  Virginia: "VA",
  Washington: "WA",
  "West Virginia": "WV",
  Wisconsin: "WI",
  Wyoming: "WY",
};

const focusIconMarkup = {
  Fruit: `
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M16 8c1.2-2.8 3.8-4.4 6.8-4.2-1 1.9-2.8 3.2-5 3.5 3.8.8 6.7 4.1 6.7 8.2 0 4.7-3.8 8.5-8.5 8.5S7.5 20.2 7.5 15.5C7.5 11.2 10.8 7.7 15 7.4c-2-.6-3.5-2.1-4.2-4 2.2-.1 4.1 1 5.2 2.6Z" />
      <path d="M16 8c-.2 2-1.4 3.6-3.2 4.5" />
    </svg>
  `,
  Root: `
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M16.4 9.3c3.8 4.2 4.1 10.7.5 15.2l-1.9 2.3-2.1-2.4c-3.6-4.2-3.6-10.6.1-14.8l1.4-1.6 2 .8Z" />
      <path d="M15.6 8.6c-1.5-2.4-3.8-3.8-6.4-4 1 2.4 2.9 4.1 5.3 4.8" />
      <path d="M17.1 8.8c1.2-2 3.2-3.3 5.5-3.5-.8 2.1-2.5 3.8-4.6 4.6" />
      <path d="M15 26.8v2.8M12.8 24.6l-1.9 2.7M17.2 24.7l1.8 2.5" />
    </svg>
  `,
  Flower: `
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M16 10.2c1.4-2.8 4.9-3.8 7.6-2.1 0 3.2-2.1 5.9-5 6.7 2.9.7 5 3.4 5 6.5-2.8 1.8-6.3.8-7.6-2-1.3 2.8-4.8 3.8-7.6 2 0-3.1 2.1-5.8 5-6.5-2.9-.8-5-3.5-5-6.7 2.8-1.7 6.3-.7 7.6 2.1Z" />
      <circle cx="16" cy="16" r="2.4" />
      <path d="M16 18.4v8" />
    </svg>
  `,
  Leaf: `
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M24.7 8.1c-8.4.2-14.4 4.5-16.2 12.8 3.2 2.2 7 2.9 10.8 1.6 4.7-1.6 7.4-6.8 5.4-14.4Z" />
      <path d="M10.6 20.6c3.5-2.8 6.9-5.5 10.8-7.4" />
    </svg>
  `,
};

function startOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function normalizeDate(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function formatKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatMonth(date) {
  return new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(date);
}

function formatLongDate(date) {
  return new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(date);
}

function toJulianDate(date) {
  return (date.getTime() / 86400000) + 2440587.5;
}

function normalizeAngle(angle) {
  return ((angle % 360) + 360) % 360;
}

function toRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

function toDegrees(radians) {
  return (radians * 180) / Math.PI;
}

function wrap180(angle) {
  const normalized = normalizeAngle(angle);
  return normalized >= 180 ? normalized - 360 : normalized;
}

function addMinutes(date, minutes) {
  return new Date(date.getTime() + (minutes * 60000));
}

function formatTime(date) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

function formatDayTime(date) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

function calculateSolarLongitude(julianDate) {
  const T = (julianDate - 2451545.0) / 36525;
  const L0 = normalizeAngle(280.46646 + (36000.76983 * T) + (0.0003032 * T * T));
  const M = normalizeAngle(357.52911 + (35999.05029 * T) - (0.0001537 * T * T));
  const Mrad = toRadians(M);
  const equationOfCenter =
    ((1.914602 - (0.004817 * T) - (0.000014 * T * T)) * Math.sin(Mrad)) +
    ((0.019993 - (0.000101 * T)) * Math.sin(2 * Mrad)) +
    (0.000289 * Math.sin(3 * Mrad));

  return normalizeAngle(L0 + equationOfCenter);
}

function calculateLunarLongitude(julianDate) {
  const T = (julianDate - 2451545.0) / 36525;
  const L1 = normalizeAngle(
    218.3164477 +
    (481267.88123421 * T) -
    (0.0015786 * T * T) +
    ((T * T * T) / 538841) -
    ((T * T * T * T) / 65194000),
  );
  const D = normalizeAngle(
    297.8501921 +
    (445267.1114034 * T) -
    (0.0018819 * T * T) +
    ((T * T * T) / 545868) -
    ((T * T * T * T) / 113065000),
  );
  const M = normalizeAngle(
    357.5291092 +
    (35999.0502909 * T) -
    (0.0001536 * T * T) +
    ((T * T * T) / 24490000),
  );
  const MPrime = normalizeAngle(
    134.9633964 +
    (477198.8675055 * T) +
    (0.0087414 * T * T) +
    ((T * T * T) / 69699) -
    ((T * T * T * T) / 14712000),
  );
  const F = normalizeAngle(
    93.2720950 +
    (483202.0175233 * T) -
    (0.0036539 * T * T) -
    ((T * T * T) / 3526000) +
    ((T * T * T * T) / 863310000),
  );

  const Drad = toRadians(D);
  const Mrad = toRadians(M);
  const MPrimeRad = toRadians(MPrime);
  const Frad = toRadians(F);

  const longitudeCorrection =
    6.289 * Math.sin(MPrimeRad) +
    1.274 * Math.sin((2 * Drad) - MPrimeRad) +
    0.658 * Math.sin(2 * Drad) +
    0.214 * Math.sin(2 * MPrimeRad) +
    0.11 * Math.sin(Drad) -
    0.186 * Math.sin(Mrad) -
    0.059 * Math.sin((2 * Drad) - (2 * MPrimeRad)) -
    0.057 * Math.sin((2 * Drad) - Mrad - MPrimeRad) +
    0.053 * Math.sin((2 * Drad) + MPrimeRad) +
    0.046 * Math.sin((2 * Drad) - Mrad) +
    0.041 * Math.sin(Mrad - MPrimeRad) -
    0.035 * Math.sin(Drad) -
    0.031 * Math.sin(Mrad + MPrimeRad) -
    0.015 * Math.sin((2 * Frad) - (2 * Drad)) +
    0.011 * Math.sin(MPrimeRad - (4 * Drad));

  return normalizeAngle(L1 + longitudeCorrection);
}

function getMoonPhase(date) {
  const julianDate = toJulianDate(date);
  const synodicMonth = 29.53058867;
  const solarLongitude = calculateSolarLongitude(julianDate);
  const lunarLongitude = calculateLunarLongitude(julianDate);
  const elongation = normalizeAngle(lunarLongitude - solarLongitude);
  const age = (elongation / 360) * synodicMonth;
  const match = phaseNames.find((phase) => age < phase.limit);
  const illumination = 0.5 * (1 - Math.cos(toRadians(elongation)));

  return {
    age,
    name: match.name,
    glyph: match.glyph,
    illumination: Math.round(illumination * 100),
    isWaxing: elongation <= 180,
    elongation,
  };
}

function getQuarterName(moon) {
  if (moon.age < 1.84566 || moon.age >= 27.68493) {
    return "new";
  }
  if (moon.age < 9.22831) {
    return "first-quarter";
  }
  if (moon.age < 16.61096) {
    return "full";
  }
  if (moon.age < 23.99361) {
    return "last-quarter";
  }
  return "waning-crescent";
}

function getMoonLongitude(date) {
  return calculateLunarLongitude(toJulianDate(date));
}

function calculateOrbitalLongitude(julianDate, elements) {
  const d = julianDate - 2451543.5;
  const N = toRadians(normalizeAngle(elements.N[0] + (elements.N[1] * d)));
  const i = toRadians(elements.i[0] + (elements.i[1] * d));
  const w = toRadians(normalizeAngle(elements.w[0] + (elements.w[1] * d)));
  const a = elements.a[0] + (elements.a[1] * d);
  const e = elements.e[0] + (elements.e[1] * d);
  const M = toRadians(normalizeAngle(elements.M[0] + (elements.M[1] * d)));
  const E = M + (e * Math.sin(M) * (1 + (e * Math.cos(M))));
  const xv = a * (Math.cos(E) - e);
  const yv = a * (Math.sqrt(1 - (e * e)) * Math.sin(E));
  const v = Math.atan2(yv, xv);
  const r = Math.sqrt((xv * xv) + (yv * yv));
  const xh = r * ((Math.cos(N) * Math.cos(v + w)) - (Math.sin(N) * Math.sin(v + w) * Math.cos(i)));
  const yh = r * ((Math.sin(N) * Math.cos(v + w)) + (Math.cos(N) * Math.sin(v + w) * Math.cos(i)));
  const zh = r * (Math.sin(v + w) * Math.sin(i));

  return { xh, yh, zh };
}

function getPlanetLongitude(planetName, date) {
  const julianDate = toJulianDate(date);
  const planetElements = {
    Mercury: { N: [48.3313, 0.0000324587], i: [7.0047, 0.00000005], w: [29.1241, 0.0000101444], a: [0.387098, 0], e: [0.205635, 0.000000000559], M: [168.6562, 4.0923344368] },
    Venus: { N: [76.6799, 0.000024659], i: [3.3946, 0.0000000275], w: [54.8910, 0.0000138374], a: [0.72333, 0], e: [0.006773, -0.000000001302], M: [48.0052, 1.6021302244] },
    Mars: { N: [49.5574, 0.0000211081], i: [1.8497, -0.0000000178], w: [286.5016, 0.0000292961], a: [1.523688, 0], e: [0.093405, 0.000000002516], M: [18.6021, 0.5240207766] },
    Jupiter: { N: [100.4542, 0.0000276854], i: [1.3030, -0.0000001557], w: [273.8777, 0.0000164505], a: [5.20256, 0], e: [0.048498, 0.000000004469], M: [19.8950, 0.0830853001] },
    Saturn: { N: [113.6634, 0.000023898], i: [2.4886, -0.0000001081], w: [339.3939, 0.0000297661], a: [9.55475, 0], e: [0.055546, -0.000000009499], M: [316.9670, 0.0334442282] },
  };
  const earthElements = { N: [0, 0], i: [0, 0], w: [282.9404, 0.0000470935], a: [1, 0], e: [0.016709, -0.000000001151], M: [356.0470, 0.9856002585] };

  if (planetName === "Sun") {
    return calculateSolarLongitude(julianDate);
  }

  const earth = calculateOrbitalLongitude(julianDate, earthElements);
  const planet = calculateOrbitalLongitude(julianDate, planetElements[planetName]);
  const xg = planet.xh - earth.xh;
  const yg = planet.yh - earth.yh;
  return normalizeAngle(toDegrees(Math.atan2(yg, xg)));
}

function getMoonSign(date) {
  const index = Math.floor(getMoonLongitude(date) / 30) % 12;
  return moonSigns[index];
}

function getBiodynamicInfo(date) {
  const moonSign = getMoonSign(date);
  return { moonSign, ...biodynamicMap[moonSign] };
}

function findMoonIngress(date, direction = 1) {
  const start = new Date(date);
  const initialSign = getMoonSign(start);
  let cursor = new Date(start);

  for (let step = 0; step < 72; step += 1) {
    const next = addMinutes(cursor, 60 * direction);
    if (getMoonSign(next) !== initialSign) {
      let low = direction > 0 ? cursor : next;
      let high = direction > 0 ? next : cursor;

      for (let iteration = 0; iteration < 18; iteration += 1) {
        const midpoint = new Date((low.getTime() + high.getTime()) / 2);
        if (getMoonSign(midpoint) === initialSign) {
          if (direction > 0) {
            low = midpoint;
          } else {
            high = midpoint;
          }
        } else if (direction > 0) {
          high = midpoint;
        } else {
          low = midpoint;
        }
      }

      const ingressTime = direction > 0 ? high : low;
      return {
        time: ingressTime,
        fromSign: direction > 0 ? initialSign : getMoonSign(ingressTime),
        toSign: direction > 0 ? getMoonSign(ingressTime) : initialSign,
      };
    }
    cursor = next;
  }

  return null;
}

function findAspectEvent(start, end, planetName, aspectAngle) {
  let cursor = new Date(start);
  let previousDelta = wrap180(getMoonLongitude(cursor) - getPlanetLongitude(planetName, cursor) - aspectAngle);

  for (let step = 0; step < 96; step += 1) {
    const next = addMinutes(cursor, 30);
    if (next > end) {
      break;
    }
    const nextDelta = wrap180(getMoonLongitude(next) - getPlanetLongitude(planetName, next) - aspectAngle);
    const crossesZero = Math.sign(previousDelta) !== Math.sign(nextDelta) || Math.abs(previousDelta) < 0.6 || Math.abs(nextDelta) < 0.6;

    if (crossesZero && Math.abs(previousDelta - nextDelta) < 120) {
      let low = cursor;
      let high = next;
      let lowDelta = previousDelta;

      for (let iteration = 0; iteration < 16; iteration += 1) {
        const midpoint = new Date((low.getTime() + high.getTime()) / 2);
        const midDelta = wrap180(getMoonLongitude(midpoint) - getPlanetLongitude(planetName, midpoint) - aspectAngle);

        if (Math.sign(lowDelta) === Math.sign(midDelta) && Math.abs(midDelta) >= 0.02) {
          low = midpoint;
          lowDelta = midDelta;
        } else {
          high = midpoint;
        }
      }

      return {
        time: high,
        planetName,
        aspectAngle,
      };
    }

    cursor = next;
    previousDelta = nextDelta;
  }

  return null;
}

function findVoidOfCourseWindow(day) {
  const nextIngress = findMoonIngress(day, 1);
  if (!nextIngress) {
    return null;
  }

  const aspectAngles = [
    { angle: 0, label: "conjunct" },
    { angle: 60, label: "sextile" },
    { angle: 90, label: "square" },
    { angle: 120, label: "trine" },
    { angle: 180, label: "opposition" },
  ];
  const planets = ["Sun", "Mercury", "Venus", "Mars", "Jupiter", "Saturn"];
  const searchStart = addMinutes(nextIngress.time, -36 * 60);
  let lastEvent = null;

  for (const planet of planets) {
    for (const aspect of aspectAngles) {
      const event = findAspectEvent(searchStart, nextIngress.time, planet, aspect.angle);
      if (event && (!lastEvent || event.time > lastEvent.time)) {
        lastEvent = { ...event, aspectLabel: aspect.label };
      }
    }
  }

  if (!lastEvent || lastEvent.time >= nextIngress.time) {
    return null;
  }

  return {
    start: lastEvent.time,
    end: nextIngress.time,
    ingress: nextIngress,
    lastAspect: lastEvent,
  };
}

function getAstroTiming(date) {
  const key = formatKey(date);
  const cached = state.astroTimingByDate.get(key);
  if (cached) {
    return cached;
  }

  const dayStart = normalizeDate(date);
  const dayEnd = addMinutes(dayStart, (24 * 60) - 1);
  const ingress = findMoonIngress(dayStart, 1);
  const ingressToday = ingress && ingress.time >= dayStart && ingress.time <= dayEnd ? ingress : null;
  const voidWindow = findVoidOfCourseWindow(dayStart);
  const overlapsToday = voidWindow && voidWindow.start < addMinutes(dayStart, 24 * 60) && voidWindow.end > dayStart;

  const result = {
    ingress: ingressToday,
    voidOfCourse: overlapsToday ? voidWindow : null,
  };

  state.astroTimingByDate.set(key, result);
  return result;
}

function renderFocusIcon(focus, tagClass) {
  return `
    <span class="focus-pill ${tagClass}" aria-label="${focus} day" title="${focus} day">
      <span class="focus-icon">${focusIconMarkup[focus] ?? ""}</span>
      <span class="sr-only">${focus} day</span>
    </span>
  `;
}

function renderSeedBadge(seedRecommendation) {
  const isPlantingDay = seedRecommendation.tagClass === "tag-seeds" || seedRecommendation.tagClass === "tag-seeds-soft";

  if (!isPlantingDay) {
    return `<span class="tag ${seedRecommendation.tagClass}">${seedRecommendation.label}</span>`;
  }

  return `
    <div class="seed-good-day" aria-label="${seedRecommendation.label}" title="${seedRecommendation.label}">
      <span class="seed-illustration" aria-hidden="true">
        ${renderSeedIllustration()}
      </span>
      <span class="seed-context">${seedRecommendation.calendarLabel}</span>
      <span class="sr-only">${seedRecommendation.label}</span>
    </div>
  `;
}

function renderSeedIllustration() {
  return `
    <svg viewBox="0 0 48 48" focusable="false">
      <path d="M8 33.5c5.2-1.7 10.7-2.5 16.2-2.4 5.6-.1 11 .7 16.3 2.4" />
      <path d="M28.5 11.2c3.8 1 6.7 3.5 7.7 6.5-1.6.7-3.3.8-4.9.3l-4.8-1.5c-1.4-.4-2.1-1.9-1.6-3.3.5-1.6 2-2.4 3.6-2Z" />
      <path d="M24.6 17.2c2.4.2 4.1 1.2 5 3l1.6 3.2c.7 1.4.1 3.1-1.3 3.8-1 .5-2.2.4-3.1-.2l-3.1-2.2c-1.8-1.3-2.3-3.8-1-5.6.5-0.8 1.1-1.4 1.9-2Z" />
      <path d="M18.8 24.1c4-1 7.4-.5 10.4 1.7" />
      <circle cx="20" cy="27.8" r="1.1" />
      <circle cx="23.8" cy="30.2" r="1.1" />
      <circle cx="27.6" cy="32.4" r="1.1" />
      <path d="M19.2 35.4l1.4-2.1M23.1 36.2l1.2-2.3M27.3 36.6l1.1-2.2" />
    </svg>
  `;
}

function renderGuideLegend() {
  return `
    <div class="summary-item">
      <strong>Symbol key</strong>
      <div class="guide-legend">
        <div class="legend-item">
          ${renderFocusIcon("Fruit", "tag-fruit")}
          <span>Fruit day</span>
        </div>
        <div class="legend-item">
          ${renderFocusIcon("Root", "tag-root")}
          <span>Root day</span>
        </div>
        <div class="legend-item">
          ${renderFocusIcon("Flower", "tag-flower")}
          <span>Flower day</span>
        </div>
        <div class="legend-item">
          ${renderFocusIcon("Leaf", "tag-leaf")}
          <span>Leaf day</span>
        </div>
        <div class="legend-item">
          <span class="legend-seed">${renderSeedIllustration()}</span>
          <span>Good sowing day</span>
        </div>
        <div class="legend-item">
          <span class="timing-note">VOC</span>
          <span>Void of course</span>
        </div>
      </div>
    </div>
  `;
}

function getSeasonalOutlook(place) {
  const stateCode = place?.admin1_code
    ?? stateToCode[place?.admin1]
    ?? "";

  if (stateCode) {
    const tempSummary = regionGroups.northernCooler.has(stateCode)
      ? "NOAA shows a weaker spring temperature signal here than across the hotter West and South, with equal-chance areas extending through parts of the northern Plains, Great Lakes, and Northeast."
      : regionGroups.warmestWest.has(stateCode)
        ? "NOAA favors above-normal spring temperatures here, with some of the strongest warm signals in the country across the Great Basin, Rockies, and Southwest."
        : "NOAA favors above-normal spring temperatures for this area in the current seasonal outlook.";

    const precipitationSummary = regionGroups.wetterEast.has(stateCode)
      ? "NOAA favors above-normal spring precipitation for this region, especially across parts of the eastern Great Lakes, mid-Atlantic, and Southeast."
      : (regionGroups.drierWest.has(stateCode) || regionGroups.drierPlains.has(stateCode))
        ? "NOAA favors below-normal spring precipitation for this region, consistent with the drier outlook across the West, Rockies, and central High Plains."
        : "NOAA shows either equal chances or only a weak precipitation signal for this region in the current outlook.";

    return {
      season: "April-May-June 2026",
      tempSummary,
      precipitationSummary,
      basis: "This is an inferred state-level summary based on NOAA CPC regional outlook wording, not a parcel-level forecast.",
      outlookUrl: "https://www.cpc.ncep.noaa.gov/products/predictions/long_range/",
      discussionUrl: "https://www.cpc.ncep.noaa.gov/products/predictions/long_range/fxus05.html",
    };
  }

  if (state.coords) {
    const { latitude, longitude } = state.coords;
    const west = longitude <= -112;
    const central = longitude > -112 && longitude <= -95;
    const east = longitude > -95;
    const north = latitude >= 42;

    const tempSummary = north
      ? "NOAA shows a weaker spring temperature signal here than across the hotter parts of the West and South, though warmth is still favored in much of the country."
      : west
        ? "NOAA favors above-normal spring temperatures here, with the strongest warmth centered from the Great Basin and Rockies into the Southwest."
        : "NOAA favors above-normal spring temperatures for this region in the current seasonal outlook.";

    const precipitationSummary = west
      ? "NOAA favors below-normal spring precipitation for much of the western U.S., including broad areas of the West, Rockies, and nearby High Plains."
      : east
        ? "NOAA favors above-normal spring precipitation for parts of the eastern U.S., especially from the eastern Great Lakes through the mid-Atlantic and Southeast."
        : "NOAA shows a mixed or weaker spring precipitation signal in this part of the country, with drier odds strongest farther west and wetter odds stronger farther east.";

    return {
      season: "April-May-June 2026",
      tempSummary,
      precipitationSummary,
      basis: "This is an inferred regional summary based on your coordinates and NOAA CPC wording, used when reverse geocoding does not provide a clean state match.",
      outlookUrl: "https://www.cpc.ncep.noaa.gov/products/predictions/long_range/",
      discussionUrl: "https://www.cpc.ncep.noaa.gov/products/predictions/long_range/fxus05.html",
    };
  }

  return null;
}

function renderSeasonalOutlook() {
  const outlook = getSeasonalOutlook(state.place);

  if (!outlook) {
    seasonalContent.innerHTML = `
      <p>Enable location to load a NOAA seasonal outlook summary for your U.S. region.</p>
    `;
    return;
  }

  seasonalContent.innerHTML = `
    <div class="summary-item">
      <strong>${outlook.season}</strong>
      <p>${outlook.tempSummary}</p>
      <p>${outlook.precipitationSummary}</p>
    </div>
    <div class="summary-item">
      <strong>Source note</strong>
      <p>${outlook.basis}</p>
      <p><a href="${outlook.outlookUrl}" target="_blank" rel="noreferrer">NOAA outlook maps</a> · <a href="${outlook.discussionUrl}" target="_blank" rel="noreferrer">NOAA discussion</a></p>
    </div>
  `;
}

function getWeatherIconType(code) {
  if (code === 0 || code === 1) {
    return "sunny";
  }
  if (code === 2 || code === 3 || code === 45 || code === 48) {
    return "cloudy";
  }
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(code)) {
    return "rainy";
  }
  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return "snowy";
  }
  return "cloudy";
}

function renderWeatherIcon(code) {
  const type = getWeatherIconType(code);
  const markup = {
    sunny: `
      <svg viewBox="0 0 32 32" focusable="false" aria-hidden="true">
        <circle cx="16" cy="16" r="5.2" />
        <path d="M16 4.5v3.3M16 24.2v3.3M4.5 16h3.3M24.2 16h3.3M7.7 7.7l2.4 2.4M21.9 21.9l2.4 2.4M24.3 7.7l-2.4 2.4M10.1 21.9l-2.4 2.4" />
      </svg>
    `,
    cloudy: `
      <svg viewBox="0 0 32 32" focusable="false" aria-hidden="true">
        <path d="M9.5 24h12.8a4.7 4.7 0 0 0 .4-9.4 6.7 6.7 0 0 0-12.9-1.3A4.9 4.9 0 0 0 9.5 24Z" />
      </svg>
    `,
    rainy: `
      <svg viewBox="0 0 32 32" focusable="false" aria-hidden="true">
        <path d="M9.5 20.5h12.8a4.7 4.7 0 0 0 .4-9.4 6.7 6.7 0 0 0-12.9-1.3 4.9 4.9 0 0 0-.3 10.7Z" />
        <path d="M12 23.8l-1.1 3.1M17 23.8l-1.1 3.1M22 23.8l-1.1 3.1" />
      </svg>
    `,
    snowy: `
      <svg viewBox="0 0 32 32" focusable="false" aria-hidden="true">
        <path d="M9.5 20.5h12.8a4.7 4.7 0 0 0 .4-9.4 6.7 6.7 0 0 0-12.9-1.3 4.9 4.9 0 0 0-.3 10.7Z" />
        <path d="M12.3 24.2v3.1M10.8 25.8h3.1M16 24.2v3.1M14.5 25.8h3.1M19.7 24.2v3.1M18.2 25.8h3.1" />
      </svg>
    `,
  };

  return `
    <span class="weather-icon weather-${type}" aria-hidden="true">
      ${markup[type]}
    </span>
  `;
}

function getSeedSowingRecommendation(date) {
  const moon = getMoonPhase(date);
  const biodynamic = getBiodynamicInfo(date);
  const quarter = getQuarterName(moon);
  const nearFullPlantingWindow = Math.abs(moon.age - 14.765294335) <= 2.2;
  const newToFirstQuarter = moon.age <= 9.22831;
  const waningMoon = !moon.isWaxing;
  const barrenSign = biodynamic.moonSign === "Sagittarius" || biodynamic.moonSign === "Capricorn";
  const restingQuarter = quarter === "last-quarter" || (moon.name === "Last Quarter");

  if (restingQuarter || barrenSign) {
    return {
      label: "Maintenance day",
      calendarLabel: "maintain",
      detail: "Barren timing. Better for pruning, weeding, harvesting, bed prep, and general maintenance than seed sowing.",
      tagClass: "tag-pause",
    };
  }

  if (nearFullPlantingWindow && moon.isWaxing) {
    return {
      label: "Peak sowing day",
      calendarLabel: "peak fruit",
      detail: "About two days before the full moon is strongest for fruiting crops with seeds inside the fruit, such as tomatoes, peppers, beans, squash, and for transplanting.",
      tagClass: "tag-seeds",
    };
  }

  if (newToFirstQuarter) {
    return {
      label: "Leafy sowing day",
      calendarLabel: "leafy",
      detail: "From new moon to first quarter, conditions favor crops with seeds on the outside or balanced leaf/root growth, such as lettuce, cabbage, spinach, and celery.",
      tagClass: "tag-seeds",
    };
  }

  if (moon.isWaxing) {
    return {
      label: "Above-ground sowing day",
      calendarLabel: "above",
      detail: "Waxing moon supports above-ground crops including leafy greens, grains, and fruit-bearing plants.",
      tagClass: "tag-seeds",
    };
  }

  if (waningMoon && biodynamic.focus === "Root") {
    return {
      label: "Root crop day",
      calendarLabel: "roots",
      detail: "Waning moon favors root crops such as carrots, beets, potatoes, and is also good for pruning, harvesting, and weeding.",
      tagClass: "tag-seeds-soft",
    };
  }

  return {
    label: "Cultivation day",
    calendarLabel: "cultivate",
    detail: "Waning moon is better for root work, pruning, harvesting, and maintenance than for sowing above-ground crops.",
    tagClass: "tag-pause",
  };
}

function getCalendarStart(date) {
  const first = startOfMonth(date);
  const start = new Date(first);
  start.setDate(first.getDate() - first.getDay());
  return start;
}

function getWeatherForDate(date) {
  return state.weatherByDate.get(formatKey(date));
}

function isWithinNextDays(date, days) {
  const today = normalizeDate(new Date());
  const target = normalizeDate(date);
  const diffDays = Math.round((target.getTime() - today.getTime()) / 86400000);
  return diffDays >= 0 && diffDays < days;
}

function sameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function renderCalendar() {
  monthLabel.textContent = formatMonth(state.visibleMonth);
  calendarGrid.innerHTML = "";

  const today = normalizeDate(new Date());
  const start = getCalendarStart(state.visibleMonth);

  for (let index = 0; index < 42; index += 1) {
    const date = new Date(start);
    date.setDate(start.getDate() + index);

    const moon = getMoonPhase(date);
    const biodynamic = getBiodynamicInfo(date);
    const seedRecommendation = getSeedSowingRecommendation(date);
    const weather = getWeatherForDate(date);
    const astroTiming = getAstroTiming(date);
    const showWeeklyWeather = weather && isWithinNextDays(date, 7);
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "calendar-day";

    if (date.getMonth() !== state.visibleMonth.getMonth()) {
      cell.classList.add("is-other-month");
    }
    if (sameDay(date, state.selectedDate)) {
      cell.classList.add("is-selected");
    }
    if (sameDay(date, today)) {
      cell.classList.add("is-today");
    }

    cell.innerHTML = `
      <div class="day-top">
        <span class="day-number">${date.getDate()}</span>
        <span class="moon-glyph" aria-hidden="true">${moon.glyph}</span>
      </div>
      <div class="calendar-meta">
        <span>${moon.name}</span>
        <span>${biodynamic.moonSign}</span>
        ${astroTiming.voidOfCourse ? `<span class="timing-note">VOC ${formatTime(astroTiming.voidOfCourse.start)}-${formatTime(astroTiming.voidOfCourse.end)}</span>` : ""}
        ${astroTiming.ingress ? `<span class="timing-note">Moon enters ${astroTiming.ingress.toSign} ${formatTime(astroTiming.ingress.time)}</span>` : ""}
        ${renderFocusIcon(biodynamic.focus, biodynamic.tagClass)}
        ${renderSeedBadge(seedRecommendation)}
        ${showWeeklyWeather ? `
          <div class="weather-mini">
            <span class="tag tag-weather">${renderWeatherIcon(weather.code)}${Math.round(weather.tempMax)}°F / ${Math.round(weather.tempMin)}°F</span>
            <span>${weatherDescriptions[weather.code] ?? "Forecast unavailable"}</span>
            <span>Rain ${Math.round(weather.precipitationProbability)}%</span>
          </div>
        ` : ""}
      </div>
    `;

    cell.addEventListener("click", () => {
      state.selectedDate = normalizeDate(date);
      renderCalendar();
      renderSelectedDay();
    });

    calendarGrid.appendChild(cell);
  }
}

function renderSelectedDay() {
  const date = normalizeDate(state.selectedDate);
  const moon = getMoonPhase(date);
  const biodynamic = getBiodynamicInfo(date);
  const seedRecommendation = getSeedSowingRecommendation(date);
  const weather = getWeatherForDate(date);
  const astroTiming = getAstroTiming(date);

  selectedDateLabel.textContent = formatLongDate(date);
  selectedSummary.innerHTML = `
    <div class="summary-grid">
      <div class="summary-item">
        <strong>Moon phase</strong>
        <p>${moon.name} · ${moon.illumination}% illuminated · ${moon.isWaxing ? "waxing" : "waning"}</p>
      </div>
      <div class="summary-item">
        <strong>Moon sign</strong>
        <p>${biodynamic.moonSign} · ${biodynamic.element} element</p>
      </div>
      <div class="summary-item">
        <strong>Planting focus</strong>
        <p>${biodynamic.focus} day</p>
      </div>
      <div class="summary-item">
        <strong>Seed sowing</strong>
        <p>${seedRecommendation.label}</p>
      </div>
      <div class="summary-item">
        <strong>Moon timing</strong>
        <p>${astroTiming.ingress ? `Enters ${astroTiming.ingress.toSign} at ${formatTime(astroTiming.ingress.time)}` : "No moon sign change on this date."}</p>
        <p>${astroTiming.voidOfCourse ? `Void of course ${formatDayTime(astroTiming.voidOfCourse.start)} to ${formatDayTime(astroTiming.voidOfCourse.end)}` : "No void-of-course window overlaps this date."}</p>
      </div>
    </div>
  `;

  guideContent.innerHTML = `
    <div class="summary-item">
      <strong>${biodynamic.focus} work</strong>
      <p>${biodynamic.advice}</p>
    </div>
    <div class="summary-item">
      <strong>Seed recommendation</strong>
      <p>${seedRecommendation.detail}</p>
    </div>
    <div class="summary-item">
      <strong>Sowing guide</strong>
      <p>New moon through first quarter favors leafy crops and outside-seed crops such as lettuce, cabbage, spinach, and celery.</p>
      <p>The two days before the full moon are the strongest sowing and transplanting window for fruiting crops such as tomatoes, peppers, beans, and squash. After the full moon, prioritize roots, pruning, harvesting, weeding, and general maintenance.</p>
    </div>
    <div class="summary-item">
      <strong>How to read it</strong>
      <p>Waxing moon favors above-ground crops, the days just before full moon are strongest for fruiting crops and transplanting, and waning moon favors roots, pruning, harvesting, and maintenance.</p>
    </div>
    <div class="summary-item">
      <strong>Timing note</strong>
      <p>Moon sign ingress is calculated from the moon crossing a 30 degree zodiac boundary. Void of course is approximated as the interval after the moon's last major aspect to the classical planets before the next sign ingress.</p>
    </div>
    ${renderGuideLegend()}
  `;

  if (weather) {
    weatherContent.innerHTML = `
      <div class="summary-item">
        <strong>Forecast</strong>
        <p class="weather-temp">${renderWeatherIcon(weather.code)}${Math.round(weather.tempMax)}°F / ${Math.round(weather.tempMin)}°F</p>
        <p>${weatherDescriptions[weather.code] ?? "Weather unavailable"} · Precipitation ${Math.round(weather.precipitationProbability)}%</p>
      </div>
    `;
  } else {
    weatherContent.innerHTML = `
      <p>No forecast is loaded for this date yet. This calendar shows daily weather for the next 7 days after location is enabled.</p>
    `;
  }
}

async function loadWeather(latitude, longitude) {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", latitude.toFixed(4));
  url.searchParams.set("longitude", longitude.toFixed(4));
  url.searchParams.set("daily", [
    "weather_code",
    "temperature_2m_max",
    "temperature_2m_min",
    "precipitation_probability_max",
  ].join(","));
  url.searchParams.set("timezone", Intl.DateTimeFormat().resolvedOptions().timeZone);
  url.searchParams.set("forecast_days", "7");
  url.searchParams.set("temperature_unit", "fahrenheit");

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Weather request failed with ${response.status}`);
  }

  const payload = await response.json();
  state.weatherByDate = new Map(
    payload.daily.time.map((day, index) => [
      day,
      {
        code: payload.daily.weather_code[index],
        tempMax: payload.daily.temperature_2m_max[index],
        tempMin: payload.daily.temperature_2m_min[index],
        precipitationProbability: payload.daily.precipitation_probability_max[index],
      },
    ]),
  );
}

async function reverseGeocode(latitude, longitude) {
  const url = new URL("https://geocoding-api.open-meteo.com/v1/reverse");
  url.searchParams.set("latitude", latitude.toFixed(4));
  url.searchParams.set("longitude", longitude.toFixed(4));
  url.searchParams.set("language", "en");
  url.searchParams.set("format", "json");

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Reverse geocoding failed");
  }

  const payload = await response.json();
  return payload.results?.[0];
}

function locateUser() {
  if (!navigator.geolocation) {
    locationLabel.textContent = "Weather: geolocation not supported";
    return;
  }

  locateButton.disabled = true;
  locationLabel.textContent = "Weather: locating...";

  navigator.geolocation.getCurrentPosition(async (position) => {
    try {
      const { latitude, longitude } = position.coords;
      state.coords = { latitude, longitude };
      await loadWeather(latitude, longitude);
      const place = await reverseGeocode(latitude, longitude).catch(() => null);
      state.place = place;

      locationLabel.textContent = place
        ? `Weather: ${place.name}, ${place.admin1 ?? place.country_code ?? ""}`.replace(/, $/, "")
        : `Weather: ${latitude.toFixed(2)}, ${longitude.toFixed(2)}`;

      renderCalendar();
      renderSelectedDay();
      renderSeasonalOutlook();
    } catch (error) {
      console.error(error);
      locationLabel.textContent = "Weather: failed to load forecast";
      weatherContent.innerHTML = "<p>Forecast lookup failed. Try again in a moment.</p>";
      seasonalContent.innerHTML = "<p>Seasonal outlook unavailable until location loads successfully.</p>";
    } finally {
      locateButton.disabled = false;
    }
  }, () => {
    locateButton.disabled = false;
    locationLabel.textContent = "Weather: location denied";
  });
}

prevMonthButton.addEventListener("click", () => {
  state.visibleMonth = new Date(state.visibleMonth.getFullYear(), state.visibleMonth.getMonth() - 1, 1);
  renderCalendar();
});

nextMonthButton.addEventListener("click", () => {
  state.visibleMonth = new Date(state.visibleMonth.getFullYear(), state.visibleMonth.getMonth() + 1, 1);
  renderCalendar();
});

locateButton.addEventListener("click", locateUser);

renderCalendar();
renderSelectedDay();
renderSeasonalOutlook();
