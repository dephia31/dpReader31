<p align="center">
  <img src="web/assets/dpreader-logo-red-studio.png" width="220" alt="dpReader">
</p>

<p align="center">
  <strong>English</strong> · <a href="README.vi.md">Tiếng Việt</a>
</p>

<h1 align="center">dpReader — Reading reinvented, flashed straight from your browser</h1>

<p align="center">
  Open-source e-reader firmware engineered for <strong>Metalio 4.7</strong> (<code>ESP32-S31</code>, 16 MB flash): unified <strong>2.3.9</strong> build supporting <strong>EPUB, TXT, PRC, MOBI, AZW3, XTC &amp; XTCH</strong>, jet-black <strong>dpMetal Core &amp; Core Thin</strong> rendering, <strong>8 Lua 5.4 dpStore</strong> mini-apps, <strong>XiaoZhi AI</strong>, <strong>9 built-in UI languages</strong>, multilingual offline <strong>dpVTTS</strong> speech, and a full browser-based <strong>Web Studio</strong>.
</p>

<p align="center">
  <a href="https://dpreader.pages.dev/?lang=en"><img src="https://img.shields.io/badge/Web%20Flash-Install%20from%20Browser-D52843?style=for-the-badge&amp;logo=googlechrome&amp;logoColor=white" alt="Open dpReader Web Flash"></a>
  <a href="https://dpreader.pages.dev/releases/RELEASE_NOTES.md"><img src="https://img.shields.io/badge/dpReader-2.3.9%20Unified-14131c?style=for-the-badge&amp;logo=github" alt="dpReader 2.3.9"></a>
  <a href="https://dpreader.pages.dev/epub-tools?lang=en"><img src="https://img.shields.io/badge/Web%20Studio-EPUB%20%26%20Font%20Tools-3a3448?style=for-the-badge" alt="dpReader Web Studio"></a>
  <a href="https://dpreader.pages.dev/voices?lang=en"><img src="https://img.shields.io/badge/Voices%20%26%20AI-Setup%20Guide-2b2636?style=for-the-badge" alt="dpVTTS Voices & AI Setup Guide"></a>
</p>

<p align="center">
  <img src="web/assets/og-dpreader-en.png" width="840" alt="dpReader Firmware & E-Ink Web Studio">
</p>

| Pillar | Highlight |
| :--- | :--- |
| **dpMetal + PIE SIMD** | Jet-black blink-free `dpMetal Core` & `Core Thin` text on Core 1 with anti-speck paper & minimal floating reader dock |
| **8 `dpStore` Mini-Apps** | Lunar Calendar bloc, Google Drive, `dpPet` virtual pet, 5-game Hub, Readest Sync, TTS Reader, Language & Pet Stores |
| **XiaoZhi & Multi-AI** | 3-step QR pairing with native voice + book-aware answers; Gemini, Groq, OpenRouter, OpenAI & Ollama (`0 RAM` when off) |
| **9 Languages & Deep Power** | 9 built-in UI languages, 10+ offline TTS reading languages, 40 MHz DFS idle clock & accurate 100% fuel gauge |

---

## One Unified Firmware (`2.3.0+`)

Starting with **`2.3.0`**, dpReader merges the former *Standard* and *Plus* builds into **one streamlined unified firmware (`-vn`)**. Both older Standard and Plus devices upgrade seamlessly:

- **Smaller, faster core**: Keeps offline essentials built in while heavy extras (multilingual TTS voices, CJK/Thai fonts, and 15+ Kawaii companions) install on demand from **`dpStore`**.
- **Zero wasted memory**: Uninstalled mini-apps and disabled features use `0 B` RAM and zero background battery.
- **Built-in 9 UI languages**: Vietnamese, English, German, French, Portuguese (ready offline right away), plus Chinese, Japanese, Korean, and Thai with 1-tap font downloads stored in internal Flash.

---

## 6 E-Ink Home Styles & Interactive Companion

Switch instantly anytime under **Settings → Personalization → Theme** — from the atmospheric **Shadow Home** to expansive dockless layouts and distraction-free **I Love Book**:

| Shadow · Window (Default) | Shadow · Afternoon Sun | Journal |
| :---: | :---: | :---: |
| <img src="web/assets/home-shadow-window.webp" width="210" alt="Shadow Home · Window Light (Default)"> | <img src="web/assets/home-shadow-sunset.webp" width="210" alt="Shadow Home · Afternoon Sun"> | <img src="web/assets/home-journal.webp" width="210" alt="Journal Home"> |
| PSRAM-cached static background, bilingual date header, recent books strip, and 4-tab dock. | Large reading percentage, finished book counter (`>= 99.99%`), and your status quote block. | Date badge, high-contrast Continue Reading card, 4 quick utility slots, and floating pill dock. |

| Full Dashboard | New Home | I Love Book |
| :---: | :---: | :---: |
| <img src="web/assets/home-full.webp" width="210" alt="Full Home Dashboard"> | <img src="web/assets/home-new.webp" width="210" alt="New Home"> | <img src="web/assets/home-love-book.webp" width="210" alt="I Love Book"> |
| Continue Reading card, daily goal ring, 4 customizable shortcut slots (14 actions + pinned Mini-Apps). | Centered book cover, prominent Continue Reading pill, 7-day streak bar, and dockless swipe navigation. | Classic direct-to-reader layout, lightweight folder browser, and expansive dockless reading focus. |

- **Talking Home Companion (`2.3.9`)**: Download 15+ Kawaii pets from the Pet Store. Your Home companion shows playful time-of-day speech bubbles on tap or when returning from a book (toggleable in *Settings → Home screen*).
- **Long-Press Shortcut**: Press and hold the companion on Home to jump straight into **`dpPet`** (or its `dpStore` page if not yet installed).

---

## Complete Firmware Capabilities (8 Pillars)

### 01 · `dpMetal` Display & Redesigned Reader Engine

<p align="center">
  <img src="web/assets/feature-reader-dpmetal.webp" width="230" alt="dpMetal Reader with Woodcut Border">
  <img src="web/assets/feature-reader-menu.webp" width="230" alt="Redesigned Reader Menu with Progress Ring and Floating Dock">
</p>

Dual-core E-Ink pipeline using **Core 1 RISC-V PIE SIMD** acceleration for crisp, fast page turns without harsh flashing on the 4.7" 1216×684 panel, backed by PSRAM font table caching and next-chapter pre-layout:

- **Jet-Black `dpMetal Core` & `Core Thin`**: Blink-free transitions with cleaner anti-speck paper, reduced ghosting, corner-notch protection, GPOS kerning, plus 16-level grayscale AA and Pure Monochrome (1-bit).
- **Redesigned Reader Menu (`2.3.8`)**: Compact top header with a circular reading-progress ring, paired with a minimal rounded floating bottom icon dock.
- **Broad Format Support**: Reads **EPUB, TXT, PRC, MOBI, AZW, AZW3** (DRM-free), and **XTC / XTCH** with covers, TOC, and full search.
- **Typography & Layout Tools**: **Focus Reading** (bolds leading word halves), **Hyphenation** (*Auto / English / Off* + custom `.dic`), **47 page borders** (vector, woodcut & 8 rounded floral), Whole Book or Current Chapter progress bar, 360° rotation, locked 100% status/footer scaling, and auto-normalized small system fonts.

### 02 · Bookshelf, Highlights & Offline Dictionary

<p align="center">
  <img src="web/assets/feature-library.webp" width="220" alt="dpReader Bookshelf">
</p>

Bookshelf scans once, caches covers across restarts/updates (6 pages persistent on SD), and switches tabs instantly with zero background drain:

- **4 Shelf Styles & Favorites**: Large Cover, Grid, List, and Compact views; **Favorites** tab, Author/Folder filters (swipe left edge to clear), live Search, Bulk Manage, and automatic **Completed** badges (`>= 99.99%`).
- **Full-Book Highlights & `My Clippings.txt`**: Unified Highlights & Notes panel with 3 filters (*All / Highlights / Notes*), tap-to-jump navigation, and automatic Kindle-compatible `/sdcard/My Clippings.txt` export/restore.
- **Offline StarDict & File Image Viewer**: Long-press to look up words offline, open inline footnotes, search full book (Vietnamese accented & accent-insensitive), and browse images directly inside *Images* & *Lockscreen* folders.

