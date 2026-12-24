# apk/ — ClockWise Kids Release APK

This folder holds the built, verified release APK for **ClockWise Kids** (`com.clockwisekids.app`).

---

## Name of the App

- **App Name:** ClockWise Kids
- **File:** `ClockWiseKids-1.0.0-release.apk`

## Parameters

| Parameter | Value |
|---|---|
| **Package ID** | `com.clockwisekids.app` |
| **Version** | `1.0` (`versionCode 1`) |
| **File Size** | `5.78 MB` (`6,064,512` bytes) |
| **SHA-256** | `A8E8647E8EAA2460DDA5013D04D654BFB2F581F7D9EDA8672ECE19B3D6555F6A` |
| **Min / Target SDK** | API `23` / API `35` |
| **Signature** | RSA 2048-bit (`v1` & `v2` verified via `apksigner`) |
| **Cert SHA-256 Digest** | `80af45166b9d2918506ea7bf04991211ad6068bea35cda800ef696b9c7c3df70` |

## Sequence of Coding & Build

1. Build React production bundle: `npm run build` in `Source-Code/`
2. Sync Capacitor Android project: `npx cap sync android`
3. Assemble signed release APK: `gradlew.bat assembleRelease` in `Source-Code/android/` (using JDK 21 & Build Tools `36.0.0`)
4. Copy `Source-Code/android/app/build/outputs/apk/release/app-release.apk` to `apk/ClockWiseKids-1.0.0-release.apk`
5. Verify signature with `apksigner verify --verbose --print-certs`

## Technical Aspects

- Built with Capacitor 7 + Gradle `8.11.1-bin` + Eclipse Temurin JDK `21.0.13.1 LTS`.
- Bundles `59` offline web assets including `26` `.woff2` font files (`Fredoka` & `Nunito`) inside `assets/public/`.
- Signed using a local RSA 2048-bit keystore (`Source-Code/android/clockwise-release.jks`) referenced via `Source-Code/android/keystore.properties` (both gitignored and never committed).

## Install on Android

```powershell
adb install -r apk\ClockWiseKids-1.0.0-release.apk
```

Or transfer `ClockWiseKids-1.0.0-release.apk` to an Android phone, allow **Install unknown apps** when prompted, and tap **Install**.
