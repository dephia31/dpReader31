<p align="center">
  <img src="web/assets/dpreader-logo-red-studio.png" width="220" alt="dpReader">
</p>

<p align="center">
  <strong>English</strong> · <a href="README.vi.md">Tiếng Việt</a>
</p>

<h1 align="center">dpReader — Reading reinvented, flashed straight from your browser</h1>

<p align="center">
  Open-source EPUB &amp; TXT firmware engineered for <strong>Metalio 4.7</strong> (<code>ESP32-S31</code>, 16 MB flash): crisp <strong>dpMetal</strong> text rendering, <strong>Lua 5.4 dpStore</strong> mini-apps, offline <strong>dpVTTS</strong> neural speech, an in-book <strong>AI Assistant</strong>, and multi-tier battery optimization.
</p>

<p align="center">
  <a href="https://dpreader.pages.dev/?lang=en"><img src="https://img.shields.io/badge/Web%20Flash-Install%20from%20Browser-D52843?style=for-the-badge&amp;logo=googlechrome&amp;logoColor=white" alt="Open dpReader Web Flash"></a>
  <a href="https://github.com/dephia31/dpReader31/releases/tag/v2.0.7-vn"><img src="https://img.shields.io/badge/dpReader-2.0.7-14131c?style=for-the-badge&amp;logo=github" alt="dpReader 2.0.7"></a>
  <a href="https://dpreader.pages.dev/voices.html?lang=en"><img src="https://img.shields.io/badge/Voices%20%26%20AI-Setup%20Guide-2b2636?style=for-the-badge" alt="dpVTTS Voices & AI Setup Guide"></a>
</p>

| Pillar | Highlight |
| :--- | :--- |
| **dpMetal + PIE SIMD** | Crisp 4-level ink (`dpMetal spBold` default) & smooth water-wave page turns on Core 1 |
| **Offline dpVTTS & Bluetooth** | 4 Vietnamese & bilingual neural voices (`0.9x`–`1.75x`) & screen-off Pocket Listen mode (Plus) |
| **dpStore Mini-Apps (Lua 5.4)** | Readest Cloud 2-way sync, offline Vietnamese Lunar Calendar & 0 B RAM release on exit |
| **Deep Power Optimization** | 40 MHz DFS idle clock, USB PHY suspend on battery, Light Sleep → Deep Sleep → Scheduled Off |

---

## Multiple Home Styles Built for E-Ink

Switch instantly anytime under **Settings → Personalization → Theme** — from the atmospheric **Shadow Home** (default on Standard & Plus) to distraction-free **I Love Book**:

| Shadow · Window (Default) | Shadow · Afternoon Sun | Journal |
| :---: | :---: | :---: |
| <img src="web/assets/home-shadow-window.webp" width="210" alt="Shadow Home · Window Light (Default)"> | <img src="web/assets/home-shadow-sunset.webp" width="210" alt="Shadow Home · Afternoon Sun"> | <img src="web/assets/home-journal.webp" width="210" alt="Journal Home"> |
| PSRAM-cached static background, bilingual date header, recent books strip, and 4-tab dock. | Large reading percentage, finished book counter (`>= 99.99%`), and your status quote block. | Date badge, high-contrast Continue Reading card, 4 quick utility slots, and floating pill dock. |

| Full Dashboard | New Home | I Love Book |
| :---: | :---: | :---: |
| <img src="web/assets/home-full.webp" width="210" alt="Full Home Dashboard"> | <img src="web/assets/home-new.webp" width="210" alt="New Home"> | <img src="web/assets/home-love-book.webp" width="210" alt="I Love Book"> |
| Continue Reading card, daily goal ring, 4 customizable shortcut slots (14 actions + pinned Mini-Apps). | Centered book cover, prominent Continue Reading pill, 7-day streak bar, and swipe-up quick menu. | Classic direct-to-reader layout, lightweight folder browser, no heavy shelf chrome, 2-button dock. |

