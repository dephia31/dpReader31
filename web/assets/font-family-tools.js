/**
 * Pure Font Family Mixer & OpenType/TrueType `name` table rewriter for dpReader.
 * Zero DOM dependencies so it runs identically in browsers and Node tests.
 */

export const FONT_STYLE_SLOTS = [
  { style: 0, key: "regular", suffix: "Regular", subfamily: "Regular", labelVi: "Chữ thường (Regular)", labelEn: "Regular (Body)" },
  { style: 1, key: "bold", suffix: "Bold", subfamily: "Bold", labelVi: "Chữ in đậm (Bold)", labelEn: "Bold" },
  { style: 2, key: "italic", suffix: "Italic", subfamily: "Italic", labelVi: "Chữ in nghiêng (Italic)", labelEn: "Italic" },
  { style: 3, key: "bolditalic", suffix: "BoldItalic", subfamily: "Bold Italic", labelVi: "Đậm + Nghiêng (BoldItalic)", labelEn: "Bold Italic" },
];

export const RESERVED_ONLINE_FONTS = new Set([
  "literata",
  "lora",
  "noto serif",
  "merriweather",
  "source serif 4",
]);

const STYLE_SUFFIXES = [
  "SemiBoldItalic", "BoldItalic", "BoldOblique", "Bold-Italic", "Bold_Italic", "Bold Italic",
  "Regular", "Roman", "Book", "SemiBold", "Bold", "Italic", "Oblique",
];

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder("utf-8");

export function sanitizeFontFamilyName(raw, fallback = "MyMixFont") {
  let name = String(raw || "")
    .normalize("NFC")
    .replace(/\.(ttf|otf|woff2?)$/i, "")
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  for (const sfx of STYLE_SUFFIXES) {
    if (name.length > sfx.length && name.toLowerCase().endsWith(sfx.toLowerCase())) {
      name = name.slice(0, name.length - sfx.length).replace(/[-_\s]+$/g, "");
      break;
    }
  }

  name = name.replace(/^[-_.\s]+|[-_.\s]+$/g, "").slice(0, 36).trim();
  if (!name) name = fallback;

  const reservedCollision = RESERVED_ONLINE_FONTS.has(name.toLowerCase());
  const safeName = reservedCollision ? `${name}Mix` : name;
  return { name, reservedCollision, safeName };
}

export function buildFamilyFileName(familyName, style, ext = "ttf") {
  const { safeName } = sanitizeFontFamilyName(familyName);
  const slot = FONT_STYLE_SLOTS.find((s) => s.style === style) || FONT_STYLE_SLOTS[0];
  const cleanExt = String(ext || "ttf").toLowerCase() === "otf" ? "otf" : "ttf";
  return `${safeName}-${slot.suffix}.${cleanExt}`;
}

export function guessSlotFromFilename(fileName) {
  const stem = String(fileName || "").replace(/\.[^.]+$/, "").toLowerCase();
  if (/(bold[-_\s]?italic|bold[-_\s]?oblique|semibold[-_\s]?italic)/i.test(stem)) return 3;
  if (/(semibold|bold)/i.test(stem)) return 1;
  if (/(italic|oblique|script|cursive|handwriting)/i.test(stem)) return 2;
  return 0;
}

export function detectFontFormat(bytes, english = false) {
  if (!bytes || bytes.length < 12) {
    return {
      ok: false,
      error: english ? "File is too small or invalid" : "Tệp quá nhỏ hoặc không hợp lệ",
    };
  }
  const tag = String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3]);
  const sfntVer = (bytes[0] << 24) | (bytes[1] << 16) | (bytes[2] << 8) | bytes[3];
  if (sfntVer === 0x00010000 || tag === "true") {
    return { ok: true, ext: "ttf", format: "TrueType (.ttf)" };
  }
  if (tag === "OTTO") {
    return { ok: true, ext: "otf", format: "OpenType CFF (.otf)" };
  }
  if (tag === "wOFF" || tag === "wOF2") {
    return {
      ok: false,
      error: english
        ? "WOFF/WOFF2 fonts are not supported on dpReader — please use .ttf or .otf"
        : "WOFF/WOFF2 không chạy trên dpReader — hãy dùng tệp .ttf hoặc .otf",
    };
  }
  return {
    ok: false,
    error: english ? "Not a valid .ttf or .otf font file" : "Tệp không đúng định dạng font .ttf/.otf hợp lệ",
  };
}

