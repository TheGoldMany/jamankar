# Jaman-car Kft. — Demó weboldal

Minőségi használtautó-kereskedés bemutató weboldala **Jaman-car Kft.** (Kecskemét)
részére. Az oldal célja, hogy tükrözze egy megbízható, prémium használtautó-kereskedés
hangulatát, és lehetőséget adjon az **eladónak autók feltöltésére**.

## Funkciók

- **Főoldal** — igényes, sötét-arany megjelenésű nyitóoldal hero szekcióval,
  statisztikákkal, kiemelt autókkal és előnyök bemutatásával.
- **Kínálat** (`/autok`) — autólistázás márka, üzemanyag és ár szerinti szűréssel,
  valamint többféle rendezéssel.
- **Autó részletei** (`/autok/[id]`) — képgaléria, műszaki adatok, felszereltség,
  leírás és telefonos kapcsolatfelvétel.
- **Admin felület** (`/admin`) — kizárólag a kereskedő számára: teljes adatlap
  fotófeltöltéssel (a képek böngészőben átméretezve), azonnal megjelenő
  hirdetéssel. A publikus menüből nem érhető el.
- **Kapcsolat** (`/kapcsolat`) — elérhetőségek, nyitvatartás, beágyazott térkép.

## Technológia

- [Next.js 14](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)

A demó nem igényel adatbázist: a feltöltött autók a böngésző `localStorage`
tárolójában maradnak (a beépített kezdő-kínálat mellett). Így a feltöltés és
böngészés azonnal kipróbálható, de a hirdetések nem kerülnek szerverre.

## Indítás

```bash
npm install
npm run dev      # fejlesztői mód — http://localhost:3000
npm run build    # éles build
npm start        # éles szerver
```

## Deploy

Az oldal Vercelre egy lépésben telepíthető (Next.js projektként automatikusan
felismeri a build beállításokat).

---

> Megjegyzés: ez egy **demó / bemutató** weboldal. Az adatok illusztrációk,
> a feltöltött hirdetések kizárólag az adott böngészőben tárolódnak.
