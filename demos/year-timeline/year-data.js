/* ==========================================================================
   KP2 BIRMINGHAM · the year in order
   One list. The timeline page and the homepage strip both read it, so an event
   added here shows up in both places.

   ➕ TO ADD AN EVENT: copy one block, paste it where it falls in the year, edit it.
      month  the heading it sits under
      date   what people read
      day    the date as YYYY-MM-DD (only needed for something still to come:
             it shows "Coming up" until that day has passed)
      title  the name of the event
      photo  a file in the photos folder beside this one, or a path starting with /
      alt    what is in the photo, for people who can't see it
      link   the album or page it opens (leave '' until there is one)
      go     the words on the link
      verse / ref   optional scripture (NKJV)
   ========================================================================== */
window.KP2_YEAR = {
  year: '2026',
  events: [
    { month:'January', date:'31 December 2025', title:"New Year's Eve Service", photo:'new-years-eve.jpg',
      alt:"Members smiling with their Bibles in hand at the New Year's Eve service",
      link:'/Album-gallery-Event-Services/Album-gallery-NYE.HTML', go:'See the photos' },
    { month:'January', date:'January', title:'January Fasting', photo:'january-fasting.jpg',
      alt:'A young woman praying with one hand lifted during the January fast',
      link:'/Album-gallery-Event-Services/JanFastingGallery.HTML', go:'See the photos' },
    { month:'January', date:'Saturday 17 January', title:'Baptism', photo:'baptism-january.jpg',
      alt:'A newly baptised member standing in the pool with a hand raised as people clap',
      link:'/Album-gallery-Event-Services/Baptism-gallery-2026.HTML', go:'See the photos',
      verse:'Just as Christ was raised from the dead by the glory of the Father, even so we also should walk in newness of life.', ref:'Romans 6:4' },

    { month:'February', date:'February', title:'Apostolic Visitation', photo:'apostolic-visitation.jpg',
      alt:'A preacher speaking into a microphone on stage',
      link:'/Album-gallery-Event-Services/Apostolic-Visitation.html', go:'See the photos' },
    { month:'February', date:'Sunday 15 February', title:"Valentine's BASS", photo:'valentines-bass.jpg',
      alt:"People praying together at the front with their hands raised",
      link:"/Album-gallery-Event-Services/Valentine's-BASS2026.HTML", go:'See the photos' },

    { month:'March', date:'Sunday 15 March', title:"Mother's Day", photo:'mothers-day.jpg',
      alt:'Three women smiling together, one holding a pink flower',
      link:"/Album-gallery-Event-Services/Mother's-Day2026.HTML", go:'See the photos' },

    { month:'April', date:'Sunday 5 April', title:'Easter BASS', photo:'easter-bass.jpg',
      alt:'The worship team singing on Easter Sunday',
      link:'/Album-gallery-Event-Services/Easter-BASS2026.HTML', go:'See the photos',
      verse:'He is not here; for He is risen, as He said.', ref:'Matthew 28:6' },
    { month:'April', date:'Saturday 25 April', title:'Baptism', photo:'baptism-april.jpg',
      alt:'A newly baptised member throwing both arms up in the pool',
      link:'/Album-gallery-Event-Services/Baptism25.04.2026.HTML', go:'See the photos' },

    { month:'May', date:'Sunday 10 May', title:'Sunday Service', photo:'sunday-may.jpg',
      alt:'A woman smiling and clapping during the service while others take notes',
      link:'/Album-gallery-SS/Album-gallerySS-17.HTML', go:'See the photos' },

    { month:'June', date:'June', title:'June Fasting', photo:'june-fasting.jpg',
      alt:'Members praying aloud during the June fast',
      link:'/Album-gallery-Event-Services/June_Fasting_2026/JuneFasting2026-Midweek_Services.HTML', go:'See the photos' },
    { month:'June', date:'Sunday 21 June', title:"Father's Day", photo:'fathers-day.jpg',
      alt:"Six men in suits posing together on Father's Day",
      link:"/Album-gallery-Event-Services/Father's_Day2026.HTML", go:'See the photos' },

    { month:'July', date:'Sunday 12 July', title:'Sunday Service', photo:'sunday-july.jpg',
      alt:'The congregation standing and singing during a Sunday service',
      link:'/Album-gallery-SS/Album-gallerySS-21.HTML', go:'See the photos' },

    { month:'August', date:'Sunday 16 August', title:'Sunday Service', photo:'sunday-august.jpg',
      alt:'A worship leader singing with one hand lifted',
      link:'/Album-gallery-SS/Album-gallerySS-24.HTML', go:'See the photos' },

    { month:'September', date:'Thursday 17 September', title:'Let the Bible Speak Watch Party', photo:'let-the-bible-speak.jpg',
      alt:'Members laughing and holding on to each other, Bible in hand, at the watch party',
      link:'/Album-gallery-Event-Services/LTBS-Watch-Party.HTML', go:'See the photos',
      verse:'All Scripture is given by inspiration of God.', ref:'2 Timothy 3:16' },

    { month:'October', date:'Saturday 3 October', title:'Baptism', photo:'baptism-october.jpg',
      alt:'A smiling woman in the pool between two leaders, about to be baptised',
      link:'/Album-gallery-Event-Services/Baptisim-03.10.2026.HTML', go:'See the photos' },

    { month:'November', date:'Sunday 8 November', title:"Pastor Awo's Birthday", photo:'pastor-awo-birthday.jpg',
      alt:'The congregation holding their Bibles up in the air',
      link:'/Album-gallery-SS/Album-gallerySS-29.HTML', go:'See the photos' },
    { month:'November', date:'Sunday 15 November', title:'Bring A Soul Sunday', photo:'november-bass.jpg',
      alt:'The back of a jacket that reads Seek and Save, Luke 19:10',
      link:'/Album-gallery-Event-Services/November-BASS2026.HTML', go:'See the photos',
      verse:'For the Son of Man has come to seek and to save that which was lost.', ref:'Luke 19:10' },

    { month:'December', date:'December', title:'Workers Reception', photo:'workers-reception.jpg',
      alt:'Church workers sitting around a long table at the reception',
      link:'/Album-gallery-Event-Services/Workers-Reception2026.HTML', go:'See the photos' },
    { month:'December', date:'Wednesday 16 December', title:'Christmas Jumper Service', photo:'christmas-jumper.jpg',
      alt:'Members in Christmas jumpers cheering in their seats',
      link:'/Album-gallery-Event-Services/Christmas-JumperService2026.HTML', go:'See the photos',
      verse:'For unto us a Child is born, unto us a Son is given.', ref:'Isaiah 9:6' },
    { month:'December', date:'Sunday 20 December', title:'Yet Hope Remains', photo:'christmas-production.jpg',
      alt:'The cast on stage during the Christmas production',
      link:'/Album-gallery-Event-Services/Christmas-Production2026.HTML', go:'See the photos' },
    { month:'December', date:'Sunday 27 December, 1 PM', day:'2026-12-27', title:'Special Thanksgiving Service',
      photo:'/assets/posters/thanksgiving-service-27-dec-2026.jpeg',
      alt:'Special Thanksgiving Service, Sunday 27 December, 1 PM, Erdington Methodist Church, B23 6TX',
      link:'', go:'',
      verse:'Oh, give thanks to the Lord, for He is good! For His mercy endures forever.', ref:'Psalm 107:1' }
  ]
};
/* Photos are looked up beside this file, so the whole folder can be moved anywhere. */
(function(){
  var base = document.currentScript.src.replace(/[^\/]*$/, '');
  window.KP2_YEAR.events.forEach(function(e){
    e.src = e.photo.charAt(0) === '/' ? encodeURI(e.photo) : base + 'photos/' + e.photo;
    e.soon = !!e.day && new Date() < new Date(e.day + 'T23:59:59');
  });
})();
