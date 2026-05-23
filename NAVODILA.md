# Navodila za urejanje vsebine

Kratka navodila za posodabljanje strani **Kmetija zdravega razuma** brez spreminjanja kode.

## Začetek (lokalni predogled)

1. Namestite [Node.js](https://nodejs.org/) (vključuje npm), če ga še nimate.
2. V mapi projekta zaženite:

```bash
npm install
npm run dev
```

3. Odprite brskalnik na naslovu, ki ga pokaže terminal (običajno `http://localhost:4321`).

Za objavo na splet zgradite statično stran:

```bash
npm run build
```

Rezultat je v mapi `dist/`.

### Windows: napaka „running scripts is disabled“

V PowerShellu včasih ukaz `npm` ne deluje. Uporabite eno od možnosti:

```powershell
npm.cmd run dev
npm.cmd run preview
npm.cmd run build
```

Ali dvoklik na datoteki v mapi projekta:

- `dev.bat` — lokalni predogled med urejanjem
- `preview.bat` — predogled že zgrajene strani (po `npm run build`)

Trajna rešitev v PowerShellu (enkrat):

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

Nato zaprite in znova odprite terminal.

---

## Banner obvestila (domača stran)

Datoteka: `src/data/obvestilo.json`

```json
{
  "prikazi": true,
  "besedilo": "Vaše obvestilo tukaj..."
}
```

- **`prikazi`**: `true` = banner je viden, `false` = skrit
- **`besedilo`**: besedilo obvestila (npr. o dostavi)

Po spremembi shranite datoteko. Pri lokalnem predogledu se stran osveži sama.

---

## Dodajanje novice

1. Odprite mapo `src/content/novice/`
2. Ustvarite novo datoteko, npr. `moja-novica.md`
3. Na vrh datoteke dodajte:

```markdown
---
title: "Naslov novice"
date: 2026-05-23
excerpt: "Kratek povzetek (opcijsko)."
---

Tukaj napišite besedilo novice.

Lahko imate več odstavkov.
```

4. Shranite datoteko.

**Ime datoteke** (brez `.md`) postane del URL-ja, npr. `moja-novica.md` → `/novice/moja-novica/`.

Za predlogo kopirajte obstoječo datoteko v isti mapi in spremenite vsebino.

---

## Dodajanje slike v galerijo

1. Kopirajte sliko (`.jpg`, `.jpeg`, `.png` ali `.webp`) v mapo `public/galerija/`
2. Poimenujte jo smiselno, npr. `pasanje-pomlad.jpg`
3. Zgradite stran (`npm run build`) ali osvežite predogled

Slike se avtomatsko prikažejo v mreži na strani `/galerija/`. Ni potrebe po urejanju drugih datotek.

Za prenos slik z obstoječe WordPress strani lahko enkrat zaženete:

```bash
node scripts/fetch-images.mjs
```

---

## Kontaktni obrazec

Obrazec ostaja na WordPressu (blazcegnar.com) in je vdelan prek iframe-a. Spremembe polj obrazca naredite v WordPress adminu — na tej strani se obrazec posodobi sam.

---

## Povezava na glavno stran

Povezava na [blazcegnar.com](https://blazcegnar.com/) je v nogi strani (`SiteFooter.astro`). Telefonska številka in naslov kmetije sta prav tako v nogi in na domači strani.

---

## Pomoč

Če kaj ne deluje:

- preverite, ali ste shranili datoteko
- pri novicah preverite format datuma (`YYYY-MM-DD`) in pravilen YAML na vrhu
- za galerijo preverite, ali je slika res v `public/galerija/`
