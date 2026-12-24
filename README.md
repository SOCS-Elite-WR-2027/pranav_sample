# ClockWise Kids

An offline-first, child-friendly Android educational app designed to help young children learn how to read analogue clocks, understand hours/half-hours/minutes, match daily routines with time, solve elapsed-time problems, and let parents track progress.

---

## 1. Name of the App

- **App Name:** ClockWise Kids
- **Repository:** `pranav_sample` (`https://github.com/SOCS-Elite-WR-2027/pranav_sample.git`)
- **Mascot:** Friendly animated cartoon clock character ("Ticky")
- **Tagline:** *"Hello, Little Time Explorer! Let's learn to tell time!"*

---

## 2. Parameters

| Parameter | Value |
|---|---|
| **App Display Name** | `ClockWise Kids` |
| **Android Package ID** | `com.clockwisekids.app` |
| **Version Name / Code** | `1.0` (`versionCode 1`) |
| **Target Platform** | Android mobile phones (portrait & landscape splash support) |
| **Min SDK** | API `23` (Android 6.0 Marshmallow) |
| **Compile / Target SDK** | API `35` (Android 15) |
| **Android Build Tools** | `36.0.0` |
| **Gradle Wrapper** | `8.11.1-bin` |
| **Java / JDK** | Eclipse Temurin OpenJDK `21.0.13.1 LTS` |
| **Launch Activity** | `com.clockwisekids.app.MainActivity` |
| **Signed Release APK** | `apk/ClockWiseKids-1.0.0-release.apk` (`5.78 MB` / `6,064,512` bytes) |
| **Release APK SHA-256** | `A8E8647E8EAA2460DDA5013D04D654BFB2F581F7D9EDA8672ECE19B3D6555F6A` |
| **APK Signing Schemes** | JAR `v1`: `true`, APK Signature Scheme `v2`: `true` (RSA 2048-bit) |
| **Debug APK (local build)** | `Source-Code/android/app/build/outputs/apk/debug/app-debug.apk` (`7.46 MB` / `7,825,854` bytes) |
| **Offline Mode** | 100% offline — zero external APIs, CDN fonts, or backend servers |
| **Data Persistence** | Browser/WebView `localStorage` (`clockwise_kids_progress_v1`) |
| **Main Screens** | 6 screens: Home, Learn the Clock, Practice Time, Daily Routine, Time Challenge, Parent Dashboard |
| **Learning Content** | 14 lessons (Topics A–D), 13 routine cards (2 levels), 21 quiz questions (3 levels), 4 badges |

---

## 3. Sequence of Coding

1. **Repository Audit & Environment Setup**
   - Audited `Source-Code/`, `apk/`, `assets/`, `setup/`, and agent wiring (`opencode.json`, `setup/AGENTS.md`, `setup/COMMIT_COMMAND.md`, `SKILL.md`).
   - Configured `Python 3.14.5`, `Flutter 3.50.4`, Android SDK `cmdline-tools`, `platform-tools` (`adb`), `ANDROID_HOME`, and `ANDROID_SDK_ROOT`.
   - Linked `origin` to `https://github.com/SOCS-Elite-WR-2027/pranav_sample.git` (keeping `Common-Template.git` as `template`) and merged the initial commit (`36030c9` + changelog `e347de7`).
2. **Project Scaffolding (`Source-Code/`)**
   - Created `package.json`, `vite.config.js` (with `base: './'` and `@tailwindcss/vite`), `capacitor.config.json`, `index.html`, and `public/favicon.svg`.
   - Installed React 19, Vite 6, Tailwind CSS 4, Lucide React, Capacitor 7 plugins (`@capacitor/core`, `@capacitor/android`, `@capacitor/cli`, `@capacitor/splash-screen`, `@capacitor/status-bar`), and offline Fontsource packages (`Fredoka` & `Nunito`).
3. **Pure Logic Utilities & Persistence (`src/utils/`)**
   - `timeLogic.js` — 12-hour normalization, formatting, exact hour/minute hand angles, pointer-to-angle conversion, snapping, circular time matching, minute addition, elapsed time, and human-friendly duration labels.
   - `storage.js` — `localStorage` load/save/reset, topic stats, activity log capping (20 items), overall progress percentage formula, and relative timestamps.
   - `sounds.js` — Offline Web Audio API tone synthesizer (tap, correct chime, gentle wrong buzz, fanfare).