---

## Complete Firmware Capabilities (7 Pillars)

### 01 · Display & Reader Engine (`dpMetal`)

<p align="center">
  <img src="web/assets/feature-reader-dpmetal.webp" width="240" alt="dpMetal Reader with Woodcut Border">
</p>

Dual-core E-Ink pipeline using **Core 1 RISC-V PIE SIMD** acceleration for fast, crisp page turns without constant full-screen flashes on the 4.7" 1216×684 panel, backed by a 4-slot SD layout cache and PSRAM next-chapter pre-layout:

- **5 Text Rendering Modes**: `dpMetal spBold` (default), `dpMetal Bold`, `dpMetal DarkS`, `dpMetal White` (16-level grayscale AA), and Pure Monochrome (1-bit).
- **Water-Wave Turns & Night Mode**: Fast Wave, Silk Wave, plus dedicated Night Mode eliminating 6-page white flashes.
- **27 Page Borders & 4 Reading Guides**: 11 vector + 16 full-bleed woodcut borders, 4 line guides, independent inner margins, and automatic frontlight-adaptive emboldening.
- **360° Rotation & Smart Headings**: Rotate `0°`/`90°`/`180°`/`270°` (button or two-finger twist), smart centered chapter title split, and instant EPUB/TXT chapter pre-layout.

### 02 · Bookshelf, Notes & Reading Stats

<p align="center">
  <img src="web/assets/feature-library.webp" width="220" alt="dpReader Bookshelf">
  <img src="web/assets/feature-stats.webp" width="220" alt="dpReader Reading Statistics">
</p>

Bookshelf scans once and caches covers and progress in PSRAM — zero background battery drain while browsing your library:

- **4 Shelf Styles & Completed Badges**: Large Cover, Grid, List, and Compact views; books `>= 99.99%` automatically show the **Completed** badge synced with Readest.
- **Smart Organization**: Filter by Author, Folder, Favorites, live Search, or Bulk Manage (clear progress, remove from shelf, delete files).
- **Long-Press Notes & Offline Dictionary**: Highlight text, add notes, open inline footnotes, search full book (accented & accent-insensitive Vietnamese), and look up **StarDict** dictionaries offline.
- **Reading Goals & Streak Matrix**: Daily reading goal (`5–180 min`), monthly streak calendar, and 7-day / 30-day reading time charts.

### 03 · `dpStore` Mini-Apps (`Lua 5.4`)

<p align="center">
  <img src="web/assets/feature-dpstore.webp" width="220" alt="dpStore Readest Sync">
  <img src="web/assets/feature-lunar.webp" width="220" alt="Vietnamese Lunar Calendar Mini-App">
</p>

Mini-apps run strictly inside a **512 KiB PSRAM sandbox** and release 100% of memory and network resources the moment you exit:

- **Readest Sync (`v1.0.10`)**: 1-tap QR pairing for Session + CrossPoint KOSync, browse cloud EPUBs, download straight to microSD, and 2-way sync reading progress & **Completed** status.
- **Vietnamese Lunar Calendar**: 100% offline astronomical calculation (UTC+7) with Can Chi, 24 solar terms, Auspicious Hours, and interactive month grid.
- **Pin & Online Catalog**: Pin any mini-app directly to Home shortcut slots and install verified SHA-256 updates online.

### 04 · Plus Edition · Offline `dpVTTS` & Bluetooth Audio

<p align="center">
  <img src="web/assets/feature-tts-pocket.webp" width="240" alt="Offline dpVTTS Reader and Pocket Listen Mode">
</p>

Quantized int8 VITS speech synthesis running directly in PSRAM with RISC-V PIE acceleration — natural Vietnamese & English reading anywhere with zero internet:

- **4 Neural Voice Packs**: Female Vietnamese & bilingual Vietnamese–English (`M`/`S` sizes), adjustable speed `0.9x`–`1.75x`, sleep timer, and soft volume limiter.
- **Paragraph Tracking & Docked Player**: Smoothly underlines the spoken paragraph, hides footer clutter, and auto-advances across chapters.
- **Pocket Listen Mode**: Turns off the frontlight and locks touch wake to only the Unlock button region to eliminate accidental pocket taps.
- **Speaker or Bluetooth Headphones**: Switch cleanly between built-in speaker and BT headphones with automatic 5-minute idle disconnect.

### 05 · AI Assistant & Push-to-Talk Voice

<p align="center">
  <img src="web/assets/feature-ai-notes.webp" width="240" alt="AI Assistant and Push-to-Talk">
</p>

Completely **OFF by default** (`0 RAM`, `0 battery`). When enabled, Wi-Fi stays off until needed and closes immediately on exit or lock:

- **5 AI Providers & Presets**: Gemini Native (with optional Google Search Grounding), Groq, OpenRouter, OpenAI, and local Ollama LAN — each keeping its own saved API key.
- **In-Book Lookup & Vocab Log**: Long-press any passage to Explain, Translate to Vietnamese, Learn Vocabulary (IPA + example), or Summarize, and save to `ai-vocab.txt`.
- **Spoiler-Free Story Catch-Up**: Builds a multi-chapter snapshot strictly up to your exact current page so AI never spoils upcoming chapters.
- **Voice Push-to-Talk (Plus Edition)**: Hold the side AI key (`GPIO61`) or tap Speak to ask by voice and hear answers read aloud via `dpVTTS`.

### 06 · Quick Settings, Controls & Deep Battery

<p align="center">
  <img src="web/assets/feature-quick-sync.webp" width="240" alt="Quick Settings and Dual-Tone Frontlight">
</p>

- **Quick Settings & Daily Light Schedule**: Swipe down from the top edge for 10 quick toggles, separate Cold/Warm sliders, 3 presets, and automatic daily frontlight schedules.
- **BLE Remotes & Custom Controls**: Pair Bluetooth page turners with key learning and 3-phase pointer deduplication; customize 7 hardware keys, 5 reading gestures, and AI Action Menu.
- **6 Cover-Collage Lock Screens**: Display 6 creative collage layouts (including Asymmetric Collage) or Pure Full Cover in 16-level grayscale while locked.
- **Multi-Tier Power Saving**: Idle drops CPU to 40 MHz DFS, suspends USB PHY on battery, escalates Light Sleep → Deep Sleep → Scheduled Power-Off, and backs up config separately from progress.

### 07 · Transfer, Sync & Over-the-Air Updates

- **Wi-Fi LAN & Direct Hotspot**: Send books, fonts, or voices wirelessly from phone or laptop via `dpreader.local` or direct QR hotspot.
- **USB Mass Storage**: Switch directly into USB disk mode on-device to mount the microSD card on macOS, Windows, or Linux.
- **OPDS & KOSync 2-Way**: Browse Calibre-Web OPDS catalogs directly on the e-reader and sync KOReader progress with conflict protection.
- **Wi-Fi OTA & Online Fonts**: Check and install official Standard/Plus updates or browse online Vietnamese fonts directly on the device.

---

## Standard vs Plus

Both editions share the exact same **dpMetal** reading engine, **Shadow Home**, **dpStore** mini-apps, text **AI Assistant**, and deep battery optimizations. **Plus** (default on Web Flash) unlocks audio hardware & voice features:

| Feature | Standard (`-vn`) | Plus (`-plus-vn`) — *Default* |
| :--- | :---: | :---: |
| `dpMetal` + Core 1 PIE SIMD text rendering | ✓ | ✓ |
| All Home styles (Shadow, Journal, Full, New, Love Book) & 4 Shelf styles | ✓ | ✓ |
| `dpStore` Mini-Apps (Readest Sync, Lunar Calendar) | ✓ | ✓ |
| Text AI Assistant, StarDict, KOSync, OPDS, BLE Remotes | ✓ | ✓ |
| Offline `dpVTTS` neural reading (4 VI & VI-EN voices) + Pocket Listen | — | ✓ |
| Bluetooth headphone audio + Push-to-Talk Voice AI (`GPIO61`) | — | ✓ |

