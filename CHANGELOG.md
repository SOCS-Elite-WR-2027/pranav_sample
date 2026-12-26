# Changelog

All notable commit-by-commit progressions for this project are documented in this file (most recent first).

---

## [845f972] - 2026-12-26 14:02:36 IST

- **Progression**: `23607e1` --> `3e55404` --> `845f972`
- **Old Commit Hash**: `23607e1` (changelog commit: `3e55404`)
- **New Commit Hash**: `845f972`
- **Timestamp (IST)**: `2026-12-26 14:02:36 IST`
- **Commit Message**: `chore(logs): add sanitized keylogger session logs and summary`

### Progression Summary
Sanitized all four Windows keylogger session logs from 2026-12-24 and force-added them to setup/keylogger/Windows/logs/.
Redacted sign-in email, plaintext password, Settings numeric input, WhatsApp activity, Quick Settings, Lock Screen entries, and stripped binary/null bytes.
Added setup/keylogger/Windows/SESSION_LOGS_SUMMARY.md indexing every session window and its KEPT/REDACTED status while keeping root .gitignore (*.log) intact.

### Keylogger Report
Verified all four sanitized session logs (12-32-53, 13-02-48, 14-02-15, and 15-01-28) against commit 845f972.
Automated secret scan confirmed zero emails, passwords, PINs, null bytes, or unredacted personal window contents remain.
The retained VS Code, Chrome, Edge, and File Explorer entries accurately record the ClockWise Kids setup, build, APK, and README work.

---

## [23607e1] - 2026-12-24 15:18:39 IST

- **Progression**: `6f8808d` --> `01852c0` --> `23607e1`
- **Old Commit Hash**: `6f8808d` (changelog commit: `01852c0`)
- **New Commit Hash**: `23607e1`
- **Timestamp (IST)**: `2026-12-24 15:18:39 IST`
- **Commit Message**: `docs(readme): add app name, parameters, sequence of coding, and technical aspects`

### Progression Summary
Updated root README.md, Source-Code/README.md, and apk/README.md with complete ClockWise Kids documentation.
Added structured sections for Name of the App, Parameters, Sequence of Coding, and Technical Aspects.
Replaced outdated Flutter references in apk/README.md with the verified signed Capacitor release APK details and install commands.

### Keylogger Report
Latest session log setup/keylogger/Windows/logs/2026-12-24__15-01-28.log (0.1 KB) was checked against commit 23607e1.
setup/keylogger/Windows/check.ps1 reported the log as idle (last keystroke 896s ago).
The commit updates the three project README files with app metadata, build sequence, and technical specifications.

---

## [6f8808d] - 2026-12-24 14:30:02 IST

- **Progression**: `36030c9` --> `e347de7` --> `6f8808d`
- **Old Commit Hash**: `36030c9` (changelog commit: `e347de7`)
- **New Commit Hash**: `6f8808d`
- **Timestamp (IST)**: `2026-12-24 14:30:02 IST`
- **Commit Message**: `feat(app): build ClockWise Kids React + Capacitor Android app and signed APK`

### Progression Summary
Built the complete ClockWise Kids offline educational app (com.clockwisekids.app) with React 19, Vite, Tailwind CSS, Lucide icons, and Capacitor 7 Android.
Implemented Home, Learn the Clock (14 lessons), interactive touch-draggable Practice Clock, Daily Routine matching game, 3-level Time Challenge, Parent Dashboard, badges, confetti, and localStorage persistence.
Configured custom app icons, splash screens, JDK 21 + build-tools 36.0.0, verified debug APK (7.46 MB), and built/verified signed release APK copied to apk/ClockWiseKids-1.0.0-release.apk (5.78 MB).
Kept release keystore, keystore.properties, android/local.properties, node_modules, dist, and build directories excluded from Git.

### Keylogger Report
Latest session log setup/keylogger/Windows/logs/2026-12-24__14-02-15.log (0.3 KB) was checked against commit 6f8808d.
setup/keylogger/Windows/check.ps1 reported the log as idle (last keystroke 580s ago before the build completed).
The primary commit and changelog update reflect the ClockWise Kids Android implementation and signed release APK built in this session.