4. **Educational Content & Rewards (`src/constants/`)**
   - `lessons.js` — 14 interactive lessons across A. Understanding the Clock, B. Full Hours (1:00–6:00), C. Half-Hours (1:30–4:30), and D. Minutes (5-minute intervals & reading any minute).
   - `routines.js` — Level 1 (all 7 required daily routines from Wake Up `7:00 AM` to Sleep `9:00 PM`) and Level 2 (6 half-hour helpers).
   - `challenges.js` — 3 difficulty levels (`easy`, `medium`, `hard`) generating 7 mathematically verified multiple-choice questions per level with unique options and explanations.
   - `badges.js` — 4 unlockable badges (`Time Beginner`, `Clock Explorer`, `Time Champion`, `Master of Minutes`) and automatic badge evaluation.
5. **Logic Verification (`tests/timeLogic.test.mjs`)**
   - Added Node assert tests covering clock angles, pointer snapping, formatting, elapsed time, unique quiz options, required routine pairs, and lesson coverage (`npm run test:logic`).
6. **Styling & Reusable Components (`src/index.css`, `src/components/`)**
   - Defined pastel Material-inspired tokens, rounded tactile card styles, safe-area padding helpers, touch-action locks, and keyframe animations.
   - Built `ClockMascot.jsx`, `AnalogClock.jsx` (smooth SVG touch-draggable hour/minute hands), `BottomNav.jsx`, `PageHeader.jsx`, `ConfettiBurst.jsx`, `BadgeCard.jsx`, and `ProgressBar.jsx`.
7. **Application Screens & State Shell (`src/screens/`, `src/App.jsx`, `src/main.jsx`)**
   - Built `HomeScreen.jsx`, `LearnClockScreen.jsx`, `PracticeClockScreen.jsx`, `DailyRoutineScreen.jsx`, `TimeChallengeScreen.jsx`, and `ParentDashboardScreen.jsx`.
   - Wired history-based back navigation (`pushState` / `popstate`), automatic `localStorage` saving, badge unlock toasts, confetti bursts, and Capacitor `StatusBar` / `SplashScreen` initialization.
8. **Branding, Assets & Native Android Project**
   - Generated a 1024×1024 cartoon clock mascot icon (`Source-Code/assets/icon.png`) and resized it into Android mipmap launcher icons, adaptive foregrounds, and portrait/landscape splash screens.
   - Ran `npm run build` and `npx cap add android` / `npx cap sync android`.
   - Configured `colors.xml`, `styles.xml`, `ic_launcher_background.xml`, and `local.properties`.
9. **Build Fixes, Signing & APK Verification**
   - Installed portable Eclipse Temurin JDK 21 (`C:\Users\Pranav\.jdks\temurin-21`) required by Capacitor 7 Android.
   - Switched `gradle-wrapper.properties` to `gradle-8.11.1-bin.zip` with a 60s timeout and pinned `buildToolsVersion "36.0.0"` in Gradle scripts.
   - Verified debug APK (`gradlew.bat assembleDebug`, `7.46 MB`).
   - Generated a gitignored RSA 2048-bit release keystore (`clockwise-release.jks` + `keystore.properties`), wired `signingConfigs.release` in `android/app/build.gradle`, built `gradlew.bat assembleRelease`, copied to `apk/ClockWiseKids-1.0.0-release.apk` (`5.78 MB`), and verified signature with `apksigner verify`.
10. **Source Control & Changelog Progression**
    - Added `.gitignore` protections for secrets and build artifacts (`*.jks`, `keystore.properties`, `local.properties`, `node_modules/`, `dist/`, `android/app/build/`).
    - Committed app source and signed APK (`6f8808d`) plus progression changelog (`01852c0`) and pushed to `origin/main`.

---

## 4. Technical Aspects

### Technology Stack

