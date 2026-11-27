# Kivo

Kivo is a React, Vite, and Capacitor running app prototype.

## Run the app

```powershell
cd MeuAppCapacitor
npm install
npm run dev
```

## Build Android assets

```powershell
cd MeuAppCapacitor
npm run build
npx cap sync android
```

The generated Vite and Capacitor web assets are ignored by Git. Run the build and sync commands after cloning before launching the Android project.

## Race search providers

Copy `MeuAppCapacitor/.env.example` to `MeuAppCapacitor/.env.local` to configure Ticketmaster Discovery API or a normalized race-events aggregator. Without a provider, the app uses demo events.