### 03 · Book Ticket & Reading Statistics

<p align="center">
  <img src="web/assets/feature-book-ticket.webp" width="220" alt="dpReader Book Ticket">
  <img src="web/assets/feature-stats.webp" width="220" alt="dpReader Reading Statistics">
  <img src="web/assets/feature-books-stats.webp" width="220" alt="dpReader Books Stats">
</p>

Tap any book in Bookshelf to open its perforated **Book Ticket** with diagonal status stamps and a 5-day bar chart — synced live with **Reading Statistics** and **Books Stats**:

- **Perforated Book Ticket**: Cover, progress %, current chapter, total time, today's minutes, 5-day chart, inline Favorites toggle, and **Rename / Clear Progress / Delete File** actions.
- **Status Stamps**: Automatically stamps **READING**, **COMPLETED**, or **UNREAD**; unopened books display a clean **Open** button.
- **Reading Statistics & Books Stats**: Clean full-screen view tracking daily goal ring (`5–180 min/day`), monthly total, 7-day chart, and **Reading / Completed** book lists linking straight back to each Book Ticket.

### 04 · `dpStore` Mini-Apps Ecosystem (`Lua 5.4` · 8 Apps)

<p align="center">
  <img src="web/assets/feature-lunar-bloc.webp" width="220" alt="Redesigned Hoàng Lịch Lunar Calendar">
  <img src="web/assets/feature-dppet.webp" width="220" alt="dpPet Virtual Pet Companion">
  <img src="web/assets/feature-gdrive.webp" width="220" alt="Google Drive Mini-App">
  <img src="web/assets/feature-games.webp" width="220" alt="Offline Mini Games Hub">
</p>

Every mini-app runs inside an isolated **512 KiB PSRAM Lua 5.4 sandbox** and frees `100%` of RAM on exit:

- **Smooth `2.3.9` UX**: Tap anywhere on a card to launch, swipe from the left edge to go back, enjoy lightweight floating update pills with zero lag, and rely on automatic microSD save backups for games.

| Mini-App | Version | Highlight |
| :--- | :---: | :--- |
| **Vietnamese Lunar Calendar** | `v1.0.9` | Redesigned Hoàng Lịch wall bloc Today view + unified month grid, 100% offline UTC+7 |
| **Google Drive** | `v1.0.3` | Scan QR on your phone to pick & download books directly to microSD (`FW ≥ 2.3.9`) |
| **dpPet Companion** | `v2.0.2` | Virtual pet with 5 animations, 6 accessories, quests, 8 postcards, 3 mini-games & SD backup (`FW ≥ 2.3.9`) |
| **Mini Games Hub** | `v1.0.1` | 5 offline E-Ink games: **2048**, **Sudoku**, **Gomoku AI**, **Minesweeper** & **15-Puzzle** |
| **Readest Sync** | `v1.0.10` | QR sign-in to Readest Cloud, browse & download EPUBs, 2-way progress & Completed sync |
| **TTS Reader** | `v2.0.1` | Offline audiobook player & multilingual `dpVTTS` voice pack downloader |
| **Language Fonts** | `v1.1.0` | Switch 5 built-in Latin languages & download CJK/Thai fonts straight to internal Flash |
| **Pet Store** | `v1.0.1` | Download, preview, apply & manage 15+ Kawaii Home companions on microSD |

<p align="center">
  <img src="web/assets/feature-dpstore.webp" width="220" alt="Readest Sync on dpStore">
</p>

### 05 · Multilingual Offline `dpVTTS` & Bluetooth Audio

<p align="center">
  <img src="web/assets/feature-tts-pocket.webp" width="230" alt="Offline dpVTTS Reader and Pocket Listen Mode">