function decodeUtf16Be(bytes) {
  let out = "";
  for (let i = 0; i + 1 < bytes.length; i += 2) {
    out += String.fromCharCode((bytes[i] << 8) | bytes[i + 1]);
  }
  return out;
}

function encodeUtf16Be(str) {
  const out = new Uint8Array(str.length * 2);
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);
    out[i * 2] = (code >> 8) & 0xff;
    out[i * 2 + 1] = code & 0xff;
  }
  return out;
}

function encodeMacRomanAscii(str) {
  const utf8 = textEncoder.encode(str);
  const out = new Uint8Array(utf8.length);
  for (let i = 0; i < utf8.length; i++) {
    out[i] = utf8[i] < 128 ? utf8[i] : 0x5f;
  }
  return out;
}

function parseSfntTables(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const sfntVersion = view.getUint32(0, false);
  const numTables = view.getUint16(4, false);
  const tables = [];
  for (let i = 0; i < numTables; i++) {
    const off = 12 + i * 16;
    if (off + 16 > bytes.length) break;
    const tag = String.fromCharCode(bytes[off], bytes[off + 1], bytes[off + 2], bytes[off + 3]);
    const checkSum = view.getUint32(off + 4, false);
    const offset = view.getUint32(off + 8, false);
    const length = view.getUint32(off + 12, false);
    if (offset + length <= bytes.length) {
      tables.push({ tag, checkSum, offset, length, data: bytes.subarray(offset, offset + length) });
    }
  }
  return { sfntVersion, tables };
}

export function readSfntNameInfo(bytes) {
  const fmt = detectFontFormat(bytes);
  if (!fmt.ok) return { family: "", subfamily: "", fullName: "" };
  try {
    const { tables } = parseSfntTables(bytes);
    const nameTbl = tables.find((t) => t.tag === "name");
    if (!nameTbl || nameTbl.length < 6) return { family: "", subfamily: "", fullName: "" };

    const d = nameTbl.data;
    const view = new DataView(d.buffer, d.byteOffset, d.byteLength);
    const count = view.getUint16(2, false);
    const storageOffset = view.getUint16(4, false);

    const byId = new Map();
    for (let i = 0; i < count; i++) {
      const recOff = 6 + i * 12;
      if (recOff + 12 > d.length) break;
      const platformID = view.getUint16(recOff, false);
      const nameID = view.getUint16(recOff + 6, false);
      const len = view.getUint16(recOff + 8, false);
      const strOff = storageOffset + view.getUint16(recOff + 10, false);
      if (strOff + len > d.length) continue;
      const slice = d.subarray(strOff, strOff + len);
      let text = "";
      if (platformID === 3 || platformID === 0) {
        text = decodeUtf16Be(slice);
      } else if (platformID === 1) {
        text = textDecoder.decode(slice);
      }
      text = text.replace(/\0/g, "").trim();
      if (!text) continue;
      const prev = byId.get(nameID);
      if (!prev || platformID === 3) byId.set(nameID, text);
    }
    return {
      family: byId.get(16) || byId.get(1) || "",
      subfamily: byId.get(17) || byId.get(2) || "",
      fullName: byId.get(4) || "",
    };
  } catch {
    return { family: "", subfamily: "", fullName: "" };
  }
}

export function calcSfntChecksum(bytes) {
  let sum = 0;
  const paddedLen = (bytes.length + 3) & ~3;
  for (let i = 0; i < paddedLen; i += 4) {
    const b0 = i < bytes.length ? bytes[i] : 0;
    const b1 = i + 1 < bytes.length ? bytes[i + 1] : 0;
    const b2 = i + 2 < bytes.length ? bytes[i + 2] : 0;
    const b3 = i + 3 < bytes.length ? bytes[i + 3] : 0;
    sum = (sum + (((b0 << 24) | (b1 << 16) | (b2 << 8) | b3) >>> 0)) >>> 0;
  }
  return sum >>> 0;
}

