import type { MenyLocale } from "@/lib/meny-locale";
import type { MenyAllergenItem, PizzaItem } from "@/lib/meny-data";
import * as no from "@/lib/meny-data";
import * as en from "@/lib/meny-data-en";

export type MenyPlakatData = {
  pizza: PizzaItem[];
  kjottSnadderPastaLeft: MenyAllergenItem[];
  valgfriePoteter: typeof no.valgfriePoteter;
  snadderItems: MenyAllergenItem[];
  pastaItems: MenyAllergenItem[];
  burgereSalaterRight: MenyAllergenItem[];
  burgerEkstra: MenyAllergenItem[];
  salater: MenyAllergenItem[];
  kebabItems: MenyAllergenItem[];
  barnemenySimple: MenyAllergenItem[];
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

export function menyPlakatData(locale: MenyLocale): MenyPlakatData {
  const src = locale === "en" ? en : no;
  return {
    pizza: src.pizza,
    kjottSnadderPastaLeft: src.kjottSnadderPastaLeft,
    valgfriePoteter: src.valgfriePoteter,
    snadderItems: src.snadderItems,
    pastaItems: src.pastaItems,
    burgereSalaterRight: src.burgereSalaterRight,
    burgerEkstra: src.burgerEkstra,
    salater: src.salater,
    kebabItems: src.kebabItems,
    barnemenySimple: src.barnemenySimple,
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
