/* MAIN SETTINGS. Change a phone number, link, figure or button label here
   and it changes on every page. */
export const site = {
  name: 'Chef Alan Cefai',
  fullName: 'Alan Warren Cefai',
  foodBrand: 'Earthly Foods',
  tagline: 'Tasting Is Believing',
  jobTitle: 'Private Chef',

  phoneDisplay: '+356 7970 3231',
  phoneLink: '+35679703231',
  whatsappNumber: '35679703231',
  whatsappMessage: 'Hi Chef Alan, I found your website and would like to ask about a booking.',
  email: 'earthlyfoodmlt@gmail.com',

  facebookPage: 'https://www.facebook.com/earthlyfoods',
  facebookProfile: 'https://www.facebook.com/warrenalan',
  instagram: 'https://www.instagram.com/alancefai_chef/',

  // Where he works
  regions: ['West Cork, Ireland', 'Malta'],
  irelandStart: 'January 2027',
  // Used in the hidden data for Google. Change it to the Irish town after the move.
  baseTown: 'Siġġiewi',
  baseCountry: 'MT',
  availability: 'Taking bookings for West Cork & Malta',

  // Buttons used across the site
  ctaMain: 'Book Chef Alan',
  ctaShort: 'Book Chef',
  ctaSecond: 'See the Menus',
  ctaNote: 'Tell me your date, guest count and dietary needs. No obligation.',

  // The date the site text was last checked. Shown to Google in the hidden data.
  // Change it when the content changes, not on small code fixes.
  lastUpdated: '2026-12-24',
};

export const whatsappUrl = (text = site.whatsappMessage) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;

/* Number cards. Checked on Facebook in December 2026. */
export const stats = [
  { value: '25+', label: 'Years of cooking', note: 'In restaurants, villas, homes and on yachts' },
  { value: '100%', label: 'Recommend him', note: 'On the Earthly Foods Facebook page' },
  { value: '25', label: 'Facebook reviews', note: 'Read them on the Earthly Foods page' },
  { value: '5,900+', label: 'Facebook followers', note: 'On Chef Alan’s Facebook profile' },
];
export const statsNote = 'Facebook figures from December 2026.';

/* Small trust row under the hero buttons. Short labels on purpose.
   Values come from the stats above so the numbers always match. */
export const trustRow = [
  { value: stats[0].value, label: 'Years of cooking' },
  { value: stats[1].value, label: 'Recommend him' },
  { value: stats[3].value, label: 'FB followers' },
];

export const training = [
  { icon: 'cap', title: 'ITS Malta', text: 'Culinary studies at the Institute of Tourism Studies.' },
  { icon: 'whisk', title: 'Ashburton Chefs Academy', text: 'Graduate of the chef school in Devon, England.' },
  { icon: 'wine', title: 'Sommelier studies', text: 'Wine training that helps when we match a bottle to your menu.' },
];

export const press = [
  { outlet: 'Times of Malta', year: '2018', text: 'Covered his career, his chef training and his sommelier studies.', url: 'https://timesofmalta.com/article/new-appointment-at-temptasian.695114' },
  { outlet: 'GBC News, Gibraltar', year: '2018', text: 'Named him as a chef from the TV series Inspired by Malta.', url: 'https://www.gbc.gi/news/international-and-local-chefs-get-creative-calentita' },
  { outlet: 'Visit Gibraltar', year: '2018', text: 'Announced his rabbit stew arancini for the Calentita Food Festival.', url: 'https://www.visitgibraltar.gi/news/international-and-local-chefs-join-calentita-food-festival' },
  { outlet: 'Lovin Malta', year: '2022', text: 'Quoted him on training and standards in Malta’s restaurants.', url: 'https://lovinmalta.com/news/watch-all-maltas-catering-staff-must-be-qualified-in-engliish-restaurateur-sean-gravina-urges/' },
];