</p>

Install the **TTS Reader** mini-app to run quantized int8 VITS neural speech locally in PSRAM with Core 1 PIE acceleration — zero internet required:

- **Vietnamese, Bilingual & 10 Foreign Languages**: 5 natural VI / VI–EN / EN voices (`0.9x`–`1.75x`) plus **German, French, Portuguese, Spanish, Indonesian, Hindi, Chinese, Japanese, Korean, and Thai** organized by language tab.
- **Auto-Repair Voice Downloads**: *Download all* automatically restores missing `lex_en.bin`, `lex_eu.bin`, and `lex_th.bin` lexicons.
- **Pocket Listen & Bluetooth**: Paragraph underlining, sleep timer, auto-advance chapters, screen-off Pocket Listen mode locking touch wake to the Unlock region, and built-in speaker or Bluetooth headphones (auto-disconnect after 5 min idle).

### 06 · XiaoZhi AI & Multi-Provider Assistant

<p align="center">
  <img src="web/assets/feature-xiaozhi-ai.webp" width="230" alt="XiaoZhi AI Assistant with Book Context and Voice">
  <img src="web/assets/feature-ai-notes.webp" width="230" alt="AI Assistant Lookup and Push-to-Talk">
</p>

Completely **OFF by default** (`0 RAM`, `0 battery`). Wi-Fi stays off until triggered and closes immediately on exit or lock:

- **XiaoZhi AI (Default First Preset, `2.3.2+`)**: Fast **3-step QR / 6-digit code pairing**, supports XiaoZhi Cloud and self-hosted LAN servers, native voice playback with automatic offline `dpVTTS` fallback, book-aware context, and accent-insensitive Vietnamese character lookup.
- **5 More AI Providers**: Gemini Native (with Google Search Grounding), Groq, OpenRouter, OpenAI, and local Ollama LAN — each preserving its own API key.
- **In-Book Lookup & Spoiler-Free Recap**: Long-press any passage to Explain, Translate, Learn Vocabulary (saves to `ai-vocab.txt`), or Summarize up to your exact current page; hold the side AI key (`GPIO61`) for Push-to-Talk voice chat.

### 07 · 9 Built-In Languages, Quick Settings & Deep Battery

<p align="center">
  <img src="web/assets/feature-quick-sync.webp" width="230" alt="Quick Settings and Dual-Tone Frontlight">
</p>

- **9 UI Languages & 15 Online Fonts**: Instant offline Vietnamese, English, German, French, and Portuguese; 1-tap Flash font downloads for Chinese, Japanese, Korean, and Thai; plus 15 curated free Vietnamese/Chinese/Japanese fonts across 3 paginated screens.
- **Quick Settings & Controls**: Swipe down for 10 quick toggles, dual-tone Cold/Warm sliders with perceptual night dimming & schedules, 7 customizable hardware keys, BLE page-turner remotes, and 6 cover-collage lock screens.
- **Deep Battery & Accurate 100% Gauge (`2.3.9`)**: 40 MHz DFS idle clock, USB PHY suspend on battery, Light Sleep → Deep Sleep → Scheduled Power-Off, batched SD/Flash writes, and fixed fuel gauge stalling so charging accurately reports `100%`.
- **On-Device Changelog**: Browse paginated bilingual release notes right inside *Settings → About Firmware → Changelog*.

### 08 · Wi-Fi Manager, Sync & dpReader Web Studio

- **Upgraded Wi-Fi Manager (`2.3.8`)**: **Saved Wi-Fi** list (view, edit password, forget individual networks), signal bars, keeps active connection open while browsing, wrong-password alert with quick **Change password**, and strongest-signal fallback switching.
- **Flexible Transfer & Sync**: Wi-Fi LAN (`dpreader.local`), QR Hotspot, USB Mass Storage, OPDS catalogs, **TLS 1.3 KOSync** (compatible with CrossPoint Sync, Readest, Techy-Notes & BookLore/Grimmory), Wi-Fi OTA, and branded **Update from SD Card** UI.

