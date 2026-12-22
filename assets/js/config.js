/*
 * Отвес · settings read by the page and copied to the top of the Google script (apps-script/Code.gs).
 * A made-up demo company: names, hours and days are invented. Days are ISO weekdays: 1 = Monday … 7 = Sunday.
 */
var SHOP_CONFIG = {
  shopName: 'Отвес',
  personLabel: 'Бригада',
  tz: 'Europe/Sofia',
  address: 'Кършияка, Пловдив',
  siteUrl: '',               // public address with the trailing slash; used for cancel links in invitations
  ownerEmail: '',            // never fill this in here: the file is public. Set it only in the private Code.gs

  slotStep: 60,              // a visit starts on the hour
  leadMinutes: 1080,         // earliest visit: the next working day
  horizonDays: 21,           // latest visit: three weeks ahead
  maxFuturePerPhone: 1,      // one upcoming visit per phone number

  hours: { 1: ['09:00', '18:00'], 2: ['09:00', '18:00'], 3: ['09:00', '18:00'], 4: ['09:00', '18:00'], 5: ['09:00', '18:00'], 6: ['09:00', '13:00'], 7: null },

  // The first service is the one behind "first free slot". Price 0 shows as "безплатно".
  services: [
    { id: 'visit', name: 'Оглед и замерване', minutes: 60, price: 0, color: '5' },
    { id: 'small', name: 'Оглед за малък ремонт', minutes: 30, price: 0, color: '2' },
  ],

  // Photo: assets/img/person-<id>.webp, 800×898. calendarId stays '' here; setup() makes the calendars.
  barbers: [
    { id: 'plamen', name: 'Пламен', role: 'цялостни ремонти', days: [1, 2, 3, 4, 5], calendarId: '' },
    { id: 'ivo', name: 'Иво', role: 'душ вместо вана и плочки', days: [1, 2, 3, 4, 6], calendarId: '' },
  ],
};

if (typeof module !== 'undefined' && module.exports) module.exports = SHOP_CONFIG;
