/**
 * FAMILY DASHBOARD: your settings
 * =========================================================================
 * This is the only file you need to edit. Everything here is safe to share:
 * keys and passwords go in Project Settings > Script properties instead.
 * Anything you leave empty or switch off simply doesn't show on the board.
 */

// Who's on the board. "owner" = the Google account running this script,
// "commuter" = the person whose drive to work is tracked (can be the owner too),
// "family" = a shared calendar for everyone. Icons: cat, car, candle (house),
// sun, moon, bus, fuel, bin, frost, dinner. Colours are any CSS colour.
var PEOPLE = {
  owner:    { name: 'Sam',      color: '#2E7D4F', tint: '#DCEBDF', icon: 'car' },
  commuter: { name: 'Alex',     color: '#B03A6F', tint: '#F3DDE7', icon: 'cat' },
  family:   { name: 'Everyone', color: '#7A5C12', tint: '#EFE4C6', icon: 'candle' }
};

var CONFIG = {
  TIMEZONE: 'Australia/Melbourne',

  // Turn whole sections off with false. Missing keys also hide a section.
  MODULES: {
    commute: true,   // drive time, leave-by, route-change alerts (needs HOME + WORK)
    bins: true,      // bin day reminders (needs BIN_DAY)
    f1: false,       // Formula 1 countdown
    nba: true,       // next game, live score and last result for one NBA team (needs NBA_TEAM)
    bus: true,       // next bus (UK only, needs TransportAPI keys)
    fuel: true,      // cheapest fuel nearby (UK only, needs Fuel Finder keys + relay)
    notices: true,   // notes from Todoist or Google Tasks
    dinners: true    // weekly dinners from Todoist
  },

  // ---- Calendars. The owner's default calendar is always included.
  COMMUTER_CALENDAR: '',   // their email once they've shared their calendar with you
                           // (also gets the email backup of route alerts)
  FAMILY_CALENDAR: '',     // name or ID of a shared family calendar (optional)

  // ---- Weather. The first place is also used for the frost check.
  PLACES: [
    { name: 'MELBOURNE', lat: -37.8136, lon: 144.9631 },
    { name: 'YARRAWONGA', lat: -36.0193, lon: 146.0020 },
    { name: 'BYRON BAY', lat: -28.6474, lon: 153.6020 }
  ],

  // ---- NBA team (ESPN short code: mia = Miami Heat, lal = Lakers, bos = Celtics, gs = Warriors ...)
  NBA_TEAM: 'mia',

  // ---- Commute (any address Google Maps understands).
  // Put your addresses in Script properties HOME_ADDRESS and WORK_ADDRESS so they stay
  // out of this file (and out of a public repo). HOME / WORK here are only a fallback.
  HOME: '',
  WORK: '',
  REGION: 'au',                     // country code that helps Google read the addresses
  USUAL_ROADS: ['Nepean Hwy', 'EastLink', 'Princes Hwy', 'Springvale Rd'],  // as Google Maps writes them; [] = just use the quickest route
  WORK_DAYS: [1, 2, 3, 4, 5],       // Mon=1 ... Sun=7
  START_TIME: '07:30',
  FINISH_TIME: '15:30',
  BUFFER_MIN: 5,                    // aim to arrive this many minutes early
  FROST_TEMP: 3,                    // °C or lower between 6 and 8am = frost
  FROST_EXTRA_MIN: 5,               // extra time to scrape the car
  MORNING_WATCH_FROM: '05:45',      // alerts stop 10 min before leave-by
  AFTERNOON_WATCH_FROM: '15:00',
  AFTERNOON_LAST_ALERT: '15:50',    // e.g. before a dashcam takes over their phone's data
  ALERT_DELAY_MIN: 10,              // usual route this much slower than normal...
  ALERT_SAVING_MIN: 7,              // ...and another route this much quicker = alert
  DAY_OFF_WORDS: ['holiday', 'day off', 'annual leave', 'off work', 'leave'],

  // ---- Bins. Example: rubbish and recycling alternate on Fridays, food waste every week.
  BIN_DAY: 5,                                 // collection weekday (Mon=1 ... Sun=7), 0 = off
  BIN_CYCLE: ['Rubbish', 'Recycling'],        // bins that take turns, in order
  BIN_CYCLE_START: '2026-11-13',              // a collection day when the FIRST one went out
  BIN_EVERY_WEEK: 'food waste',               // collected every week ('' if none)
  BIN_MOVES: {},                              // one-off changes: { '2026-12-25': '2026-12-27' }

  // ---- Next bus (UK, TransportAPI). Find your stop's ATCO code on bustimes.org.
  BUS_STOP_ATCO: '',               // e.g. '4680SWA10759'
  BUS_STOP_NAME: '',               // shown under the time, e.g. 'High Street'
  BUS_LINE: '',                    // e.g. '7'
  BUS_HIDE_DESTINATION: '',        // skip buses heading to this place ('' = show all)

  // ---- Cheapest fuel (UK Fuel Finder). Types: B7_STANDARD (diesel), E10, E5.
  FUEL_TYPE: 'B7_STANDARD',
  FUEL_LABEL: 'Diesel',
  FUEL_RADIUS_MILES: 5,
  FUEL_SHOW: 3
};
