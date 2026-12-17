export const saveTheDateData = {
  couple: {
    groomFirst: 'Razel',
    groomFull: 'Razel Tagalog',
    brideFirst: 'Jane',
    brideFull: 'Jane Amamince',
    monogram: 'R & J',
    initials: { first: 'R', second: 'J' },
    hashtag: '',
    formalLine: 'Together with our beloved families, we joyfully invite you to celebrate the beginning of our lifelong commitment.',
    bibleVerse: {
      text: 'God has poured out His love into our hearts.',
      reference: 'Romans 5:5',
    },
  },

  date: {
    displayDate: 'Wednesday, 05 May 2027',
    shortDate: '05 • 05 • 2027',
    timeDisplay: '3:00 PM',
    locationSummary: 'Cebu City',
    /** Ceremony start & end in Asia/Manila (UTC+8) */
    ceremonyStartIso: '2027-05-05T15:00:00+08:00',
    ceremonyEndIso: '2027-05-05T22:00:00+08:00',
    rsvpDeadline: 'April 5, 2027',
  },

  media: {
    /** Place your MP3 at /public/music/libu-libong-buwan-tahanan-std.mp3 */
    backgroundMusicPath: './music/libu-libong-buwan-tahanan-std.mp3',
    heroImage:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=85',
    coverBackgroundImage:
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=80',
  },

  rsvp: {
    defaultWebhookUrl:
      'https://script.google.com/macros/s/AKfycbyi6sMbb85CqxRGCbLZkjnPun72UA0R61kCHcF-ua__8cl0FNWvQGXggwJ-ZCeLRf4NRA/exec',
    maxDefaultSeats: 1,
  },

  generator: {
    /** Simple local PIN to access /generator */
    pin: '2027',
    defaultMessageTemplate: (guestName: string, _seats: number, url: string) =>
      `Dearest ${guestName},\n\nSave the date! We are getting married on ${saveTheDateData.date.displayDate} in ${saveTheDateData.date.locationSummary}, and we would be overjoyed to have you celebrate with us.\n\nWe have reserved 1 seat in your honor. Tap the link below to open your Save the Date card and kindly confirm your attendance on or before ${saveTheDateData.date.rsvpDeadline} (formal wedding invitation with full details to follow):\n\n${url}\n\nWith love,\n${saveTheDateData.couple.groomFirst} & ${saveTheDateData.couple.brideFirst}`,
  },
};