#### Companion Tools — [dpReader Web Studio](https://dpreader.pages.dev/?lang=en)

| Web Tool | Purpose |
| :--- | :--- |
| **[Web Flash](https://dpreader.pages.dev/?lang=en)** | Flash or update Metalio 4.7 directly from Chrome, Edge, Opera, or Brave via USB-C |
| **[EPUB Tools](https://dpreader.pages.dev/epub-tools?lang=en)** | Optimize EPUBs, compress images, fix typography, and clean chapters before copying |
| **[Lockscreen Studio](https://dpreader.pages.dev/lockscreen?lang=en)** | Crop and dither custom 16-level grayscale E-Ink lock screens |
| **[Font Mixer](https://dpreader.pages.dev/font-mixer?lang=en)** | Merge 4 font weights/styles into a single reader-ready font family |
| **[Voices & AI Guide](https://dpreader.pages.dev/voices?lang=en)** | Download offline `.vtts` voice packs and follow API / XiaoZhi setup guides |
| **[Google Drive Pairing](https://dpreader.pages.dev/gdrive)** | Pair your phone with the `Google Drive` mini-app to send books straight to microSD |

---

## Install or Update in 3 Steps

1. **Back up settings to microSD** (`Settings → Backup & Restore`) if you are performing a clean install.
2. **Open [dpReader Web Flash](https://dpreader.pages.dev/?lang=en)** in Chrome, Edge, Opera, or Brave, connect your Metalio 4.7 via a USB-C data cable, and click **Connect Device** (if needed, hold **AI + Power** for 3–5s to enter BOOT mode).
3. **Choose Mode**:
   - **Application update**: For devices already running dpReader `1.4.2` or later (`256 KiB NVS`). Keeps your settings and data.
   - **Full install**: 16 MB clean image for devices on `1.4.1` or earlier, other firmware, or recovery. Erases internal storage and preserves the microSD card.

Offline desktop USB bundle & guides:
- **[dpReader Unified USB Bundle (`2.3.9-vn`)](https://dpreader.pages.dev/releases/standard/dpReader-metalio47-2.3.9-vn-USB.zip)**
- **[Backup & Restore Guide (VI)](docs/BACKUP_AND_RESTORE.md)** · **[Detailed Installation Guide (VI)](docs/CAI_DAT.md)**

---

## Latest Release: dpReader 2.3.9

- **Interactive Home companion speech & quick `dpPet` shortcut** — Your Home screen companion now shows playful time-of-day speech bubbles on tap or when returning from a book (toggleable in *Settings → Home screen*); long-press the companion to jump straight into **dpPet**.
- **Redesigned Lunar Calendar** — Refreshed **Today** view styled like a classic wall bloc calendar paired with a unified full-frame month calendar, now opening straight to today's card on launch.
- **New Mini-Apps: Google Drive, Games Hub & Virtual Pet (`dpPet`)** — Download books from Google Drive to the microSD card via QR pairing, unwind with classic mini-games, or raise a virtual pet with outfits, animations, and decor; game progress backs up and restores automatically on the microSD card.
- **Smoother, smarter Mini-App experience** — Tap anywhere on a mini-app card to launch it, swipe from the left edge to go back, and get a lightweight floating pill whenever a mini-app update is available without slowing down the app.
- **Fixed battery percentage stalling at 90–94% when charging** — Resolved a fuel gauge reporting stall near full charge so the battery indicator reaches 100% accurately and reliably.

See the full release history in **[RELEASE_NOTES.md](https://dpreader.pages.dev/releases/RELEASE_NOTES.md)**.

---

## Support & Feedback

- Enjoying dpReader? Buy me a coffee on **[Ko-fi ↗](https://ko-fi.com/dpreader)** or **[PayPal ↗](https://paypal.me/dephia31)**.
- Found a bug or have a suggestion? **[Send Feedback & Attach Device Logs →](https://dpreader.pages.dev/?lang=en#feedback)**
- **[License (Apache-2.0)](LICENSE)** · **[Third-Party Notices](THIRD_PARTY_NOTICES.md)**
