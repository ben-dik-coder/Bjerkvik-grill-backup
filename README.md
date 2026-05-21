# Bjerkvik Grill — nettside

Offentlig nettside for **Bjerkvik Grill**, bygd med **Next.js 15** (App Router), **Tailwind CSS** og **Framer Motion**.

## Innhold du oppdaterer ved behov

- **`lib/constants.ts`** — telefon, adresse, sosiale lenker, åpningstider, gjennomsnittsscore og antall Google-anmeldelser (som vist på siden).
- **`public/images/`** — bilder til forsiden, meny og Facebook-galleriet (`images/fb/`).

## Lokalt kjøring

```bash
npm install
npm run dev
```

Applikasjonen starter på [http://localhost:3002](http://localhost:3002) (port er definert i `package.json`).

**Viktig — Node-versjon:** Bruk **Node 22 LTS** (se fila `.nvmrc`). Med **Node 24** feiler `npm run dev` ofte. Får du `semver ... satisfies is not a function` på **Node 22** også, kjør `rm -rf node_modules && npm install` — da legges en liten **patch** på Next.js på plass automatisk (med `patch-package`).

## Produksjonsbygg

```bash
npm run build
npm run start
```

Alternativt: `npm run demo` bygger og starter på port 3002.

## Lint

```bash
npm run lint
```

## Deploy

Typisk **[Vercel](https://vercel.com)** koblet til prosjektets Git-repository. Bruk samme kommando som over for bygg på server (`next build`).

**Produksjon (Vercel):** [https://bjerkvik-grill.vercel.app](https://bjerkvik-grill.vercel.app)

## Offentlige sider (for kunder)

| Side | URL |
|------|-----|
| Forside | `/` |
| Meny (norsk) | `/meny` |
| Meny (engelsk) | `/meny/en` |
| Kontakt | `/kontakt` |

Menydata: `lib/meny-data.ts` (norsk), `lib/meny-data-en.ts` (engelsk). Forside hurtigvalg-bilder: `kbt.png`, `pbt.png`, `bu.png`, `biff.png` under `public/images/`.

## Interne sider

Prosjektet har egne «verksted»-ruter (layout-stiler, menyforhåndsvisninger m.m.). De er satt til **ingen indeksering** i søkemotorer og listet i **`app/robots.ts`**. Ikke del disse URL-ene med kunden.
