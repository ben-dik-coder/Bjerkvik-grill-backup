import type { MenyLocale } from "./meny-locale";

export type MenyPlakatLabels = {
  tagline: string;
  call: string;
  callAria: (phone: string) => string;
  home: string;
  otherMenu: { href: string; text: string };
  heroTitle: string;
  heroSubtitle: string;
  spicyTitle: string;
  spicySr: string;
  vegetarianTitle: string;
  vegetarianSr: string;
  sizeMedium: string;
  sizeLarge: string;
  sections: {
    pizza: string;
    mains: string;
    kebab: string;
    kids: string;
    smallPlates: string;
    dessert: string;
    drinksSoft: string;
    drinksAlcohol: string;
  };
  subs: {
    meat: string;
    optionalPotatoes: string;
    stirFry: string;
    pasta: string;
    burgers: string;
    burgerExtras: string;
    salads: string;
    beerAlcopops: string;
    cocktails: string;
    wineList: string;
    spirits: string;
    shots: string;
    mixedDrinks: string;
  };
  kidsNote: string;
  pizzaExtras: {
    heading: string;
    glutenFree: string;
    whiteSauce: string;
    extrasTitle: string;
    extrasBody: string;
  };
  footer: {
    spicy: string;
    vegetarian: string;
    mayContainMilk: string;
    takeaway: string;
    allergenNote: string;
    homeLink: string;
  };
};

const NO: MenyPlakatLabels = {
  tagline: "Grill & pizza",
  call: "Ring",
  callAria: (phone) => `Ring ${phone}`,
  home: "Til forsiden",
  otherMenu: { href: "/meny/en", text: "English menu →" },
  heroTitle: "Meny",
  heroSubtitle: "Fra grill til bord.",
  spicyTitle: "Sterk",
  spicySr: " Sterk",
  vegetarianTitle: "Vegetar",
  vegetarianSr: " Vegetar",
  sizeMedium: "Medium",
  sizeLarge: "Stor",
  sections: {
    pizza: "Pizza",
    mains: "Hovedretter og salater",
    kebab: "Kebab",
    kids: "Barnemeny",
    smallPlates: "Småretter",
    dessert: "Dessert",
    drinksSoft: "Drikke (alkoholfritt)",
    drinksAlcohol: "Drikke med alkohol",
  },
  subs: {
    meat: "Kjøttretter / indrefilet",
    optionalPotatoes: "Valgfrie poteter",
    stirFry: "Snadder",
    pasta: "Pasta",
    burgers: "Burgere",
    burgerExtras: "Burger ekstra",
    salads: "Salater",
    beerAlcopops: "Alkoholholdig øl og rusbrus",
    cocktails: "Coctails",
    wineList: "Vinkart",
    spirits: "Brennevin",
    shots: "Shots",
    mixedDrinks: "Drinker",
  },
  kidsNote: "Kun for barn under 12 år.",
  pizzaExtras: {
    heading: "Alle pizza kan lages med",
    glutenFree: "Glutenfri bunn (medium):",
    whiteSauce: "Hvit saus:",
    extrasTitle: "Pizza ekstra:",
    extrasBody: "Ost 35 kr · Ekstra kjøtt 45 kr · Ekstra fyll 65 kr",
  },
  footer: {
    spicy: "Sterk",
    vegetarian: "Vegetar",
    mayContainMilk: "Kan inneholde melk",
    takeaway: "Takeaway & dine-in",
    allergenNote:
      "Allergener er veiledende; spør oss gjerne ved tvil eller kryssreaksjon. Priser kan endres.",
    homeLink: "← Til forsiden",
  },
};

const EN: MenyPlakatLabels = {
  tagline: "Grill & pizza",
  call: "Call",
  callAria: (phone) => `Call ${phone}`,
  home: "Home",
  otherMenu: { href: "/meny", text: "Norsk meny →" },
  heroTitle: "Menu",
  heroSubtitle: "From grill to table.",
  spicyTitle: "Spicy",
  spicySr: " Spicy",
  vegetarianTitle: "Vegetarian",
  vegetarianSr: " Vegetarian",
  sizeMedium: "Medium",
  sizeLarge: "Large",
  sections: {
    pizza: "Pizza",
    mains: "Main courses & salads",
    kebab: "Kebab",
    kids: "Children's menu",
    smallPlates: "Small plates",
    dessert: "Dessert",
    drinksSoft: "Drinks (non-alcoholic)",
    drinksAlcohol: "Alcoholic drinks",
  },
  subs: {
    meat: "Steaks / tenderloin",
    optionalPotatoes: "Optional potatoes",
    stirFry: "Stir fry",
    pasta: "Pasta",
    burgers: "Burgers",
    burgerExtras: "Burger extras",
    salads: "Salads",
    beerAlcopops: "Beer & alcopops",
    cocktails: "Cocktails",
    wineList: "Wine list",
    spirits: "Spirits",
    shots: "Shots",
    mixedDrinks: "Mixed drinks",
  },
  kidsNote: "Only for children under 12 years old.",
  pizzaExtras: {
    heading: "All pizzas can be made with",
    glutenFree: "Gluten-free base (medium):",
    whiteSauce: "White sauce:",
    extrasTitle: "Pizza extras:",
    extrasBody: "Cheese 35 kr · Extra meat 45 kr · Extra filling 65 kr",
  },
  footer: {
    spicy: "Spicy",
    vegetarian: "Vegetarian",
    mayContainMilk: "May contain milk",
    takeaway: "Takeaway & dine-in",
    allergenNote:
      "Allergen info is indicative — please ask our staff if unsure or if you have cross-reactions. Prices may change.",
    homeLink: "← Home",
  },
};

export function getMenyPlakatLabels(locale: MenyLocale): MenyPlakatLabels {
  return locale === "en" ? EN : NO;
}

/** Matcher vegetar-ikon på norsk og engelsk menynavn. */
export function erVegetarNavn(name: string): boolean {
  return /vegetar|vegetarian|kjøttfri|plantebaser|plantebasert/i.test(name);
}
