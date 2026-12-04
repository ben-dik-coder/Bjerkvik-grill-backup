/** English menu — same prices and structure as `meny-data.ts` (Norwegian). */

import type { MenyAllergenItem, PizzaItem } from "./meny-data";

export type { MenyAllergenItem, PizzaItem } from "./meny-data";


export const pizza: PizzaItem[] = [
  { num: 1, name: "Margherita", toppings: "Tomato sauce and cheese.", medium: 190, stor: 279 },
  { num: 2, name: "Vezuvio", toppings: "Tomato sauce, cheese and ham.", medium: 209, stor: 269 },
  {
    num: 3,
    name: "Caprichosa",
    toppings: "Tomato sauce, cheese, ham and mushrooms.",
    medium: 209,
    stor: 289,
  },
  { num: 4, name: "Hawaii", toppings: "Tomato sauce, cheese, ham and pineapple.", medium: 209, stor: 289 },
  { num: 5, name: "Vernerplikten", toppings: "Tomato sauce, cheese and pepperoni.", medium: 215, stor: 289 },
  { num: 6, name: "Rekrutten", toppings: "Tomato sauce, cheese and minced meat.", medium: 209, stor: 289 },
  {
    num: 7,
    name: "Bjerkvik spesial",
    toppings: "Tomato sauce, cheese, chicken, minced meat, onion, bell pepper, bacon and black pepper.",
    medium: 239,
    stor: 339,
  },
  {
    num: 8,
    name: "Meatlover",
    toppings: "Tomato sauce, cheese, ham, pepperoni, minced meat, beef and bacon.",
    medium: 239,
    stor: 339,
  },
  {
    num: 9,
    name: "Tacopizza",
    spicy: true,
    toppings:
      "Tomato sauce, cheese, minced meat, corn, jalapeños, taco sauce and salad.",
    medium: 239,
    stor: 339,
  },
  {
    num: 10,
    name: "Kebab spesial",
    spicy: true,
    toppings:
      "Tomato sauce, cheese, kebab meat, onion, jalapeños, homemade garlic dressing and salad.",
    medium: 239,
    stor: 339,
  },
  {
    num: 11,
    name: "F35",
    spicy: true,
    toppings:
      "Tomato sauce, cheese, beef, bacon, onion, jalapeños, taco sauce and pepper mix.",
    medium: 239,
    stor: 339,
  },
  {
    num: 12,
    name: "133 Luftving",
    toppings: "Tomato sauce, cheese, chicken, pineapple, onion and curry.",
    medium: 239,
    stor: 339,
  },
  {
    num: 13,
    name: "P-8",
    spicy: true,
    toppings:
      "Tomato sauce, cheese, beef, chicken, bell pepper, mushrooms, onion and jalapeños.",
    medium: 239,
    stor: 339,
  },
  {
    num: 14,
    name: "Din fantasi",
    toppings: "Tomato sauce and cheese, plus up to 5 of your favourites.",
    medium: 239,
    stor: 339,
  },
  {
    num: 15,
    name: "Vegetar",
    toppings: "Tomato sauce, cheese, mushroom, onion, corn, bell pepper and tomato.",
    medium: 239,
    stor: 309,
  },
  {
    num: 16,
    name: "Calzone (baked)",
    toppings: "Tomato sauce, cheese and ham.",
    medium: 220,
    stor: 319,
  },
  {
    num: 17,
    name: "Ciao ciao (half baked)",
    toppings: "Tomato sauce, cheese, beef, onion, black pepper and homemade béarnaise.",
    medium: 239,
    stor: 339,
  },
];

export const kebabItems: MenyAllergenItem[] = [
  {
    name: "Kebab plate",
    desc: "Kebab meat, pita bread, salad and homemade garlic sauce. Served with french fries.",
    prices: [265],
  },
  {
    name: "Chicken plate",
    desc: "Chicken, pita bread, salad and homemade garlic sauce. Served with french fries.",
    prices: [265],
  },
  {
    name: "Kebab mix plate",
    desc: "Kebab meat, chicken, pita bread, salad and homemade garlic sauce. Served with french fries.",
    prices: [285],
  },
  {
    name: "Durum kebab (kebab roll)",
    desc: "Kebab meat, salad and homemade garlic sauce.",
    prices: [255],
  },
  {
    name: "Chicken durum (chicken roll)",
    desc: "Chicken, salad and homemade garlic sauce.",
    prices: [255],
  },
];

