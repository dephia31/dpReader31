# dpReader — Give your Metalio a new chapter

[Tiếng Việt](README.md) · **English**

<p align="center">
  <a href="https://dpreader.pages.dev/?lang=en"><img src="https://img.shields.io/badge/Web%20Flash-Install%20from%20your%20browser-D52843?style=for-the-badge&amp;logo=googlechrome&amp;logoColor=white" alt="Open Web Flash to install dpReader"></a>
  <a href="https://github.com/dephia31/dpReader31/releases/tag/v1.9.1-vn"><img src="https://img.shields.io/badge/dpReader-1.9.1-222?style=for-the-badge&amp;logo=github" alt="dpReader 1.9.1"></a>
</p>

**Install or update dpReader directly in Chrome or Edge.** Connect your Metalio with a USB-C data cable and open Web Flash. No desktop installer is required.

| <a href="web/assets/home-full.webp"><img src="docs/screenshots/interface/readme/home-full.png" width="170" height="255" alt="Full Home"></a> | <a href="web/assets/home-love-book.webp"><img src="docs/screenshots/interface/readme/home-love-book.png" width="170" height="255" alt="I Love Book"></a> | <a href="web/assets/home-new.webp"><img src="docs/screenshots/interface/readme/home-new.png" width="170" height="255" alt="New Home"></a> | <a href="docs/screenshots/interface/library.png"><img src="docs/screenshots/interface/readme/library.png" width="170" height="255" alt="Library"></a> |
| :---: | :---: | :---: | :---: |
| Full Home | I Love Book | New Home | Library |

## dpReader 1.9.1

Firmware for reading EPUB and TXT on the **Metalio E-Ink 4 Plus** (`metalio4.7`, 4.7 inches, ESP32-S31, 16 MB flash).

<p align="center">
  <img src="docs/screenshots/showcase/hero.jpg" width="460" alt="dpReader on Metalio E-Ink 4 Plus">
</p>