---

## [36030c9] - 2026-12-24 12:51:22 IST

- **Progression**: `0bc95d4` --> `36030c9`
- **Old Commit Hash**: `0bc95d4`
- **New Commit Hash**: `36030c9`
- **Timestamp (IST)**: `2026-12-24 12:51:22 IST`
- **Commit Message**: `Merge remote-tracking branch 'origin/main'`

### Progression Summary
Configured origin to https://github.com/SOCS-Elite-WR-2027/pranav_sample.git and preserved Common-Template as the template remote.
Merged pranav_sample initial commit (0a5a0d2) with --allow-unrelated-histories so README.md now reads # pranav_sample while keeping all 20 template files.
Verified Flutter 3.50.4, Dart 3.14.4, Android SDK 36.0.0 with cmdline-tools, accepted Android licenses, Chrome, Python 3.14.5, and OpenCode v2.6.6.

### Keylogger Report
Latest session log setup/keylogger/Windows/logs/2026-12-24__12-32-53.log (726 bytes) was actively updated at 12:49:38 IST.
setup/keylogger/Windows/check.ps1 reported LOGGING yes alongside klog_main.exe (143.9 KB) present in the Windows keylogger folder.
Note: check.ps1 looks for klog.exe rather than klog_main.exe, so it printed BUILT no / RUNNING no while logging remained active.

---

## [a2b4a70] - 2026-12-10 23:51:22 IST

- **Progression**: `a46535e` --> `57bde24` --> `a2b4a70`
- **Old Commit Hash**: `a46535e`
- **New Commit Hash**: `a2b4a70`
- **Timestamp (IST)**: `2026-12-10 23:51:22 IST`
- **Commit Message**: `chore(template): single-copy agent layout and 5-step build prompt`

### Progression Summary
Removed the duplicate root .agents/, keylogger/ and .opencode/commands copies so setup/ is the single home for the agent.
Added a root opencode.json that registers the nested skill, loads setup/AGENTS.md and defines /commit from setup/COMMIT_COMMAND.md.
Renamed the app folder SRC/ to Source-Code/ and rewrote PROMPT.md as a five-step build plan with commit checkpoints, screenshots, APK and AAB output.
Deleted the 53.63 MB apk/app-release.apk artifact and repointed setup docs, SKILL.md and update_changelog.py to setup/ paths.

### Keylogger Report
setup/keylogger/Windows/logs/2026-12-10__22-20-26.log (6.8 KB) covers this session in VS Code on application-02.
It records the OpenCode chat asking which files matter, the request to stop duplicating the agent, and the SRC to Source-Code rename.
It also shows edits to PROMPT.md, README.md and COMMIT_COMMAND.md, plus typing /commit.
A newer log, 2026-12-10__23-00-00.log, is empty, and no root keylogger/ logs exist because that folder was removed.

---

## [a46535e] - 2026-12-10 22:34:40 IST

- **Progression**: `None (Initial Commit)` --> `a46535e`
- **Old Commit Hash**: `None (Initial Commit)`
- **New Commit Hash**: `a46535e`
- **Timestamp (IST)**: `2026-12-10 22:34:40 IST`
- **Commit Message**: `first commit on the opencode`

### Progression Summary
Added the commit-progression-changelog-builder skill and the /commit slash command.
Documented the mandatory two-commit changelog workflow in AGENTS.md and PROMPT.md.
Promoted the keylogger to keylogger/ with logs/.gitkeep tracked and binaries/logs ignored.
Captured the initial project template (docs, assets, APK) in the repository's first commit.

### Keylogger Report
keylogger/Windows/logs/ contains only .gitkeep; no promoted-keylogger .log exists for this session.
The active keylogger is klog_main.exe (pid 11636) running from setup/keylogger/Windows/, writing to setup logs.
Its newest log, 2026-12-10__22-20-26.log, records the VS Code edits and git add/commit typing behind this commit.
No root-path keylog matched this commit; start the promoted keylogger/Windows copy to populate that folder.

---
