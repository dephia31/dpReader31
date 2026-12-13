# dpReader — Give your Metalio a new chapter

[Tiếng Việt](README.md) · **English**

<p align="center">
  <a href="https://dpreader.pages.dev/?lang=en"><img src="https://img.shields.io/badge/Web%20Flash-Install%20from%20your%20browser-D52843?style=for-the-badge&amp;logo=googlechrome&amp;logoColor=white" alt="Open Web Flash to install dpReader"></a>
  <a href="https://github.com/dephia31/dpReader31/releases/tag/v2.0.7-vn"><img src="https://img.shields.io/badge/dpReader-2.0.7-222?style=for-the-badge&amp;logo=github" alt="dpReader 2.0.7"></a>
</p>

**Install or update dpReader directly in Chrome or Edge.** Connect your Metalio with a USB-C data cable and open Web Flash. No desktop installer is required.

| <a href="web/assets/home-full.webp"><img src="docs/screenshots/interface/readme/home-full.png" width="170" height="255" alt="Full Home"></a> | <a href="web/assets/home-love-book.webp"><img src="docs/screenshots/interface/readme/home-love-book.png" width="170" height="255" alt="I Love Book"></a> | <a href="web/assets/home-new.webp"><img src="docs/screenshots/interface/readme/home-new.png" width="170" height="255" alt="New Home"></a> | <a href="docs/screenshots/interface/library.png"><img src="docs/screenshots/interface/readme/library.png" width="170" height="255" alt="Library"></a> |
| :---: | :---: | :---: | :---: |
| Full Home | I Love Book | New Home | Library |

## dpReader 2.0.7

Firmware for reading EPUB and TXT on the **Metalio E-Ink 4 Plus** (`metalio4.7`, 4.7 inches, ESP32-S31, 16 MB flash).

<p align="center">
  <img src="docs/screenshots/showcase/hero.jpg" width="460" alt="dpReader on Metalio E-Ink 4 Plus">
</p>

