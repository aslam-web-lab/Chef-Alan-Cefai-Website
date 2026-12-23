/* Questions shown on the Home, Contact, Book and Menus pages.
   Questions for one service live in services.ts. */
export const faqs = {
  included: { q: 'What does a private chef at home include?', a: 'Chef Alan plans your menu, brings fresh ingredients, then prepares, plates and serves every course in your home. He explains each dish as it reaches the table, so you can stay with your guests.' },
  where: { q: 'Where does Chef Alan work?', a: 'Chef Alan cooks in Malta and is moving his base to West Cork, Ireland, in January 2027. Send your location and date with your enquiry and he will tell you if he can be there.' },
  price: { q: 'How much does a private chef cost?', a: 'The price depends on your menu, guest count and location. Send those three details and Chef Alan will give you a quote for your own event.' },
  diet: { q: 'Can you cater for dietary requirements?', a: 'Yes. Share every dietary need when you enquire, and the menu is planned around it. If a guest has a severe allergy, speak to Chef Alan before you book.' },
  order: { q: 'Can I order food without booking a private dinner?', a: 'Yes. Clients order finger food, handmade ravioli, porchetta and Pork Wellington for their own table. Ask what is available for your date and area.' },
  how: { q: 'How do I book?', a: 'Send your date, location, guest count and dietary needs through the booking form or WhatsApp. Chef Alan replies with menu ideas and a quote. Your date is booked only when you both agree.' },
  kitchen: { q: 'What kind of kitchen do you need?', a: 'A normal home kitchen is usually enough. Send a photo of your hob, oven and worktop, and the menu can be planned around what you have.' },
  choose: { q: 'Can I choose the dishes myself?', a: 'Yes. Pick your favourites on the Menus page and send them with your enquiry. Chef Alan will turn them into a balanced menu and suggest swaps when a product is out of season.' },
};
export const homeFaqs = [faqs.included, faqs.where, faqs.price, faqs.diet, faqs.order, faqs.how];
export const contactFaqs = [faqs.how, faqs.price, faqs.where];
export const bookFaqs = [faqs.price, faqs.kitchen, faqs.diet, faqs.how];
export const menuFaqs = [faqs.choose, faqs.diet, faqs.order];
export const aboutFaqs = [faqs.included, faqs.where, faqs.diet];