/**
 * Rewrite OpenType/TrueType `name` table (nameIDs 1, 2, 4, 6, 16, 17)
 * and recompute table/head checksums accurately.
 */
export function rewriteSfntNames(bytes, familyName, style = 0) {
  const fmt = detectFontFormat(bytes);
  if (!fmt.ok) return bytes;

  const { safeName } = sanitizeFontFamilyName(familyName);
  const slot = FONT_STYLE_SLOTS.find((s) => s.style === style) || FONT_STYLE_SLOTS[0];
  const subfamily = slot.subfamily;
  const fullName = style === 0 ? safeName : `${safeName} ${subfamily}`;
  const psName = `${safeName.replace(/[^A-Za-z0-9]/g, "") || "dpReaderMix"}-${slot.suffix}`;

  const { sfntVersion, tables } = parseSfntTables(bytes);
  const nameTbl = tables.find((t) => t.tag === "name");
  const preserved = [];
  const replaceIds = new Set([1, 2, 4, 6, 16, 17]);

  if (nameTbl && nameTbl.length >= 6) {
    const d = nameTbl.data;
    const view = new DataView(d.buffer, d.byteOffset, d.byteLength);
    const count = view.getUint16(2, false);
    const storageOffset = view.getUint16(4, false);
    for (let i = 0; i < count; i++) {
      const recOff = 6 + i * 12;
      if (recOff + 12 > d.length) break;
      const platformID = view.getUint16(recOff, false);
      const encodingID = view.getUint16(recOff + 2, false);
      const languageID = view.getUint16(recOff + 4, false);
      const nameID = view.getUint16(recOff + 6, false);
      const len = view.getUint16(recOff + 8, false);
      const strOff = storageOffset + view.getUint16(recOff + 10, false);
      if (replaceIds.has(nameID) || strOff + len > d.length) continue;
      preserved.push({
        platformID, encodingID, languageID, nameID,
        raw: d.slice(strOff, strOff + len),
      });
    }
  }

  const newValues = [
    [1, safeName],
    [2, subfamily],
    [4, fullName],
    [6, psName],
    [16, safeName],
    [17, subfamily],
  ];
  for (const [nameID, str] of newValues) {
    preserved.push({
      platformID: 1, encodingID: 0, languageID: 0, nameID,
      raw: encodeMacRomanAscii(str),
    });
    preserved.push({
      platformID: 3, encodingID: 1, languageID: 0x0409, nameID,
      raw: encodeUtf16Be(str),
    });
  }

  preserved.sort((a, b) =>
    (a.platformID - b.platformID) ||
    (a.encodingID - b.encodingID) ||
    (a.languageID - b.languageID) ||
    (a.nameID - b.nameID),
  );

  const stringTotal = preserved.reduce((s, r) => s + r.raw.length, 0);
  const nameHeaderSize = 6 + preserved.length * 12;
  const newNameBytes = new Uint8Array(nameHeaderSize + stringTotal);
  const nv = new DataView(newNameBytes.buffer);
  nv.setUint16(0, 0, false);
  nv.setUint16(2, preserved.length, false);
  nv.setUint16(4, nameHeaderSize, false);
  let strCursor = 0;
  preserved.forEach((rec, idx) => {
    const off = 6 + idx * 12;
    nv.setUint16(off, rec.platformID, false);
    nv.setUint16(off + 2, rec.encodingID, false);
    nv.setUint16(off + 4, rec.languageID, false);
    nv.setUint16(off + 6, rec.nameID, false);
    nv.setUint16(off + 8, rec.raw.length, false);
    nv.setUint16(off + 10, strCursor, false);
    newNameBytes.set(rec.raw, nameHeaderSize + strCursor);
    strCursor += rec.raw.length;
  });

  const outTables = tables.map((t) => {
    if (t.tag === "name") return { tag: "name", data: newNameBytes };
    if (t.tag === "head") {
      const copy = new Uint8Array(t.data);
      if (copy.length >= 12) {
        copy[8] = 0; copy[9] = 0; copy[10] = 0; copy[11] = 0;
      }
      return { tag: "head", data: copy };
    }
    return { tag: t.tag, data: t.data };
  });
  if (!outTables.some((t) => t.tag === "name")) {
    outTables.push({ tag: "name", data: newNameBytes });
  }
  outTables.sort((a, b) => (a.tag < b.tag ? -1 : a.tag > b.tag ? 1 : 0));

  const n = outTables.length;
  const maxPow2 = Math.pow(2, Math.floor(Math.log2(n)));
  const searchRange = maxPow2 * 16;
  const entrySelector = Math.floor(Math.log2(n));
  const rangeShift = n * 16 - searchRange;

  const headerSize = 12 + n * 16;
  let totalSize = headerSize;
  for (const t of outTables) {
    totalSize += (t.data.length + 3) & ~3;
  }

  const out = new Uint8Array(totalSize);
  const ov = new DataView(out.buffer);
  ov.setUint32(0, sfntVersion, false);
  ov.setUint16(4, n, false);
  ov.setUint16(6, searchRange, false);
  ov.setUint16(8, entrySelector, false);
  ov.setUint16(10, rangeShift, false);

  let dataCursor = headerSize;
  let headOffset = -1;
  outTables.forEach((t, idx) => {
    const dirOff = 12 + idx * 16;
    for (let c = 0; c < 4; c++) out[dirOff + c] = t.tag.charCodeAt(c);
    ov.setUint32(dirOff + 4, calcSfntChecksum(t.data), false);
    ov.setUint32(dirOff + 8, dataCursor, false);
    ov.setUint32(dirOff + 12, t.data.length, false);
    if (t.tag === "head") headOffset = dataCursor;
    out.set(t.data, dataCursor);
    dataCursor += (t.data.length + 3) & ~3;
  });

  if (headOffset >= 0 && headOffset + 12 <= out.length) {
    const adj = (0xb1b0afba - calcSfntChecksum(out)) >>> 0;
    ov.setUint32(headOffset + 8, adj, false);
  }

  return out;
}