[Web Flash in English](https://dpreader.pages.dev/?lang=en) · [Download firmware 2.0.7](https://github.com/dephia31/dpReader31/releases/tag/v2.0.7-vn)

### What's new in 2.0.7

- **Sharper Quick Settings, balanced Shadow Home & accurate book fonts**: Renders **Quick Settings** with crisper, slightly larger system text; softens bold weight on **Shadow** Home; fixes variable fonts (such as Merriweather) rendering thinner than expected.
- **Night Mode & 270° landscape touch fixes**: Fixes **Night Mode** rendering on the lower half of the screen and **Quick Settings** touch alignment in 270° landscape; fixes recent-book cover updates and minute-by-minute Home clock refresh.
- **Smoother reading, AI Voice & Readest Sync 1.0.8**: Faster auto-generated covers and cleaner special-character handling; more responsive **AI Voice Reading (dpVTTS)** on Plus; updates **Readest Sync to 1.0.8** with full multi-page library sync.
- **Bluetooth stability, battery life & data safety**: More reliable **Bluetooth page-turners** and Bluetooth audio (Plus); smoother wake-up and better standby battery life; safer settings/backup storage, **Wi-Fi Transfer**, **dpStore**, and **OTA** updates; **Back** now cleanly dismisses active network dialogs.

### What's new in 2.0.6

- **System UI optimization**: Delivers smoother, crisper, and deeper black 16-level grayscale system typography across Settings, Files, Bookshelf, and sub-pages; aligns the root Settings header size and refines bold heading sizes for cleaner readability.
- **Snappier reader menu tap response**: Speeds up touch responsiveness across all in-reader bottom menu sheets.
- **New `Pure Full Cover` lock screen style**: Displays the current book cover full-screen in native 16-level grayscale (no text or overlay card) with faster lock-screen entry and automatic cover fallback for TXT/coverless books.

### What's new in 2.0.5

- **New default `dpMetal spBold` & `dpMetal DarkS`**: Sets **`dpMetal spBold`** as the new default text style (crisp bold ink with gentle transitions and fast turns); replaces `dpMetal Dark` with **`dpMetal DarkS`** for deep crisp black ink on a clean background and fixes `dpMetal White` reverting after reboot.
- **Upgraded `Fast Wave` & `White Wave` page turns**: Delivers smoother, more natural wave motion across the page with sharper glyph edges during turns.
- **Fixes 8-page forced refresh & `Shadow` bold text blur**: Respects the chosen full-refresh interval (e.g., 20, 30, or Off) at high frontlight levels; fixes blurry bold black text on **Shadow**, prevents Bookshelf stalls, and expands **App Store (`dpStore`)** header buffering.

### What's new in 2.0.4

- **Faster Bookshelf page turns & cover loading**: Noticeably speeds up **Bookshelf** paging and cover rendering by reusing a 96-cover RAM raster cache, switching shelf turns to the differential fast-page refresh path (keeping the bottom dock steady), debouncing pack writes during rapid paging, and reliably reloading covers when returning from a book — preserving full cover sharpness with zero extra background battery drain.
- **3-level Frontlight Power**: Includes **Frontlight power** (highlighted in *Settings → Display → Light & Haptic*) with **Level 0 (Default)**, **Level 1 (Brighter)**, and **Level 2 (Maximum)** for brighter daytime reading while retaining the gentle low-end night curve.

### What's new in 2.0.3

- **Higher frontlight brightness with 3 Power Levels**: Adds **Frontlight power** (highlighted black-and-white card in *Settings → Display → Light & Haptic*) with **Level 0 (Default)**, **Level 1 (Brighter)**, and **Level 2 (Maximum)** for brighter daytime readability while preserving the gentle low-end gamma curve at night.
- **Faster return to Home & streamlined Settings UI**: Caches the **Shadow** background in PSRAM, optimizes shadow/cover rendering, skips redundant flash reads, and boosts CPU + display power preparation when returning to **Home** from *Settings / Files / Bookshelf* for noticeably snappier navigation. Highlights **Theme** in *Personalization*, moves theme selection to a descriptive list with **Shadow** style selection nested inside, and streamlines **Light & Haptic**.

### What's new in 2.0.2

- **Stable full-speed charging (fixes ~1W slow-charge)**: Fixes charger register-pair write ordering to keep full charging current, automatically restores drifted charging limits while plugged in, and adds charger diagnostics to exported device logs.
- **Refined `Shadow` Home themes (`Window` & `Afternoon Sun`)**: Adds a **`X books finished`** counter (`≥ 99%` read) to both `Shadow` styles; rebalances spacing and lowers the **Recently Read** shelf cleanly on **Window**; adds a bold-italic quote block linked to the status bar signature and a deeper hero cover shadow on **Afternoon Sun**.
- **Status bar signature toggle**: Adds **Show status bar signature** in *Settings → Personalization*, controlling the status bar, **Shadow — Afternoon Sun** quote block, and **Journal** fallback signature.

### What's new in 2.0.1

- **Two new Home themes (`Shadow` & `Journal`) and refreshed defaults**: Adds the **Shadow** Home theme (with **Window** and **Afternoon Sun** styles in *Personalization*) and the **Journal** Home theme (quick utilities, bookshelf, and recent reads). Fresh installs and factory resets on Full/Plus now default to **Shadow — Window**, **Large Covers** bookshelf, and **Asymmetric Collage** lock screen (fully customizable anytime in Settings).
- **New `Asymmetric Collage` lock screen & faster, sharper book covers**: Adds the **Asymmetric Collage** lock style (randomized scattered covers behind the current book, dark bottom gradient showing user name, lock-time battery `%`, book count, title, progress bar, and optional signature). Significantly speeds up bookshelf and collage cover loading with no extra battery drain, and fixes cover graininess/inversion issues.
- **Redesigned Files hub & larger system typography**: Refreshes **Files** across all themes with direct tap-to-browse SD card, 4 quick folder shortcuts (**Books**, **Pictures**, **Fonts**, **Lockscreen**), a **Utilities** button, and clearer file transfer options; swaps the default dock shortcut to **App Store**; enlarges text across Files, Settings, and Home themes for easier reading.
- **Smoother reading typography & better frontlight battery life**: Restores **dpMetal White** as the first text style option (keeping **dpMetal Bold** as default), normalizes visual font sizing for balanced line spacing across different typefaces, improves justified text alignment to avoid wide word gaps, and enables flicker-free **Auto Light Sleep** with the frontlight on for longer night-reading battery life.

### 1. Artistic Page Borders (8 Styles) & Adjustable Inner Margins

<p align="center">
  <img src="docs/screenshots/showcase/page-borders.jpg" width="680" alt="8 artistic page border styles (default Ruyi Cloud) and adjustable inner margins">
</p>

- **8 crisp, deep-black artistic borders**: Pick directly under **Reader Tools → Font → Customize → Page Border** — **None**, **Classic**, **Botanical**, **Vintage**, **Modern**, **Soft Round**, **Ruyi Cloud** (default), and **Art Deco** — keeping full page-turn speed without extra flicker.
- **Independent inner margins & image protection**: Fine-tune **Left / Right** and **Top / Bottom** spacing (`10–58 px`) between book text and the border frame, while automatically preserving borders around book illustrations and in landscape mode.

### 2. Lock Screens: Cover Collage (5 styles, incl. Book Desk & Ring) & Current Book Cover (B1/B3)

<p align="center">
  <img src="docs/screenshots/showcase/lock-collage.jpg" width="680" alt="Cover Collage Lock Screen — C3 & C4">
</p>

- **Cover Collage**: Faster rendering across **5 layouts** — **C1**, **C3**, **C4**, **Book Desk**, and **Ring**. Pick up to **48 books**, 3 densities, and **Recent / Random per lock / Fixed random** order, plus an instant **Shuffle** button with tap highlight and `#N` counter.

<p align="center">
  <img src="docs/screenshots/showcase/lock-currentbook.jpg" width="680" alt="Current Book Cover Lock Screen — B1 & B3">
</p>

- **Current Book Cover**: Displays your active book cover, chapter, `%` progress bar, and personal signature in 2 styles: **B1** (floating rounded card) and **B3** (translucent dark info band above a solid black signature strip).

### 3. Print-Sharp Text: `dpMetal Core`, `dpMetal Bold`, `dpMetal Dark` & `dpMetal Dark 2`

<p align="center">
  <img src="docs/screenshots/showcase/dpmetal-macro.jpg" width="680" alt="dpMetal macro typography rendered on E-Ink">
</p>

- **Deeper blacks without trailing washout**: Tuned `GC48`, `GC36`, `GL37`, and `22-phase` waveforms with **Core 1 RISC-V PIE SIMD** acceleration keep strokes dark and crisp through the final phase.
- **`dpMetal Dark` & `dpMetal Dark 2` modes**: Preserve `dpMetal Core`'s crisp thin strokes with fast 22-phase page turns (`dpMetal Dark` for deeper contrast; `dpMetal Dark 2` for balanced even strokes without ink blotching), plus an optional toggle to disable automatic boldness boost under bright frontlight.
- **`dpMetal Bold` & crisp UI labels**: Uniform black strokes across all font sizes without end-of-turn dark flashes; reading menus, TOC, choice popups, and Quick Settings use `dpMetal Bold` label rasterization.
- **Smart defaults**: Keeps **`dpMetal Core`** as default, enables **Large raised Drop Cap**, and turns **Embedded book fonts** off by default.

### 4. Dual Water-Ripple Turns (22-Phase & 37-Phase), SRAM Safety & Swipe Back

<p align="center">
  <img src="docs/screenshots/showcase/menus.jpg" width="680" alt="Fast reading menus and page-turn options">
</p>

- **Dual Water-Ripple options**: Choose **Fast water ripple (22-phase)** for speed or **Smooth water ripple (37-phase)** for fluid page transitions with deep black text.
- **Internal SRAM safety & power protection**: Places I2C, touch, I/O-expander, and accelerometer structures in internal SRAM (`CONFIG_I2C_ISR_IRAM_SAFE=y`), adds critical-battery safe shutdown (saving progress and syncing SD), and cleanly tears down I/O, haptics, and display clocks for Deep Sleep.
- **Fast reading menus & left-edge swipe back**: Opens and closes top/bottom toolbars in a single refresh pass without touching body text; swipe right from the left edge to go back across all reading menus (portrait & landscape) and TOC.

### 5. Quick Settings & Soft-Start Frontlight Wake

<p align="center">
  <img src="docs/screenshots/showcase/quick-settings.jpg" width="460" alt="Quick Settings 10 toggles and 3 custom frontlight presets">
</p>

- Pull down from the top edge for **Quick Settings** with **10 quick toggles**, **3 custom frontlight presets** (UTF-8 Vietnamese renameable), and **brightness / warmth sliders**.
- **Soft-start frontlight ramp** unified across both **Light Sleep** and **Deep Sleep** wake.

### 6. In-Book Search, Smart TOC & Connectivity

<p align="center">
  <img src="docs/screenshots/showcase/search-toc.jpg" width="680" alt="In-book search and Table of Contents">
</p>

- **In-book search (TXT & EPUB)**: Accent-insensitive & accented Vietnamese matching, recent queries, instant Stop & view results, and quick search from text selection.
- **Nested TOC & percentage (%) jump**: Full portrait and landscape support.
- **Connectivity**: **KOSync** progress sync, **OPDS** catalogs, **Wi-Fi / Hotspot / USB** transfers, **Bluetooth page-turner** support (including **JX-11**), and online **Feedback & Bug Report**.

### 7. Offline `dpVTTS` Reading & Bluetooth Audio (Plus)

<p align="center">
  <img src="docs/screenshots/showcase/dpvtts-audio.jpg" width="680" alt="Offline dpVTTS reading with continuous paragraph underline, floating controls, and Bluetooth audio settings">
</p>

- **Offline Vietnamese & English Text-to-Speech**: Listen directly through the built-in speaker or Bluetooth headphones with **`0.9x`–`1.75x`** speed pills, sleep timer, sentence skipping, continuous per-line active paragraph underline, and screen-off **Pocket Listen** mode.
- **Idle Bluetooth power savings & QR Voices setup**: Automatically releases idle Bluetooth links when cancelling scan or stopping playback; the **Audio & BT Headphones** screen includes a QR code straight to [Web Flash · Voices](https://dpreader.pages.dev/voices.html?lang=en).

### 8. In-Book AI Assistant & Push-to-Talk Voice AI

<p align="center">
  <img src="docs/screenshots/showcase/ai-assistant.jpg" width="680" alt="In-book AI Assistant passage explanation and Push-to-Talk voice questions on Plus">
</p>

- **In-book passage & catch-up queries**: Run **Explain**, **Translate**, **Vocabulary**, or **Summarize** on any selected passage (and save directly to Notes or Vocabulary), or use spoiler-free **Story Catch-up** (**Recap so far**, **Characters**).
- **Push-to-Talk Voice AI (Plus) & instant Wi-Fi teardown**: Hold the AI key to ask questions by voice and hear spoken AI replies; Wi-Fi runs only during active sessions and tears down immediately on exit or lock.

## Choose an edition and a Home layout

<p align="center">
  <img src="docs/screenshots/showcase/editions.jpg" width="760" alt="Full Home, I Love Book, and New Home layouts">
</p>

- **Standard** includes the cover library, search, favorites, history, EPUB/TXT reader, text AI assistant, and all Home layouts (**Full Home**, **I Love Book**, **New Home**).
- **Plus** includes everything in **Standard** plus **offline Vietnamese and English text-to-speech** (speaker and Bluetooth headphones) and **voice AI**.
- **Home layouts**: Both **Standard** and **Plus** retain **Full Home**, **I Love Book**, and **New Home**. Tap **Continue reading** to open your book or tap **Today** to see your statistics. Change layouts under **Settings → Personalization → Home layout**.

## Reading and progress

Adjust fonts, text size, margins, line spacing and page-turn buttons. **Reading statistics** shows today's minutes, monthly reading time and active days, total reading time and a seven-day chart. Set a daily target under **Reading goal**.

<p align="center">
  <img src="docs/screenshots/interface/reading-statistics.png" width="190" alt="Reading statistics">
  <img src="docs/screenshots/interface/welcome.png" width="160" alt="Welcome and language selection">
</p>

## Install or update

1. Back up your settings to microSD. Keep a separate copy of your pre-upgrade backup if you may return to 1.5.1. Backups carrying a language choice in 1.5.2 use format V33.
2. Open **Web Flash** in a browser with Web Serial support, connect using a USB-C data cable and choose **Standard** or **Plus**. If the device does not appear, follow the page's BOOT instructions.
3. Choose **Application update** for dpReader 1.4.2 or later with the compatible 256 KiB NVS layout. Choose **Full install** when switching from other firmware, upgrading from 1.4.1 or earlier, or recovering a device. Full installation erases internal storage and preserves the microSD card.
4. Check the firmware version after restart. Devices with a compatible layout can update over Wi-Fi from 1.4.3 or use the microSD update package.

[Standard USB bundle](releases/standard/dpReader-metalio47-1.9.9-vn-USB.zip) · [Plus USB bundle](releases/plus/dpReader-metalio47-1.9.9-plus-vn-USB.zip) · [Backup guide in Vietnamese](docs/BACKUP_AND_RESTORE.md)

## Transfer books and change language

Copy EPUB or TXT books to the books folder on microSD, or open **Files** to transfer over Wi-Fi, hotspot or USB. Use connection settings to browse OPDS catalogs and configure KOSync.

The first-run **Welcome** screen offers Vietnamese and English. Change the language under **Settings → Personalization → Language**. Book titles, author names and book contents retain their original text.

[Detailed Vietnamese guide](docs/CAI_DAT.md) · [License](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.md)