export const barnemenySimple: MenyAllergenItem[] = [
  { name: "Hamburger and chips", prices: [139] },
  { name: "Spaghetti bolognese", prices: [139] },
  { name: "Nuggets and chips", prices: [139] },
  { name: "Pieces of sausage and chips", prices: [119] },
  { name: "Pizza with cheese and ham", prices: [149] },
];

export const kjottSnadderPastaLeft: MenyAllergenItem[] = [
  {
    name: "Beef tenderloin 200 g with béarnaise sauce",
    desc: "Served with roasted vegetables, béarnaise sauce and optional potatoes.",
    allergens: "EGG, MILK AND CELERY",
    prices: [385],
  },
  {
    name: "Beef tenderloin 200 g with pepper sauce",
    desc: "Served with roasted vegetables, pepper sauce and optional potatoes.",
    allergens: "EGG, MILK AND CELERY",
    prices: [385],
  },
  {
    name: "Touch 200 g",
    desc: "Served with roasted vegetables, bacon, mushrooms in cream red wine sauce and optional potatoes.",
    allergens: "EGGS, MILK AND CELERY. MAY CONTAIN TRACES OF GLUTEN.",
    prices: [405],
  },
  {
    name: "Mexican beef 200 g",
    spicy: true,
    desc: "Served with mixed vegetables (bell pepper, jalapeños, onion and mushroom) in salsa sauce and optional potatoes.",
    allergens: "CELERY AND SOY",
    prices: [405],
  },
  {
    name: "Gorgonzola tenderloin 200 g",
    desc: "Served with roasted vegetables, gorgonzola sauce and optional potatoes.",
    allergens: "MILK, SOY AND CELERY",
    prices: [405],
  },
  {
    name: "Beef with mushroom sauce 200 g",
    desc: "Served with roasted vegetables, mushroom sauce and optional potatoes.",
    allergens: "EGG, MILK AND CELERY",
    prices: [405],
  },
];

export const valgfriePoteter: MenyAllergenItem[] = [
  { name: "French fries", allergens: "GLUTEN AND WHEAT FLOUR", prices: [] },
  { name: "Sweet potato", allergens: "GLUTEN AND WHEAT FLOUR", prices: [] },
  { name: "Creamy potato gratin", allergens: "MILK", prices: [] },
  { name: "Baked potato", allergens: "MILK", prices: [] },
];

export const snadderItems: MenyAllergenItem[] = [
  {
    name: "Beef stir fry",
    desc: "Diced beef tenderloin, peppers, onions, mushrooms — served with salad, french fries and homemade béarnaise sauce.",
    allergens: "EGG AND CELERY",
    prices: [305],
  },
  {
    name: "Garlic stir fry",
    desc: "Diced beef tenderloin, peppers, onions, mushrooms — served with salad, french fries and homemade garlic sauce.",
    allergens: "EGG, CELERY AND MILK",
    prices: [305],
  },
  {
    name: "Mexican stir fry",
    spicy: true,
    desc: "Diced beef tenderloin, peppers, onions, mushrooms, jalapeños — served with salad, french fries and homemade pepper sauce.",
    allergens:
      "EGG, CELERY AND MILK. MAY CONTAIN TRACES OF WHEAT FLOUR.",
    prices: [305],
  },
  {
    name: "Chicken stir fry",
    desc: "Diced chicken fillet, peppers, onions, mushrooms — served with salad, french fries and homemade béarnaise sauce.",
    allergens: "EGG AND CELERY",
    prices: [305],
  },
];

export const pastaItems: MenyAllergenItem[] = [
  {
    name: "Spaghetti bolognese",
    desc: "Spaghetti with meat sauce and parmesan. Served with bread and butter.",
    allergens: "WHEAT GLUTEN, SOY, EGG AND MILK",
    prices: [260],
  },
  {
    name: "Spaghetti carbonara",
    desc: "Spaghetti with cream sauce, egg yolk, bacon and parmesan. Served with bread and butter.",
    allergens: "WHEAT GLUTEN, SOY, EGG AND MILK",
    prices: [260],
  },
  {
    name: "Vegetarian spaghetti",
    desc: "Spaghetti with cream sauce, egg yolk, parmesan and pesto. Served with bread and butter.",
    allergens: "WHEAT GLUTEN, SOY, EGG AND MILK",
    prices: [260],
  },
];

