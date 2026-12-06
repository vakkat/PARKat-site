# PARKat Website

Official bilingual (`el` default / `en`) static website for the **PARKat** mobile application, hosted via GitHub Pages.

## About PARKat

PARKat is a research-based mobile application developed by Katerina Vakrinou, Ph.D. Candidate at the Department of Transportation Planning and Engineering, National Technical University of Athens (NTUA).

The app is available on **Android (Google Play)** and **iOS (App Store)** and collects mobility and parking-related data to study urban parking-search behavior.

## Key Flows Reflected on This Site

- **Automatic & manual trip recording:** Background car-trip detection (recommended) plus manual 4-phase recording.
- **Local-first Pending review:** Trips remain on the device under **Pending** («Εκκρεμείς») so participants can mark where parking search started, pick the final destination, answer 4 short post-trip questions, or delete non-car / passenger trips before upload.
- **Activity timeline & stats:** Route maps, personal cruising statistics, weekly recording streak, transparent PNG route sharing, and a **7-day post-upload edit/delete** window.
- **Anonymous Leaderboard:** Aggregate trip counts and cruising time under random `user_XXXXXX` IDs.
- **Privacy Policy (`2026-09-21`):** Covers in-app consent (`kConsentVersion = "2026-09-21"`), explicit non-health motion/activity disclosure (`ACTIVITY_RECOGNITION` / `CoreMotion`), Firebase/App Check security, Nominatim/Google Places destination lookup, and in-app + email data deletion.

## Website Structure

- `index.html` – Home page (with inline `I18N`)
- `download.html` & `download-i18n.js` – Android & iOS store links, permissions setup, and usage notes
- `guide.html` – User guide, app tabs overview, and FAQ (with inline `I18N`)
- `privacy.html` & `privacy-i18n.js` – Privacy Policy (Sections 1–8)
- `styles.css` – Shared dark theme aligned with the mobile app palette (`#070B18`, `#0B1020`, `#6D35E8`, `#3E63F6`)
- `app.js` – Language toggle (`el` / `en`), `<html lang>` syncing, and `localStorage` persistence (`parkat_lang`)
- `PARKat.png` – App icon & favicon
- `GetItOnGooglePlay_Badge_Web_color_Greek.svg`, `GetItOnGooglePlay_Badge_Web_color_English.svg` – Google Play badges
- `DownloadOnAppStore_Badge_EL.svg`, `DownloadOnAppStore_Badge_EN.svg` – Apple App Store badges

## Deployment

This website is deployed as a static site using **GitHub Pages**.
