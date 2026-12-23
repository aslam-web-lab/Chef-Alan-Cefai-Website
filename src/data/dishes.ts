/* DISHES. Names and ingredients come from Chef Alan's own Facebook posts.
   - photo: file name in src/assets/photos (without .jpg)
   - page: add this block and the dish gets its own page
   Add, remove or reorder freely. Menus, filters and the gallery update. */
export const categories = [
  { id: 'slow', name: 'Slow-Cooked & Roasts' },
  { id: 'pasta', name: 'Fresh Pasta' },
  { id: 'starters', name: 'Starters & Canapés' },
  { id: 'maltese', name: 'Maltese' },
] as const;

export interface Dish {
  slug: string; name: string; category: 'slow' | 'pasta' | 'starters' | 'maltese';
  photo: string; alt: string; facts: [string, string][]; text: string;
  page?: { description: string; dish: string; made: string[]; serve: string; occasions: string[]; faqs: { q: string; a: string }[] };
}

export const dishes: Dish[] = [
  {
    slug: 'porchetta', name: '18-Hour Porchetta', category: 'slow', photo: 'porchetta',
    alt: 'Porchetta cut in half, showing the rolled pork, ham and melted cheese inside',
    facts: [['18 hours', 'Slow cooked'], ['Pork belly', 'Main cut'], ['Provolone', 'Filling']],
    text: 'Rolled pork belly filled with smoked provolone, Parma ham, cooked ham and herbs, then cooked for 18 hours.',
    page: {
      description: 'Rolled pork belly with smoked provolone, Parma ham and herbs, slow cooked for 18 hours by private chef Alan Cefai. See how it is made and served.',
      dish: 'Porchetta is an Italian rolled pork roast. Chef Alan fills pork belly with smoked provolone, Parma ham, cooked ham and herbs. It cooks for 18 hours, so the fat melts into the meat and every slice holds its shape.',
      made: ['The pork belly is opened flat, seasoned and covered with herbs.', 'Provolone, Parma ham and cooked ham go in, then the belly is rolled tight and tied.', 'It cooks sous vide for 18 hours. That means sealed, in water held at a steady low temperature.', 'High heat at the end gives the outside its colour.'],
      serve: 'Serve it in thick slices with roast potatoes and seasonal greens. Cold porchetta is also very good the next day, sliced thin in fresh bread.',
      occasions: ['Christmas and Easter', 'Family lunches', 'Buffet tables', 'Winter dinner parties'],
      faqs: [
        { q: 'Can I order a whole porchetta?', a: 'Ask for your date and guest count. Chef Alan makes porchetta for private dinners and for festive orders, and he needs time because it cooks for 18 hours.' },
        { q: 'Does it contain dairy?', a: 'Yes, the filling has provolone cheese. If a guest avoids dairy, ask for a version with herbs only.' },
        { q: 'What wine goes with it?', a: 'A medium red with fresh acidity works well with rich pork. A dry rosé suits a summer lunch. Chef Alan can suggest a bottle when you plan the menu.' },
      ],
    },
  },
  {
    slug: 'beef-short-ribs', name: '24-Hour Beef Short Ribs', category: 'slow', photo: 'short-ribs',
    alt: 'Dark glazed beef short rib with baby carrots and beef sauce on a white plate',
    facts: [['24 hours', 'Slow cooked'], ['Irish beef', 'Main cut'], ['Celeriac', 'Served with']],
    text: 'Irish beef ribs cooked for 24 hours, with celeriac mash, glazed baby carrots and a rich beef sauce.',
    page: {
      description: 'Irish beef short ribs cooked for 24 hours, served with celeriac mash, glazed carrots and beef jus. A main course by private chef Alan Cefai.',
      dish: 'These are Irish beef short ribs, cooked slowly for 24 hours until a fork is all you need. They come with smooth celeriac mash, glazed baby carrots and a sauce made from beef.',
      made: ['The ribs are trimmed, seasoned and sealed.', 'They cook sous vide for 24 hours, which softens the tough parts and keeps the meat juicy.', 'The beef sauce is reduced until it is dark and glossy.', 'The ribs are glazed just before they go on the plate.'],
      serve: 'This is a main course for a cold evening. Start with something light, such as octopus or a small salad, and keep dessert simple.',
      occasions: ['Winter dinners', 'Birthdays', 'Business dinners', 'Date nights at home'],
      faqs: [
        { q: 'Can the ribs be served medium rare?', a: 'No. Short ribs need long, slow cooking to become tender. If you prefer pink beef, ask for a steak on the grill instead.' },
        { q: 'Can this dish be made without gluten?', a: 'Ask when you enquire. The meat, celeriac and carrots do not need flour, and the sauce can be planned around your guests.' },
        { q: 'Is this a good dish for a large group?', a: 'Yes. Most of the work is done before the day, so many plates can leave the kitchen together.' },
      ],
    },
  },
  {
    slug: 'duck-leg', name: 'Crisp Duck Leg with Cherries', category: 'slow', photo: 'duck-leg',
    alt: 'Golden duck leg on celeriac purée with cherries, pearl onions and red wine sauce',
    facts: [['Duck leg', 'Main cut'], ['Celeriac', 'Purée'], ['Cherries', 'Glazed']],
    text: 'Duck leg cooked slowly, then crisped, with celeriac purée, pearl onions, glazed cherries and red wine sauce.',
    page: {
      description: 'Slow-cooked duck leg finished until crisp, with celeriac purée, pearl onions, glazed cherries and red wine jus, by private chef Alan Cefai.',
      dish: 'The duck leg cooks slowly first and is then finished until the skin is crisp and golden. Celeriac purée sits underneath. Roasted pearl onions, glazed cherries and a red wine sauce bring sweetness and acidity.',
      made: ['The leg is seasoned and cooked sous vide until the meat is soft.', 'It is dried well, because dry skin turns crisp.', 'A hot pan or oven gives it colour just before serving.', 'The cherries are glazed and the red wine sauce is reduced while the duck rests.'],
      serve: 'Serve it as the main course of a three or four course dinner. The cherries like a glass of Pinot Noir.',
      occasions: ['Anniversaries', 'Christmas dinner', 'Small dinner parties', 'Autumn menus'],
      faqs: [
        { q: 'Is duck leg fatty?', a: 'Slow cooking melts much of the fat away. What stays keeps the meat moist under the crisp skin.' },
        { q: 'Can it be made without alcohol?', a: 'Yes. Say so when you enquire and the sauce can be built on stock and fruit instead of red wine.' },
        { q: 'What can I start with?', a: 'Handmade ravioli or charred octopus both work, because they are lighter than the duck.' },
      ],
    },
  },
  {
    slug: 'pork-wellington', name: 'Pork Wellington', category: 'slow', photo: 'pork-wellington',
    alt: 'Three pastry-wrapped Wellingtons with a lattice top, ready for the oven',
    facts: [['Pork fillet', 'Main cut'], ['Mushroom', 'Duxelles'], ['Parma ham', 'Wrapped in']],
    text: 'Pork fillet in mushroom duxelles and Parma ham, wrapped in golden pastry with a lattice top.',
    page: {
      description: 'Pork fillet wrapped in mushroom duxelles, Parma ham and golden pastry. Order Pork Wellington from Chef Alan Cefai for a festive family table.',
      dish: 'Chef Alan covers pork fillet with a rich mushroom paste called duxelles, adds Parma ham and wraps everything in pastry. The lattice on top is cut by hand. In January 2026 a client ordered it for a festive family dinner.',
      made: ['Mushrooms are chopped fine and cooked until almost dry, so the pastry stays crisp.', 'The pork fillet is wrapped in the mushrooms and Parma ham.', 'Pastry goes around the roll and the lattice goes on top.', 'It bakes until golden, then rests before the first cut.'],
      serve: 'Cut it into thick slices at the table. Roast potatoes, green beans and a mustard or mushroom sauce are easy sides.',
      occasions: ['Christmas dinner', 'New Year', 'Sunday lunch', 'Family birthdays'],
      faqs: [
        { q: 'Can I order it to bake at home?', a: 'Ask for your date. Chef Alan has prepared Wellingtons ready for the oven, and he will tell you what is possible in your area.' },
        { q: 'How many people does one Wellington feed?', a: 'It depends on the size of the fillet and your side dishes. Tell Chef Alan your guest count and he will plan the right number.' },
        { q: 'Can you make a version without pork?', a: 'Ask when you enquire. The same method works with other fillings, and the menu can be planned around what your guests eat.' },
      ],
    },
  },
  {
    slug: 'ricotta-lemon-ravioli', name: 'Ricotta & Lemon Ravioli', category: 'pasta', photo: 'ricotta-lemon-ravioli',
    alt: 'Round handmade ravioli dusted with flour on white baking paper',
    facts: [['By hand', 'Pasta'], ['Ricotta', 'Filling'], ['Lemon', 'Zest']],
    text: 'Fresh egg-yellow pasta, folded by hand around creamy ricotta and fragrant lemon zest.',
    page: {
      description: 'Handmade ravioli filled with creamy ricotta and lemon zest by private chef Alan Cefai. Served at your table or ordered fresh for your own kitchen.',
      dish: 'This is fresh pasta filled with creamy ricotta and lemon zest. The filling is soft and light, so it works as a starter before meat or as a main course at lunch.',
      made: ['The dough is mixed, kneaded and left to rest, so it rolls out thin without tearing.', 'Ricotta is seasoned and mixed with fresh lemon zest.', 'Each ravioli is filled, sealed and cut by hand.', 'They cook in salted water for a few minutes, just before serving.'],
      serve: 'Butter and sage keep the lemon in front. A light tomato sauce is the classic choice. Add grated cheese at the table.',
      occasions: ['Summer lunches', 'Vegetarian guests', 'First course at dinner', 'Fresh pasta orders'],
      faqs: [
        { q: 'Is it vegetarian?', a: 'The filling is ricotta and lemon. Some hard cheeses are not vegetarian, so tell Chef Alan if you have strict vegetarians at the table.' },
        { q: 'Can I order fresh ravioli to cook myself?', a: 'Ask for your date and area. Fresh pasta is part of what Chef Alan makes at Earthly Foods.' },
        { q: 'Can I watch how it is made?', a: 'Yes, at a private dinner. Tell Chef Alan if your guests would enjoy seeing the pasta made in your kitchen.' },
      ],
    },
  },
  {
    slug: 'ricotta-parmesan-ravioli', name: 'Ricotta & Parmesan Ravioli', category: 'pasta', photo: 'ravioli-tomato',
    alt: 'Ravioli in tomato sauce, each topped with a basil leaf, on a blue plate',
    facts: [['By hand', 'Pasta'], ['Parmesan', 'Filling'], ['Tomato', 'Sauce']],
    text: 'Homemade ravioli with ricotta and Parmesan, in a slow-cooked tomato sauce with fresh herbs.',
  },
  {
    slug: 'charred-octopus', name: 'Charred Octopus with Ajo Blanco', category: 'starters', photo: 'octopus',
    alt: 'Charred octopus with peas and dill over a pale almond sauce',
    facts: [['Octopus', 'Main'], ['Ajo blanco', 'Sauce'], ['Peas & dill', 'Finish']],
    text: 'Tender octopus with a deep char, on ajo blanco sauce with sweet peas, fresh dill and citrus.',
    page: {
      description: 'Tender octopus with a deep char over ajo blanco sauce, with sweet peas, dill and citrus. A starter by private chef Alan Cefai.',
      dish: 'The octopus cooks slowly until it is tender, then takes a deep char over strong heat. It sits on ajo blanco, a smooth Spanish sauce of almonds and garlic. Peas, dill and citrus keep it fresh.',
      made: ['The octopus is cleaned and cooked sous vide, so it stays juicy.', 'Almonds, garlic and olive oil are blended into the ajo blanco.', 'The octopus gets its char at the last minute.', 'Peas, fresh dill and citrus finish the plate.'],
      serve: 'It works as a starter for a seafood dinner, or as a sharing plate on a warm evening outside.',
      occasions: ['Villa dinners', 'Yacht lunches', 'Summer menus', 'Seafood lovers'],
      faqs: [
        { q: 'Does this dish contain nuts?', a: 'Yes. Ajo blanco is made with almonds. If someone has a nut allergy, speak to Chef Alan before you book so the dish can be changed.' },
        { q: 'Will the octopus be chewy?', a: 'Slow cooking before the grill is what makes it tender. The char adds flavour and a little bite on the outside.' },
        { q: 'Can it be served as a main course?', a: 'Yes, with a larger portion and potatoes or a grain salad on the side.' },
      ],
    },
  },
  {
    slug: 'baked-camembert', name: 'Baked Camembert with Grilled Courgette', category: 'starters', photo: 'baked-camembert',
    alt: 'Baked camembert topped with grilled courgette on rocket with balsamic glaze',
    facts: [['Camembert', 'Baked'], ['Courgette', 'Grilled'], ['Balsamic', 'Glaze']],
    text: 'Warm baked Camembert with grilled courgette, fresh rocket, balsamic glaze and toasted bread.',
  },
  {
    slug: 'olive-tartlets', name: 'Olive & Rosemary Tartlets', category: 'starters', photo: 'olive-tartlets',
    alt: 'Small olive tartlet with red pepper chutney, avocado mousse and dill',
    facts: [['One bite', 'Canapé'], ['Red pepper', 'Chutney'], ['Avocado', 'Mousse']],
    text: 'Small olive and rosemary cases with red pepper chutney and avocado mousse. Made for standing guests.',
  },
  {
    slug: 'rabbit-and-broad-beans', name: 'Maltese Rabbit with Broad Beans', category: 'maltese', photo: 'rabbit-broad-beans',
    alt: 'Slow-cooked rabbit pieces with fresh green broad beans',
    facts: [['Rabbit', 'Main'], ['Broad beans', 'Fresh'], ['Slow', 'Cooked']],
    text: 'Tender rabbit with fresh broad beans, simmered slowly in a rich sauce, the way families cook it in Malta.',
    page: {
      description: 'Slow-cooked Maltese rabbit with fresh broad beans by Chef Alan Cefai. The story of the dish, how it is cooked and how to serve it at your table.',
      dish: 'Rabbit is widely described as Malta’s national dish. Chef Alan cooks it slowly with fresh broad beans until the sauce is thick and the meat comes off the bone. He also uses slow-cooked rabbit as a filling for ravioli.',
      made: ['The rabbit is cut into pieces and browned to build flavour.', 'Vegetables, tomato paste and herbs make the base of the sauce.', 'Everything simmers slowly until the rabbit is tender.', 'Fresh broad beans go in near the end, so they stay green.'],
      serve: 'Put the pot in the middle of the table with crusty bread for the sauce. In Malta, a rabbit meal often starts with pasta in the same sauce.',
      occasions: ['Maltese evenings', 'Family lunches', 'Winter dinners', 'Guests who like to try new food'],
      faqs: [
        { q: 'What does rabbit taste like?', a: 'It is a lean, mild meat, close to chicken thigh but with a little more flavour. The slow-cooked sauce does a lot of the work.' },
        { q: 'Are there bones in the dish?', a: 'Yes, traditional rabbit stew is served on the bone. If you prefer none, ask for rabbit ravioli.' },
        { q: 'Can part of the group have something else?', a: 'Yes. Tell Chef Alan who does not eat rabbit and he will plan another main course for them.' },
      ],
    },
  },
  {
    slug: 'maltese-platter', name: 'Maltese Platter', category: 'maltese', photo: 'maltese-platter',
    alt: 'Maltese platter with cheeselets, bean dip, dried tomatoes, crackers and bread',
    facts: [['To share', 'Style'], ['Cheeselets', 'Ġbejniet'], ['Bean dip', 'Bigilla']],
    text: 'Small Maltese cheeses, bean dip, dried tomatoes, crackers and bread with tomato, set out to share.',
  },
  {
    slug: 'pistachio-cannoli', name: 'Pistachio Cannoli', category: 'maltese', photo: 'pistachio-cannoli',
    alt: 'Hand holding a filled cannoli over a bowl of chopped pistachios',
    facts: [['Crisp', 'Shell'], ['Filled', 'To order'], ['Pistachio', 'Finish']],
    text: 'Crisp cannoli shells, filled and dipped in chopped pistachio. A favourite on his stand at Malta’s Agri Fair.',
  },
];
export const dishesWithPage = dishes.filter((d) => d.page);
export const categoryName = (id: string) => categories.find((c) => c.id === id)?.name ?? id;