export const burgereSalaterRight: MenyAllergenItem[] = [
  {
    name: "All in beef",
    desc: "170 g beef burger topped with beef strips, cheese, bacon, BBQ sauce with onion, tomato, salad and garlic dressing. Served with fries, onion rings and BBQ dip.",
    allergens: "EGG, WHEAT GLUTEN, MILK, MUSTARD AND SOY",
    prices: [265],
  },
  {
    name: "Juicy lucy",
    desc: "170 g beef burger topped with BBQ sauce, cheese and bacon, pickle, corn, tomato, onion, lettuce and coleslaw. Served with fries, onion rings and BBQ dip.",
    allergens: "EGG, WHEAT GLUTEN, MILK, MUSTARD AND SOY",
    prices: [265],
  },
  {
    name: "Tacoburger",
    spicy: true,
    desc: "170 g beef burger topped with taco meat and taco sauce, onion, tomato, corn, jalapeño, lettuce and garlic dressing. Served with fries, chili cheese nuggets and taco dip.",
    allergens: "EGG, WHEAT GLUTEN, MILK, MUSTARD AND SOY",
    prices: [265],
  },
  {
    name: "All in chicken",
    desc: "Chicken fillet topped with chicken strips, bacon, cheese, BBQ sauce, onion, tomato, salad and garlic dressing. Served with fries, onion rings and BBQ dip.",
    allergens: "EGGS, WHEAT GLUTEN, MILK, MUSTARD AND SOY",
    prices: [265],
  },
  {
    name: "Bacon cheese",
    subtitle: "160 g / 200 g / 320 g",
    desc: "",
    allergens: "EGG, WHEAT GLUTEN, MILK, MUSTARD AND SOY",
    prices: [240, 259, 359],
  },
  {
    name: "Cheese",
    subtitle: "160 g / 200 g / 320 g",
    desc: "American burger with lettuce, onion, tomato and burger dressing. Served with french fries.",
    allergens: "EGG, WHEAT GLUTEN, MILK, MUSTARD AND SOY",
    prices: [230, 250, 330],
  },
  {
    name: "Vegetarian burger",
    desc: "With red onion, tomato, garlic dressing and salad. Served with fries and a cup of garlic dressing.",
    allergens: "EGG, WHEAT GLUTEN, MILK, MUSTARD AND SOY",
    prices: [259],
  },
];

export const burgerEkstra: MenyAllergenItem[] = [
  { name: "Cheese", prices: [30] },
  { name: "Bacon", prices: [30] },
  { name: "Switch to sweet potato", prices: [50] },
];

export const salater: MenyAllergenItem[] = [
  {
    name: "Chicken salad",
    desc: "Lettuce, cheese, corn, pineapple, tomato, cucumber and dressing. Served with bread and butter.",
    allergens: "WHEAT GLUTEN, EGG, MILK, SOY AND MUSTARD",
    prices: [230],
  },
  {
    name: "Ham salad",
    desc: "Lettuce, cheese, corn, pineapple, tomato, cucumber and dressing. Served with bread and butter.",
    allergens: "WHEAT GLUTEN, EGG, MILK, SOY AND MUSTARD",
    prices: [230],
  },
  {
    name: "Beef salad",
    desc: "Lettuce, cheese, corn, pineapple, tomato, cucumber and dressing. Served with bread and butter.",
    allergens: "WHEAT GLUTEN, EGG, MILK, SOY AND MUSTARD",
    prices: [249],
  },
  {
    name: "Vegetarian salad",
    desc: "Lettuce, cheese, corn, pineapple, tomato, cucumber and dressing. Served with bread and butter.",
    allergens: "WHEAT GLUTEN, EGG, MILK, SOY AND MUSTARD",
    prices: [229],
  },
];

