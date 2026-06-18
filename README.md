# THE YOT — Mobile App

A cross-platform (iOS / Android / Web) luxury hospitality app built with **Expo (React Native)** and **expo-router**, styled after the **"Stone & Silk"** editorial design system, backed by a **Spring Boot (Java) + PostgreSQL** REST/WebSocket API.

> This is a monorepo: the **mobile frontend** lives at the repo root (`src/`), and the **backend API** lives in [`backend/`](backend/README.md). The frontend currently runs on mock data in `src/data.ts`; point it at the backend by swapping those static exports for API calls (the UI won't need to change).

## Repository layout

```
.            # Expo (React Native) mobile frontend
backend/     # Spring Boot API (Auth, Orders, VIP, Nightclub, Payments, Safety)
```

## Screens

| Screen | Route | Description |
| --- | --- | --- |
| Home | `src/app/index.tsx` | "A Legacy of Grounded Elegance" — hero, cellar feature, curated environments |
| Dining | `src/app/menu.tsx` | "Curated Culinary Heritage" — beginnings, principal dishes, selected vintages |
| VIP | `src/app/vip.tsx` | VIP Table Booking — interactive floor plan, reservation summary |
| Scan | `src/app/scanner.tsx` | Security Scanner — club-pass viewfinder + recent scans |
| Safety | `src/app/safety.tsx` | Safety & Assistance — discreet signal + support options |
| Profile | `src/app/profile.tsx` | Profile & Settings — membership, preferences, privacy |

## Project structure

```
src/
  app/            # expo-router file-based routes (one file per tab)
  components/
    ui.tsx        # shared primitives (TopBar, Display, Card, buttons, RemoteImage…)
    tab-bar.tsx   # custom bottom tab bar
  data.ts         # mock content + remote image URLs (swap for API later)
  theme.ts        # Stone & Silk palette, fonts, spacing, radii
```

## Design system (`src/theme.ts`)

- **Palette:** warm stone canvas, charcoal ink, sage + clay + brass accents.
- **Type:** Playfair Display (display), Cormorant Garamond (serif body), Inter (UI labels) — loaded via `@expo-google-fonts/*`.

## Getting started

### Mobile app

```bash
npm install      # install dependencies
npm run web      # preview in the browser
npm run android  # run on Android emulator / device
npm run ios      # run on iOS simulator (macOS)
```

The dev server (`npx expo start`) prints a QR code you can scan with **Expo Go** to run on a physical device.

### Backend API

```bash
cd backend
mvn spring-boot:run    # starts at http://localhost:8090/api
```

Swagger UI: http://localhost:8090/api/swagger-ui.html

Demo login: `juliana@theyot.com` / `Password123!`

For PostgreSQL setup, endpoint reference, WebSocket topics, and staff accounts, see [`backend/README.md`](backend/README.md).
