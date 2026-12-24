# ClockWise Kids

Complete, offline-first educational Android app built with **React**, **Vite**, **Tailwind CSS**, **Lucide React**, and **Capacitor**.

- **App Name:** ClockWise Kids
- **Package ID:** `com.clockwisekids.app`
- **Target:** Android mobile phones (offline-first, `localStorage` persistence)

## Features

1. **Home Screen** — Friendly animated clock mascot ("Ticky"), welcome greeting, learning journey bar, and 5 colourful activity cards.
2. **Learn the Clock** — Interactive analogue clock teaching:
   - A. Understanding the clock (1–12, hour hand, minute hand)
   - B. Full hours (1:00 – 6:00)
   - C. Half-hours (1:30 – 4:30)
   - D. Understanding minutes (5-minute intervals & reading any minute time)
3. **Practice Time** — Smooth touch-draggable hour & minute hands, live digital display, Random Time, Reset, Check Answer, and encouraging feedback.
4. **Daily Routine Matching Game** — Level 1 (Wake Up 7:00 AM through Sleep 9:00 PM) + Level 2 (Half-hour helpers), supporting tap-to-match and drag-and-drop.
5. **Time Challenge** — Easy, Medium, and Hard levels with verified math, optional countdown timer, progress bar, explanations, and confetti results screen.
6. **Parent Dashboard** — Total lessons, attempts, accuracy, topic bar chart, 4 unlockable badges (`Time Beginner`, `Clock Explorer`, `Time Champion`, `Master of Minutes`), recent activity log, and Reset Progress with confirmation dialog.

## Commands

```powershell
npm install
npm run test:logic     # verify clock math, challenges, and routine items
npm run dev            # local preview
npm run build          # production build -> dist/
npx cap sync android   # sync dist/ into android/
```

## Build Debug APK (Windows)

```powershell
cd android
$env:JAVA_HOME = "C:\Users\Pranav\.jdks\temurin-21"
.\gradlew.bat assembleDebug
```

Output APK:

`android\app\build\outputs\apk\debug\app-debug.apk`
