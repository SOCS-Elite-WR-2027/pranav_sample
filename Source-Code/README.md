# ClockWise Kids (`Source-Code/`)

Complete, offline-first educational Android app source built with **React**, **Vite**, **Tailwind CSS**, **Lucide React**, and **Capacitor**.

---

## Name of the App

- **App Name:** ClockWise Kids
- **Package ID:** `com.clockwisekids.app`
- **Target:** Android mobile phones (offline-first, `localStorage` persistence)

---

## Parameters

| Parameter | Value |
|---|---|
| **App Display Name** | `ClockWise Kids` |
| **Package ID** | `com.clockwisekids.app` |
| **Version** | `1.0` (`versionCode 1`) |
| **Min / Compile / Target SDK** | API `23` / `35` / `35` |
| **Build Tools / Gradle / JDK** | `36.0.0` / `8.11.1-bin` / Temurin JDK `21.0.13.1 LTS` |
| **Web Output Directory** | `dist/` (copied into `android/app/src/main/assets/public/`) |
| **Persistence Key** | `clockwise_kids_progress_v1` (`window.localStorage`) |
| **Screens** | 6 (`Home`, `Learn the Clock`, `Practice Time`, `Daily Routine`, `Time Challenge`, `Parent Dashboard`) |
| **Unit Tests** | `tests/timeLogic.test.mjs` (`npm run test:logic`) |
| **APK Outputs** | Debug: `android/app/build/outputs/apk/debug/app-debug.apk` (`7.46 MB`) · Release: `android/app/build/outputs/apk/release/app-release.apk` (`5.78 MB`) |

---

## Sequence of Coding

1. Configured project files (`package.json`, `vite.config.js`, `capacitor.config.json`, `index.html`, `public/favicon.svg`) and installed dependencies.
2. Implemented pure clock math (`src/utils/timeLogic.js`), `localStorage` helpers (`src/utils/storage.js`), and offline Web Audio chimes (`src/utils/sounds.js`).
3. Authored structured learning data in `src/constants/`: `lessons.js` (14 lessons), `routines.js` (Levels 1 & 2), `challenges.js` (Easy/Medium/Hard generator), and `badges.js` (4 unlockable badges).
4. Added unit tests in `tests/timeLogic.test.mjs` to verify angles, snapping, elapsed time, unique quiz choices, and required routine pairs.
5. Created pastel styles & animations (`src/index.css`) and reusable components (`ClockMascot.jsx`, `AnalogClock.jsx`, `BottomNav.jsx`, `PageHeader.jsx`, `ConfettiBurst.jsx`, `BadgeCard.jsx`, `ProgressBar.jsx`).
6. Built all 6 screens in `src/screens/` and connected routing, back-button history, badge notifications, and Capacitor native UI in `src/App.jsx` and `src/main.jsx`.
7. Generated launcher icon (`assets/icon.png`), Android mipmaps, and splash screens, then synced with `npx cap sync android`.
8. Configured `buildToolsVersion "36.0.0"`, Gradle `8.11.1-bin`, JDK 21, and release signing via gitignored `android/keystore.properties` + `android/clockwise-release.jks`.
9. Built and verified both `app-debug.apk` and signed `app-release.apk` (also copied to `../apk/ClockWiseKids-1.0.0-release.apk`).

---

## Technical Aspects

- **Frontend Stack:** React `19`, Vite `6`, Tailwind CSS `4`, Lucide React icons, bundled offline fonts (`@fontsource/fredoka`, `@fontsource/nunito`).
- **Touch Analogue Clock:** SVG pointer-capture dragging (`touch-action: none`) with continuous hour-hand interpolation (`h * 30 + m * 0.5`), 12 o'clock rollover, tap-to-jump fallback, and fine `-`/`+` nudgers.
- **Offline-First & Zero Backend:** 59 bundled assets (`26` `.woff2` fonts, inline SVGs, Web Audio API sounds, HTML5 Canvas confetti) plus `localStorage` persistence.
- **Android Integration:** Capacitor `7` with `@capacitor/status-bar` (`#4AA8FF`) and `@capacitor/splash-screen` (`#BCE4FF`), portrait/landscape splash assets, and adaptive launcher icons.
- **Security:** `clockwise-release.jks`, `keystore.properties`, and `local.properties` are excluded via `.gitignore` and never committed to Git.

---

## Commands

```powershell
npm install
npm run test:logic     # verify clock math, challenges, and routine items
npm run dev            # local preview
npm run build          # production build -> dist/
npx cap sync android   # sync dist/ into android/
```

## Build APKs (Windows)

```powershell
cd android
$env:JAVA_HOME = "C:\Users\Pranav\.jdks\temurin-21"
.\gradlew.bat assembleDebug    # -> app\build\outputs\apk\debug\app-debug.apk
.\gradlew.bat assembleRelease  # -> app\build\outputs\apk\release\app-release.apk (signed)
```
