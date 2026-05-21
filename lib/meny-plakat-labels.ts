import type { MenyLocale } from "@/lib/meny-locale";

export type MenyPlakatLabels = {
  tagline: string;
  ring: string;
  langSwitch: string;
  langHref: string;
  home: string;
  heroSubtitle: string;
  menuTitle: string;
  sections: {
    pizza: string;
    hovedretter: string;
    kebab: string;
    barnemeny: string;
    smaretter: string;
    dessert: string;
    drikke: string;
    alkohol: string;
  };
  sub: {
    kjott: string;
    valgfriePoteter: string;
    snadder: string;
    pasta: string;
    burgere: string;
    burgerEkstra: string;
    salater: string;
    alkoholCer: string;
    cocktails: string;
    vin: string;
    brennevin: string;
    shots: string;
    drinker: string;
  };
  barnemenyNote: string;
  pizzaMedium: string;
  pizzaStor: string;
  pizzaExtraTitle: string;
  pizzaExtraGluten: string;
  pizzaExtraWhiteSauce: string;
  pizzaExtraLine: string;
  chiliTitle: string;
  chiliSr: string;
  footerSterk: string;
  footerVegetar: string;
  footerMelk: string;
  footerTakeaway: string;
  footerAllergen: string;
  footerHome: string;
};

const NO: MenyPlakatLabels = {
  tagline: "Grill & pizza",
  ring: "Ring",
  langSwitch: "English",
  langHref: "/meny/en",
  home: "Til forsiden",
  heroSubtitle: "Fra grill til bord.",
  menuTitle: "Meny",
  sections: {
    pizza: "Pizza",
    hovedretter: "Hovedretter og salater",
    kebab: "Kebab",
    barnemeny: "Barnemeny",
    smaretter: "Småretter",
    dessert: "Dessert",
    drikke: "Drikke (alkoholfritt)",
    alkohol: "Drikke med alkohol",
  },
  sub: {
    kjott: "Kjøttretter / indrefilet",
    valgfriePoteter: "Valgfrie poteter",
    snadder: "Snadder",
    pasta: "Pasta",
    burgere: "Burgere",
    burgerEkstra: "Burger ekstra",
    salater: "Salater",
    alkoholCer: "Alkoholholdig øl og rusbrus",
    cocktails: "Coctails",
    vin: "Vinkart",
    brennevin: "Brennevin",
    shots: "Shots",
    drinker: "Drinker",
  },
  barnemenyNote: "Kun for barn under 12 år.",
  pizzaMedium: "Medium",
  pizzaStor: "Stor",
  pizzaExtraTitle: "Alle pizza kan lages med",
  pizzaExtraGluten: "Glutenfri bunn (medium):",
  pizzaExtraWhiteSauce: "Hvit saus:",
  pizzaExtraLine:
    "Pizza ekstra: Ost 35 kr · Ekstra kjøtt 45 kr · Ekstra fyll 65 kr",
  chiliTitle: "Sterk",
  chiliSr: " Sterk",
  footerSterk: "Sterk",
  footerVegetar: "Vegetar",
  footerMelk: "Kan inneholde melk",
  footerTakeaway: "Takeaway & dine-in",
  footerAllergen:
    "Allergener er veiledende; spør oss gjerne ved tvil eller kryssreaksjon. Priser kan endres.",
  footerHome: "← Til forsiden",
};

const EN: MenyPlakatLabels = {
  tagline: "Grill & pizza",
  ring: "Call",
  langSwitch: "Norsk",
  langHref: "/meny",
  home: "Home",
  heroSubtitle: "From grill to table.",
  menuTitle: "Menu",
  sections: {
    pizza: "Pizza",
    hovedretter: "Mains & salads",
    kebab: "Kebab",
    barnemeny: "Children's menu",
    smaretter: "Small plates",
    dessert: "Dessert",
    drikke: "Drinks (non-alcoholic)",
    alkohol: "Alcoholic drinks",
  },
  sub: {
    kjott: "Steaks / tenderloin",
    valgfriePoteter: "Choice of potatoes",
    snadder: "Snacks",
    pasta: "Pasta",
    burgere: "Burgers",
    burgerEkstra: "Burger extras",
    salater: "Salads",
    alkoholCer: "Beer & cider",
    cocktails: "Cocktails",
    vin: "Wine list",
    brennevin: "Spirits",
    shots: "Shots",
    drinker: "Mixed drinks",
  },
  barnemenyNote: "Only for children under 12 years old.",
  pizzaMedium: "Medium",
  pizzaStor: "Large",
  pizzaExtraTitle: "All pizzas can be made with",
  pizzaExtraGluten: "Gluten-free base (medium):",
  pizzaExtraWhiteSauce: "White sauce:",
  pizzaExtraLine:
    "Pizza extras: Cheese 35 kr · Extra meat 45 kr · Extra toppings 65 kr",
  chiliTitle: "Spicy",
  chiliSr: " Spicy",
  footerSterk: "Spicy",
  footerVegetar: "Vegetarian",
  footerMelk: "May contain milk",
  footerTakeaway: "Takeaway & dine-in",
  footerAllergen:
    "Allergen info is indicative — please ask our staff if unsure or if you have severe allergies. Prices may change.",
  footerHome: "← Home",
};

export function menyPlakatLabels(locale: MenyLocale): MenyPlakatLabels {
  return locale === "en" ? EN : NO;
}