/**
 * Read unitsPerEm, ascent, descent from SFNT head/hhea tables to match
 * firmware stbtt_ScaleForPixelHeight ratio (with ttf_font.c clamp).
 */
export function readSfntVerticalRatio(bytes) {
  const fallback = { unitsPerEm: 1000, ascent: 980, descent: -300, ratio: 1.28 };
  const fmt = detectFontFormat(bytes);
  if (!fmt.ok) return fallback;
  try {
    const { tables } = parseSfntTables(bytes);
    const head = tables.find((t) => t.tag === "head");
    const hhea = tables.find((t) => t.tag === "hhea");
    if (!head || head.length < 20 || !hhea || hhea.length < 8) return fallback;
    const hv = new DataView(head.data.buffer, head.data.byteOffset, head.data.byteLength);
    const av = new DataView(hhea.data.buffer, hhea.data.byteOffset, hhea.data.byteLength);
    const unitsPerEm = hv.getUint16(18, false);
    const ascent = av.getInt16(4, false);
    const descent = av.getInt16(6, false);
    if (!unitsPerEm) return fallback;
    let ratio = (ascent - descent) / unitsPerEm;
    if (ratio > 1.48) ratio = 1.42;
    else if (ratio < 0.9 || !Number.isFinite(ratio)) ratio = 1.28;
    return { unitsPerEm, ascent, descent, ratio };
  } catch {
    return fallback;
  }
}

/**
 * Convert dpReader firmware book_px (40..90) and line adjustment (-70..+30%)
 * into exact 684x1216 virtual-screen CSS font-size & line-height.
 */
export function computeFirmwarePreviewMetrics(bookPx, lineAdjustPercent, vRatio = 1.28) {
  const clampedPx = Math.max(40, Math.min(90, Math.round(Number(bookPx) || 54)));
  const clampedLine = Math.max(-70, Math.min(30, Math.round((Number(lineAdjustPercent) ?? -20) / 10) * 10));
  const linePercent = 130 + clampedLine;
  const safeRatio = vRatio > 0.5 && vRatio < 2.5 ? vRatio : 1.28;
  return {
    bookPx: clampedPx,
    lineAdjustPercent: clampedLine,
    linePercent,
    cssFontSizePx: clampedPx / safeRatio,
    linePitchPx: (clampedPx * linePercent) / 100,
  };
}
