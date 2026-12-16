# 📝 Notes4U

En moderne notatapp med eget brukerkonto-system. Notatene lagres i skyen med [Supabase](https://supabase.com/), og appen kan installeres på mobil eller PC som en **PWA** (Progressive Web App).

### ▶️ [Prøv appen](https://new-chat-z2ce.bolt.host/)

Appen har foreløpig ikke eget domene.

---

## ✨ Funksjoner

- 🔐 **Innlogging og registrering** med e-post og passord
- ➕ **Lag, rediger og slett** notater med tittel og innhold
- 💾 **Lagres automatisk** når du klikker ut av notatet
- 🔎 **Søk** i både tittel og innhold
- 🕐 **Sortert etter sist endret**, med smart tidsvisning (klokkeslett siste døgn, ukedag siste uke, ellers dato)
- 🔒 **Private notater.** Row Level Security i databasen sørger for at hver bruker bare ser sine egne.
- 📱 **Installerbar som app (PWA)** med eget ikon, fullskjerm og hurtigbuffer
- 🌙 Mørkt, futuristisk design med Tailwind CSS

---

## 🚀 Kjør lokalt

### Krav

- [Node.js](https://nodejs.org/) 18 eller nyere
- Et gratis [Supabase](https://supabase.com/)-prosjekt

### 1. Klon og installer

```bash
git clone https://github.com/ShahiFtah/Note-app.git
cd Note-app
npm install
```

### 2. Sett opp databasen

Åpne **SQL Editor** i Supabase-prosjektet ditt og kjør innholdet i:

```
supabase/migrations/20251004153550_create_notes_table.sql
```

Dette lager tabellen `notes`, slår på Row Level Security og legger til regler som gjør at brukere bare kan lese, lage, endre og slette sine egne notater.

### 3. Legg inn nøklene

Lag en fil som heter `.env` i rotmappa:

```env
VITE_SUPABASE_URL=https://ditt-prosjekt.supabase.co
VITE_SUPABASE_ANON_KEY=din-anon-nøkkel
```

Begge verdiene finner du i Supabase under **Project Settings → API**. `.env` står i `.gitignore` og blir ikke lastet opp til GitHub.

### 4. Start appen

```bash
npm run dev
```

Åpne adressen som vises i terminalen (vanligvis `http://localhost:5173`), lag en konto og skriv ditt første notat.

### Andre kommandoer

| Kommando | Hva den gjør |
|---|---|
| `npm run build` | Bygger produksjonsversjon (med service worker) til `dist/` |
| `npm run preview` | Viser produksjonsbygget lokalt |
| `npm run lint` | Sjekker koden med ESLint |
| `npm run typecheck` | Sjekker TypeScript-typer |
| `node generate-icons.js` | Lager `icon-192.png` og `icon-512.png` fra `public/icon.svg` |

---

## 🗄️ Datamodell

Tabellen `notes`:

| Kolonne | Type | Beskrivelse |
|---|---|---|
| `id` | `uuid` | Primærnøkkel, genereres automatisk |
| `title` | `text` | Tittel |
| `content` | `text` | Innhold |
| `created_at` | `timestamptz` | Når notatet ble laget |
| `updated_at` | `timestamptz` | Når notatet sist ble endret |
| `user_id` | `uuid` | Eieren, med referanse til `auth.users` (slettes sammen med brukeren) |

---

## 🗂️ Struktur

```
Note-app/
├── src/
│   ├── App.tsx                  # Innlogging, notatliste, søk og lagring
│   ├── components/
│   │   ├── NotesList.tsx        # Lista over notater med dato
│   │   └── NoteEditor.tsx       # Redigering av tittel og innhold
│   ├── lib/supabase.ts          # Supabase-klient og Note-type
│   └── main.tsx
├── supabase/migrations/         # SQL for tabell og sikkerhetsregler
├── public/                      # Ikoner og manifest for PWA
├── generate-icons.js            # Lager PNG-ikoner fra SVG
└── vite.config.ts               # Vite og PWA-oppsett
```

---

## 🛠️ Teknologi

| Teknologi | Brukes til |
|---|---|
| [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) | Brukergrensesnitt |
| [Supabase](https://supabase.com/) | Database (PostgreSQL), innlogging og Row Level Security |
| [Vite](https://vitejs.dev/) + [vite-plugin-pwa](https://vite-pwa-org.netlify.app/) | Bygging og PWA-støtte |
| [Tailwind CSS](https://tailwindcss.com/) | Styling |
| [Lucide](https://lucide.dev/) | Ikoner |

Prosjektet ble satt opp med [Bolt.new](https://bolt.new/), derfor `.bolt/`-mappa.

---

Laget av [Shahi Ftah](https://shahiftah.me).