---

## Offline Voices Pack & AI Setup Guide

Download all 4 natural offline Vietnamese & Vietnamese–English `.vtts` voice models (or individual files + `lex_en.bin`) and follow the step-by-step guide to install voices or configure your AI API key:

- **[Open Voices Pack & AI Setup Guide →](https://dpreader.pages.dev/voices.html?lang=en)**
- **[Download Full Voices Pack (`dpReader-voices-vtts.zip` · 7.5 MB)](https://dpreader.pages.dev/voices/dpReader-voices-vtts.zip)**

---

## Install or Update in 3 Steps

1. **Back up settings to microSD** (`Settings → Backup & Restore`) if you are performing a clean install.
2. **Open [dpReader Web Flash](https://dpreader.pages.dev/?lang=en)** in Chrome, Edge, Opera, or Brave, connect your Metalio 4.7 via a USB-C data cable, and click **Connect Device** (if needed, hold **AI + Power** for 3–5s to enter BOOT mode).
3. **Choose Edition & Mode**:
   - **Plus** is selected by default (or choose **Standard**).
   - **Application update**: For devices already running dpReader `1.4.2` or later (`256 KiB NVS`). Keeps your settings and data.
   - **Full install**: 16 MB clean image for devices on `1.4.1` or earlier, other firmware, or recovery. Erases internal storage and preserves the microSD card.

Offline desktop USB bundles & guides:
- **[Plus USB Bundle (`2.0.7-plus-vn`)](releases/plus/dpReader-metalio47-2.0.7-plus-vn-USB.zip)** · **[Standard USB Bundle (`2.0.7-vn`)](releases/standard/dpReader-metalio47-2.0.7-vn-USB.zip)**
- **[Backup & Restore Guide (VI)](docs/BACKUP_AND_RESTORE.md)** · **[Detailed Installation Guide (VI)](docs/CAI_DAT.md)**

---

## Latest Release: dpReader 2.0.7

- **Sharper Quick Settings, balanced Shadow Home & accurate book fonts**: Crisper, slightly larger Quick Settings text; softened bold weight on Shadow Home; fixes variable fonts (such as Merriweather) rendering thinner than expected.
- **Night Mode & 270° landscape touch fixes**: Fixes Night Mode rendering on the lower half of the screen, Quick Settings touch alignment in 270° landscape, recent-book cover updates, and minute-by-minute Home clock refresh.
- **Smoother reading, AI Voice & Readest Sync**: Faster auto-generated covers, cleaner special-character handling, more responsive `dpVTTS` on Plus, and multi-page Readest library sync.
- **Bluetooth stability, battery life & data safety**: More reliable Bluetooth page-turners and Bluetooth audio (Plus), smoother wake-up, better standby battery life, and safer settings/backup/Wi-Fi Transfer/dpStore/OTA handling.

See the full release history in **[releases/RELEASE_NOTES.md](releases/RELEASE_NOTES.md)** and **[GitHub Releases (`v2.0.7-vn`)](https://github.com/dephia31/dpReader31/releases/tag/v2.0.7-vn)**.

---

## Support & Feedback

- Enjoying dpReader? Support **Mận Quý** with a **[5-star Google Review ↗](https://search.google.com/local/writereview?placeid=ChIJnxRLntTRcDERSv9tI4pc_EQ)** or visit the **[Mận Quý Facebook Page ↗](https://www.facebook.com/nemmanquy)**.
- Found a bug or have a suggestion? **[Send Feedback & Attach Device Logs →](https://dpreader.pages.dev/?lang=en#feedback)**
- **[License (Apache-2.0)](LICENSE)** · **[Third-Party Notices](THIRD_PARTY_NOTICES.md)**