| Layer | Technology |
|---|---|
| **UI Framework** | React `^19.1.0` & React DOM `^19.1.0` (JavaScript / JSX) |
| **Build Tool** | Vite `^6.3.5` (compiled with `v6.4.6`) |
| **Styling** | Tailwind CSS `^4.1.7` (`@tailwindcss/vite`) |
| **Icons** | Lucide React `^0.511.0` |
| **Fonts (Offline)** | `@fontsource/fredoka` & `@fontsource/nunito` (`26` bundled `.woff2` files) |
| **Native Wrapper** | Capacitor `^7.4.3` (`@capacitor/core`, `@capacitor/android`, `@capacitor/cli`) |
| **Native Plugins** | `@capacitor/splash-screen ^7.0.3`, `@capacitor/status-bar ^7.0.3` |
| **Audio & Effects** | Web Audio API synthesized chimes & HTML5 Canvas confetti (`ConfettiBurst.jsx`) |
| **Storage** | `window.localStorage` (`clockwise_kids_progress_v1`) |
| **Testing** | Node.js `assert/strict` unit test suite (`tests/timeLogic.test.mjs`) |

### Architecture & Key Engineering Details

- **Interactive Analogue Clock (`AnalogClock.jsx`):** Uses SVG coordinate mapping (`300×300` viewBox) with `setPointerCapture` for smooth drag tracking on Android touchscreens. Includes `touch-action: none` to prevent page scrolling while dragging hands, generous invisible hit zones for small fingers, continuous hour-hand movement (`hour * 30 + minute * 0.5`), automatic hour rollover when crossing 12 o'clock, tap-to-set fallback, and fine `-`/`+` buttons.
- **Offline-First Design:** All `59` web assets (JS, CSS, SVG mascot/clocks, `26` `.woff2` font files) are bundled inside the APK at `assets/public/`. Sound effects are synthesized at runtime via Web Audio API. No external HTTP calls, login flows, or backend servers are required.
- **Local Progress Schema (`storage.js`):** Persists `stars`, `completedLessons`, `completedRoutineLevels`, `completedChallengeLevels`, `bestChallengeScores`, `practiceSolved`, `totalQuestionsAttempted`, `correctAnswers`, `incorrectAnswers`, `unlockedBadges`, `topicStats` (6 topics), `recentActivities` (last 20), `soundEnabled`, and `lastUpdated`.
- **Android Configuration:** Package ID `com.clockwisekids.app`, status bar `#4AA8FF` (light text, non-overlay), white navigation bar, splash background `#BCE4FF`, safe-area inset utilities (`.pt-safe`, `.pb-safe`), and horizontal overflow protection (`overflow-x: hidden`).
- **Signing & Secret Hygiene:** Release signing uses `keystore.properties` (loaded only when present) pointing to `clockwise-release.jks`. Both files, along with `android/local.properties`, `node_modules/`, `dist/`, and Gradle build outputs, are excluded by `.gitignore` and never committed.
- **Certificate Details:** `CN=ClockWise Kids, OU=Education, O=ClockWise Kids, L=Coimbatore, ST=Tamil Nadu, C=IN` (SHA-256 cert digest: `80af45166b9d2918506ea7bf04991211ad6068bea35cda800ef696b9c7c3df70`).

### Folder Layout

```text
.
├── Source-Code/         # React + Vite + Tailwind + Capacitor Android project
│   ├── src/             # App.jsx, index.css, main.jsx, components/, constants/, screens/, utils/
│   ├── android/         # Native Gradle Android project (icons, splash screens, manifest)
│   ├── assets/icon.png  # 1024×1024 source launcher icon
│   ├── public/          # favicon.svg
│   └── tests/           # timeLogic.test.mjs
├── apk/                 # Verified signed release APK (ClockWiseKids-1.0.0-release.apk)
├── assets/              # Documentation screenshots folder
├── setup/               # Commit progression agent skill, AGENTS.md, keylogger template
├── CHANGELOG.md         # Commit-by-commit progression history
└── README.md            # Project documentation (this file)
```

### Quick Install & Build Commands

```powershell
# Install signed APK onto a USB-connected Android device
adb install -r apk\ClockWiseKids-1.0.0-release.apk

# Rebuild from Source-Code/
cd Source-Code
npm install
npm run test:logic
npm run build
npx cap sync android

# Build signed release APK (requires local keystore.properties + clockwise-release.jks)
cd android
$env:JAVA_HOME = "C:\Users\Pranav\.jdks\temurin-21"
.\gradlew.bat assembleRelease
```
