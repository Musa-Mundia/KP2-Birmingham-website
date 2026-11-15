/* ==========================================================================
   EVENT CONFIG — the ONLY file you should need to touch to re-brand this page
   for another KP2 location (Romford, Birmingham, …).

   Anything in index.html marked  data-cfg="key"  is filled from here, so a
   venue / time change is a one-line edit instead of a find-and-replace.
   ========================================================================== */
var CONFIG = {
  church:     'KP2 Birmingham',
  parent:     'Kharis Church',

  venue:      'Erdington Methodist Church',
  area:       'Erdington, Birmingham',
  postcode:   'B23 6TX',
  town:       'Erdington',                     // used in "Crossover is in …"
  mapsUrl:    'https://maps.google.com/?q=Erdington+Methodist+Church,+Birmingham+B23+6TX',

  oldYear:    '2026',
  newYear:    '2027',
  dateShort:  'Thu 31 Dec',
  dateLong:   'Thu 31 Dec 2026',
  service:    '9:00 PM',

  // Countdown target: 31 Dec 2026, 21:00 UK time (when the service starts).
  // (UK is on GMT in December, so UTC == UK time. Month is 0-based: 11 = Dec.)
  startUTC:   Date.UTC(2026, 11, 31, 21, 0, 0),
  // After the service starts, the countdown carries on to midnight.
  midnightUTC: Date.UTC(2027, 0, 1, 0, 0, 0),

  // Used by the "Add to calendar" buttons.
  doorsUTC:   Date.UTC(2026, 11, 31, 21, 0, 0),   // calendar event start = service time
  endUTC:     Date.UTC(2027, 0, 1, 0, 30, 0),   // ⚠ PLACEHOLDER: confirm the finish time

  // Share buttons. In Apps Script, paste the public /exec link here, because the page
  // runs inside a Google iframe and can't work out its own public address.
  // Leave it '' on a normal website and the page's own address is used.
  shareUrl:   '',
  shareText:  'Cross over into 2027 with me at KP2 Birmingham! New Year\'s Eve, Thu 31 Dec, 9 PM. Free entry. Sign up here:',
  shareTextBooked: 'I\'ve booked my spot for Crossover 2027 at KP2 Birmingham on New Year\'s Eve. Come with me! It\'s free:',
  hashtag:    'Crossover2027',

  maxGuests:  5,

  // Photos — served from the bunny.net CDN (never the local mirror).
  // Source album: media/Event Services/NYE Service (last year's crossover).
  photos: (function () {
    var base = 'https://kp2-website-pz.b-cdn.net/media/Event%20Services/NYE%20Service/';
    var f = function (name) { return base + encodeURIComponent(name); };   // spaces → %20
    return {
      'hero':        f('WhatsApp Image 2026-01-01 at 19.49.51 (1).jpeg'),
      'hall':        f('WhatsApp Image 2026-01-01 at 21.55.23 (1).jpeg'),
      'choir':       f('WhatsApp Image 2026-01-01 at 19.49.59 (1).jpeg'),
      'worship-mic': f('WhatsApp Image 2026-01-01 at 19.50.34.jpeg'),
      'hands-up':    f('WhatsApp Image 2026-01-01 at 19.50.00.jpeg'),
      'joy':         f('WhatsApp Image 2026-01-01 at 19.50.12 (1).jpeg'),
      'guitar':      f('WhatsApp Image 2026-01-01 at 19.50.20.jpeg'),
      'praise':      f('WhatsApp Image 2026-01-01 at 19.50.13.jpeg'),
      'choir-group': f('WhatsApp Image 2026-01-01 at 23.11.05 (1).jpeg'),
      'band':        f('WhatsApp Image 2026-01-02 at 15.52.41.jpeg'),
      'celebrate':   f('WhatsApp Image 2026-01-01 at 23.44.55.jpeg')
    };
  })()
};