/** Items with explicit single price line */
export const smaretterEtc: MenyAllergenItem[] = [
  {
    name: "Nugget plate",
    desc: "8 chicken nuggets, salad and homemade béarnaise sauce. French fries.",
    allergens: "EGG, MILK, CELERY AND SOY",
    prices: [239],
  },
  {
    name: "Half a chicken",
    desc: "Salad and homemade béarnaise sauce. French fries.",
    allergens: "EGG, MILK, CELERY AND SOY",
    prices: [265],
  },
  {
    name: "Snack basket",
    desc: "3 onion rings, 3 chicken wings, 3 chili cheese, 3 mozzarella sticks and french fries. BBQ and garlic dip.",
    allergens: "EGG, WHEAT GLUTEN, MILK, CELERY AND SOY",
    prices: [259],
  },
  {
    name: "Cheese schnitzel",
    desc: "Salad and homemade béarnaise sauce. French fries.",
    allergens: "EGG, MILK, WHEAT GLUTEN, CELERY AND SOY",
    prices: [245],
  },
  {
    name: "Fish and chips",
    desc: "Salad and homemade béarnaise sauce. French fries.",
    allergens: "FISH, EGG, MILK, WHEAT GLUTEN, CELERY AND SOY",
    prices: [245],
  },
  {
    name: "Hot wings",
    desc: "8 chicken wings, salad and dressing. French fries.",
    allergens: "WHEAT GLUTEN, MILK, CELERY AND SOY",
    prices: [245],
  },
  {
    name: "Onion rings, 5 pcs.",
    allergens: "MILK AND WHEAT GLUTEN",
    prices: [80],
  },
  {
    name: "Chicken wings, 5 pcs.",
    allergens: "WHEAT GLUTEN",
    prices: [80],
  },
  {
    name: "Chili cheese, 5 pcs.",
    allergens: "WHEAT GLUTEN",
    prices: [80],
  },
  {
    name: "Mozzarella sticks, 5 pcs.",
    allergens: "MILK AND WHEAT GLUTEN",
    prices: [80],
  },
  {
    name: "Sweet potato",
    prices: [80],
  },
  {
    name: "Chips",
    prices: [80],
  },
];

export const dessertItems: MenyAllergenItem[] = [
  {
    name: "Apple cake with ice cream",
    allergens: "MILK, ALMONDS AND WHEAT GLUTEN",
    prices: [99],
  },
  {
    name: "Belgian waffle with ice cream",
    allergens: "MILK AND WHEAT GLUTEN",
    prices: [99],
  },
  {
    name: "Ice cream in a bowl",
    allergens: "MILK",
    prices: [89],
  },
];

export const drikkeLyst: MenyAllergenItem[] = [
  { name: "Coffee / tea", prices: [35] },
  { name: "Soda / sparkling water 0.5 L", prices: [42] },
  { name: "Bottle of water 0.5 L", prices: [40] },
  { name: "Alcohol-free beer 0.3 L", prices: [69] },
  { name: "Red Bull 0.5 L", prices: [49] },
  { name: "Iced tea 0.5 L", prices: [46] },
];

export const alkoholCer: MenyAllergenItem[] = [
  { name: "Beer 0.5 L", prices: [110] },
  { name: "Alcopop 0.33 L", prices: [100] },
  { name: "Kronenbourg 1664 Blanc 0.5 L", prices: [132] },
  { name: "Corona Extra 0.35 L", prices: [110] },
  { name: "Brooklyn East IPA 0.33 L", prices: [110] },
];

export const cocktailItems: MenyAllergenItem[] = [
  { name: "Strawberry daiquiri", prices: [149] },
  { name: "Mojito", prices: [149] },
];

export const vinListe: MenyAllergenItem[] = [
  { name: "Alcohol-free wine, glass", allergens: "SULFITE", prices: [109] },
  { name: "Wine, glass", allergens: "SULFITE", prices: [119] },
  { name: "House wine, bottle", allergens: "SULFITE", prices: [510] },
  { name: "Marqués de Cáceres Crianza 2018", allergens: "SULFITE", prices: [560] },
  { name: "Masi Campofiorin 2018", allergens: "SULFITE", prices: [740] },
  { name: "Faustino I Gran Reserva 2011", allergens: "SULFITE", prices: [990] },
  { name: "Châteauneuf-du-Pape 2018", allergens: "SULFITE", prices: [990] },
];

export const brennevinItems: MenyAllergenItem[] = [
  { name: "Cognac 4 cl", prices: [159] },
  { name: "Whiskey 4 cl", prices: [159] },
  { name: "Aquavit 4 cl", prices: [159] },
];

export const shots: MenyAllergenItem[] = [
  { name: "Vodka 4 cl", prices: [110] },
  { name: "Tequila 4 cl", prices: [110] },
  { name: "Jägermeister 4 cl", prices: [110] },
  { name: "Minttu 4 cl", prices: [110] },
  { name: "Sambuca 4 cl", prices: [110] },
];

export const drinkerMixed: MenyAllergenItem[] = [
  { name: "Gin 4 cl and tonic", prices: [149] },
  { name: "Vodka 4 cl and Red Bull", prices: [149] },
  { name: "Rum 4 cl and cola", prices: [149] },
  { name: "Red Bull and Jägermeister 4 cl", prices: [149] },
  { name: "Mineral water and vodka 4 cl", prices: [149] },
  { name: "Coffee and Baileys 4 cl", prices: [149] },
];
