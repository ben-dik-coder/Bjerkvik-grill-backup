import type { MenyAllergenItem, PizzaItem } from "./meny-data";
import * as en from "./meny-data-en";
import * as no from "./meny-data";
import type { MenyLocale } from "./meny-locale";

export type MenyPlakatData = {
  pizza: PizzaItem[];
  kebabItems: MenyAllergenItem[];
  barnemenySimple: MenyAllergenItem[];
  kjottSnadderPastaLeft: MenyAllergenItem[];
  valgfriePoteter: MenyAllergenItem[];
  snadderItems: MenyAllergenItem[];
  pastaItems: MenyAllergenItem[];
  burgereSalaterRight: MenyAllergenItem[];
  burgerEkstra: MenyAllergenItem[];
  salater: MenyAllergenItem[];
  smaretterEtc: MenyAllergenItem[];
  dessertItems: MenyAllergenItem[];
  drikkeLyst: MenyAllergenItem[];
  alkoholCer: MenyAllergenItem[];
  cocktailItems: MenyAllergenItem[];
  vinListe: MenyAllergenItem[];
  brennevinItems: MenyAllergenItem[];
  shots: MenyAllergenItem[];
  drinkerMixed: MenyAllergenItem[];
};

export function getMenyPlakatData(locale: MenyLocale): MenyPlakatData {
  const src = locale === "en" ? en : no;
  return {
    pizza: src.pizza,
    kebabItems: src.kebabItems,
    barnemenySimple: src.barnemenySimple,
    kjottSnadderPastaLeft: src.kjottSnadderPastaLeft,
    valgfriePoteter: src.valgfriePoteter,
    snadderItems: src.snadderItems,
    pastaItems: src.pastaItems,
    burgereSalaterRight: src.burgereSalaterRight,
    burgerEkstra: src.burgerEkstra,
    salater: src.salater,
    smaretterEtc: src.smaretterEtc,
    dessertItems: src.dessertItems,
    drikkeLyst: src.drikkeLyst,
    alkoholCer: src.alkoholCer,
    cocktailItems: src.cocktailItems,
    vinListe: src.vinListe,
    brennevinItems: src.brennevinItems,
    shots: src.shots,
    drinkerMixed: src.drinkerMixed,
  };
}
