# Field Mapper

Een Next.js applicatie voor het mappen en synchroniseren van data tabellen tussen verschillende systemen.

## Features

- ✅ Table mapping tussen twee systemen
- ✅ Field mapping binnen elke tabel
- ✅ Voeg tabellen toe of verwijder ze
- ✅ Sync richting controles (links, rechts, beide)
- ✅ Automatisch mappen op naam
- ✅ Modern en responsive UI

## Installatie

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in je browser.

## Build

```bash
npm run build
npm start
```

## Structuur

- `app/` - Next.js App Router bestanden
- `components/` - React componenten
  - `Sidebar.tsx` - Navigatie sidebar
  - `MapTables.tsx` - Hoofdcomponent voor table mapping
  - `TableMapping.tsx` - Individuele table mapping component
  - `FieldMapping.tsx` - Field mapping binnen een tabel

## Technologieën

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Heroicons