[Web Flash in English](https://dpreader.pages.dev/?lang=en) · [Download firmware 1.9.1](https://github.com/dephia31/dpReader31/releases/tag/v1.9.1-vn)

### What's new in 1.9.1

- **Rock-solid reading & page turns with power savings**: Fixes restarts when opening books, switching text boldness, or turning pages continuously while scaling CPU clock or waking from Light Sleep.
- **New frontlight-linked boldness toggle**: Adds a toggle inside **Text Boldness** to enable or disable automatic level-2 boldness boost under bright frontlight (included in Settings Backup & Restore).
- **Reliable `dpVTTS` audio & Bluetooth after Deep Sleep (Plus)**: Fixes silent playback after Deep Sleep, enlarges the Voices setup guide with a quick QR code (`flash.vreader.cloud/voices.html`), keeps continuous per-line underlines for the spoken paragraph, and disconnects headphones automatically on stop or lock.
- **Crisper Wi-Fi screens & roomier USB Reader layout**: Unifies crisp black borders across **Wi-Fi Network** screens, adds clean padding on **USB Reader**, and turns off idle Wi-Fi immediately on exit.
- **Upgraded Feedback & Bug Report on Web Flash & on-device**: Adds a required reply email so the developer can follow up with fix updates, and supports attaching multiple microSD log files (`dpreader_log.txt`, `dpreader_crash_*.txt`) for faster diagnosis.

### 1. Lock Screens: Cover Collage (5 styles, incl. Book Desk & Ring) & Current Book Cover (B1/B3)

<p align="center">
  <img src="docs/screenshots/showcase/lock-collage.jpg" width="680" alt="Cover Collage Lock Screen — C3 & C4">
</p>

- **Cover Collage**: Faster rendering across **5 layouts** — **C1**, **C3**, **C4**, **Book Desk**, and **Ring**. Pick up to **48 books**, 3 densities, and **Recent / Random per lock / Fixed random** order, plus an instant **Shuffle** button with tap highlight and `#N` counter.

<p align="center">
  <img src="docs/screenshots/showcase/lock-currentbook.jpg" width="680" alt="Current Book Cover Lock Screen — B1 & B3">
</p>

- **Current Book Cover**: Displays your active book cover, chapter, `%` progress bar, and personal signature in 2 styles: **B1** (floating rounded card) and **B3** (translucent dark info band above a solid black signature strip).

### 2. Print-Sharp Text: `dpMetal Core`, `dpMetal Bold`, `dpMetal Dark` & `dpMetal Dark 2`

<p align="center">
  <img src="docs/screenshots/showcase/dpmetal-macro.jpg" width="680" alt="dpMetal macro typography rendered on E-Ink">
</p>

- **Deeper blacks without trailing washout**: Tuned `GC48`, `GC36`, `GL37`, and `22-phase` waveforms with **Core 1 RISC-V PIE SIMD** acceleration keep strokes dark and crisp through the final phase.
- **`dpMetal Dark` & `dpMetal Dark 2` modes**: Preserve `dpMetal Core`'s crisp thin strokes with fast 22-phase page turns (`dpMetal Dark` for deeper contrast; `dpMetal Dark 2` for balanced even strokes without ink blotching), plus an optional toggle to disable automatic boldness boost under bright frontlight.
- **`dpMetal Bold` & crisp UI labels**: Uniform black strokes across all font sizes without end-of-turn dark flashes; reading menus, TOC, choice popups, and Quick Settings use `dpMetal Bold` label rasterization.
- **Smart defaults**: Keeps **`dpMetal Core`** as default, enables **Large raised Drop Cap**, and turns **Embedded book fonts** off by default.

### 3. Dual Water-Ripple Turns (22-Phase & 37-Phase), SRAM Safety & Swipe Back

<p align="center">
  <img src="docs/screenshots/showcase/menus.jpg" width="680" alt="Fast reading menus and page-turn options">
</p>

- **Dual Water-Ripple options**: Choose **Fast water ripple (22-phase)** for speed or **Smooth water ripple (37-phase)** for fluid page transitions with deep black text.
- **Internal SRAM safety & power protection**: Places I2C, touch, I/O-expander, and accelerometer structures in internal SRAM (`CONFIG_I2C_ISR_IRAM_SAFE=y`), adds critical-battery safe shutdown (saving progress and syncing SD), and cleanly tears down I/O, haptics, and display clocks for Deep Sleep.
- **Fast reading menus & left-edge swipe back**: Opens and closes top/bottom toolbars in a single refresh pass without touching body text; swipe right from the left edge to go back across all reading menus (portrait & landscape) and TOC.

### 4. Quick Settings & Soft-Start Frontlight Wake

<p align="center">
  <img src="docs/screenshots/showcase/quick-settings.jpg" width="460" alt="Quick Settings 10 toggles and 3 custom frontlight presets">
</p>

- Pull down from the top edge for **Quick Settings** with **10 quick toggles**, **3 custom frontlight presets** (UTF-8 Vietnamese renameable), and **brightness / warmth sliders**.
- **Soft-start frontlight ramp** unified across both **Light Sleep** and **Deep Sleep** wake.

### 5. In-Book Search, Smart TOC & Connectivity

<p align="center">
  <img src="docs/screenshots/showcase/search-toc.jpg" width="680" alt="In-book search and Table of Contents">
</p>

- **In-book search (TXT & EPUB)**: Accent-insensitive & accented Vietnamese matching, recent queries, instant Stop & view results, and quick search from text selection.
- **Nested TOC & percentage (%) jump**: Full portrait and landscape support.
- **Connectivity**: **KOSync** progress sync, **OPDS** catalogs, **Wi-Fi / Hotspot / USB** transfers, **Bluetooth page-turner** support (including **JX-11**), and online **Feedback & Bug Report**.

### 6. Offline `dpVTTS` Reading & Voice AI Assistant (Plus)

- **Offline Vietnamese & English Text-to-Speech**: Listen directly through the built-in speaker or Bluetooth headphones with adjustable speed, sleep timer, sentence skipping, continuous per-line active paragraph underline, and screen-off **Pocket Listen** mode.
- **Voice AI & in-book AI questions**: Plus supports Push-to-Talk voice questions and spoken AI replies; both Standard and Plus support asking AI about highlighted passages.
- **Voices Pack & AI Setup Guide**: Download all offline voices or follow the setup guide at [Web Flash · Voices](https://dpreader.pages.dev/voices.html?lang=en) or via the on-device QR code.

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

[Standard USB bundle](releases/standard/dpReader-metalio47-1.9.1-vn-USB.zip) · [Plus USB bundle](releases/plus/dpReader-metalio47-1.9.1-plus-vn-USB.zip) · [Backup guide in Vietnamese](docs/BACKUP_AND_RESTORE.md)

## Transfer books and change language

Copy EPUB or TXT books to the books folder on microSD, or open **Files** to transfer over Wi-Fi, hotspot or USB. Use connection settings to browse OPDS catalogs and configure KOSync.

The first-run **Welcome** screen offers Vietnamese and English. Change the language under **Settings → Personalization → Language**. Book titles, author names and book contents retain their original text.

[Detailed Vietnamese guide](docs/CAI_DAT.md) · [License](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.md)
