/**
 * Pure EPUB optimizer & multi-format book converter for E-Ink readers.
 * Optimized for Metalio Plus (684x1216) and E-Ink readers.
 * Zero DOM dependencies so it runs in both browser and Node tests.
 */
import { buildZip, unzipEntries } from "./zip-lite.js";

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder("utf-8");
const naturalCollator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });

const FONT_EXT_RE = /\.(ttf|otf|woff2?|eot)$/i;
const IMAGE_EXT_RE = /\.(jpe?g|png|webp|gif|bmp)$/i;
const XHTML_EXT_RE = /\.(x?html?|xml)$/i;

export function escapeXml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * Normalize Vietnamese text to NFC and clean CRLF / zero-width artifacts.
 */
export function normalizeVietnameseText(text = "") {
  return String(text)
    .replace(/\r\n?/g, "\n")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .normalize("NFC");
}

/**
 * Infer book title and author from a filename when embedded metadata is absent.
 */
export function parseTitleAuthorFromFilename(fileName = "") {
  let base = normalizeVietnameseText(String(fileName).replace(/\.[^.]+$/, ""));
  base = base
    .replace(/_eink$/i, "")
    .replace(/\s*\[[^\]]*(?:ebook|full|prc|epub|azw3|mobi|pdf)[^\]]*\]\s*/gi, " ")
    .replace(/_/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const dashParts = base.split(/\s+[-—–]\s+/);
  if (dashParts.length >= 2) {
    const left = dashParts[0].trim();
    const right = dashParts.slice(1).join(" - ").trim();
    if (left && right) {
      return { title: left, author: right };
    }
  }

  const parenMatch = /^(.*?)\s*\(([^()]{2,60})\)\s*$/.exec(base);
  if (parenMatch) {
    const candidateTitle = parenMatch[1].trim();
    const candidateAuthor = parenMatch[2].trim();
    const isNoise = /^(?:\d{4}|v\d+|full|prc|epub|mobi|azw3|pdf|eink|convert|converted)$/i.test(candidateAuthor);
    if (candidateTitle && !isNoise) {
      return { title: candidateTitle, author: candidateAuthor };
    }
    if (candidateTitle && isNoise) {
      return { title: candidateTitle, author: "" };
    }
  }

  return { title: base || "Untitled", author: "" };
}

/**
 * Extract book title and author from file bytes (.epub, .docx, .html, .txt, .md),
 * falling back cleanly to filename inference.
 */
export async function extractBookMetadata(fileName, bytes) {
  const fallback = parseTitleAuthorFromFilename(fileName);
  const lower = String(fileName || "").toLowerCase();
  let title = "";
  let author = "";

  try {
    if (lower.endsWith(".epub")) {
      const entries = await unzipEntries(bytes);
      const container = entries.find((e) => e.name === "META-INF/container.xml");
      let opfPath = entries.find((e) => e.name.endsWith(".opf"))?.name || "";
      if (container) {
        const m = /full-path="([^"]+\.opf)"/i.exec(textDecoder.decode(container.data));
        if (m) opfPath = m[1];
      }
      const opfEntry = entries.find((e) => e.name === opfPath);
      if (opfEntry) {
        const opf = normalizeVietnameseText(textDecoder.decode(opfEntry.data));
        const tM = /<dc:title\b[^>]*>([\s\S]*?)<\/dc:title>/i.exec(opf);
        const aM = /<dc:creator\b[^>]*>([\s\S]*?)<\/dc:creator>/i.exec(opf);
        if (tM) title = unescapeXml(tM[1].replace(/<[^>]+>/g, "")).trim();
        if (aM) author = unescapeXml(aM[1].replace(/<[^>]+>/g, "")).trim();
      }
    } else if (lower.endsWith(".docx")) {
      const entries = await unzipEntries(bytes);
      const core = entries.find((e) => e.name === "docProps/core.xml");
      if (core) {
        const xml = normalizeVietnameseText(textDecoder.decode(core.data));
        const tM = /<dc:title\b[^>]*>([\s\S]*?)<\/dc:title>/i.exec(xml);
        const aM = /<dc:creator\b[^>]*>([\s\S]*?)<\/dc:creator>/i.exec(xml);
        if (tM) title = unescapeXml(tM[1].replace(/<[^>]+>/g, "")).trim();
        if (aM) author = unescapeXml(aM[1].replace(/<[^>]+>/g, "")).trim();
      }
    } else if (lower.endsWith(".html") || lower.endsWith(".htm")) {
      const html = normalizeVietnameseText(textDecoder.decode(bytes.subarray(0, Math.min(bytes.length, 16384))));
      const tM = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html);
      const aM = /<meta\b[^>]*name=["']author["'][^>]*content=["']([^"']+)["']/i.exec(html) ||
        /<meta\b[^>]*content=["']([^"']+)["'][^>]*name=["']author["']/i.exec(html);
      if (tM) title = unescapeXml(tM[1].replace(/<[^>]+>/g, "")).trim();
      if (aM) author = unescapeXml(aM[1]).trim();
    } else if (/\.(txt|md|markdown)$/i.test(lower)) {
      const head = normalizeVietnameseText(textDecoder.decode(bytes.subarray(0, Math.min(bytes.length, 4096))));
      const lines = head.split("\n").slice(0, 12);
      for (const ln of lines) {
        const aM = /^(?:tác giả|tac gia|author)\s*[:\-]\s*(.{1,80})$/i.exec(ln.trim());
        if (aM) {
          author = aM[1].trim();
          break;
        }
      }
    }
  } catch {
    // Fall back to filename metadata on malformed archives
  }

  return {
    title: normalizeVietnameseText(title || fallback.title).trim(),
    author: normalizeVietnameseText(author || fallback.author).trim(),
  };
}

function stripCssBlock(css, atRuleRe) {
  let out = "";
  let i = 0;
  while (i < css.length) {
    const rest = css.slice(i);
    const match = atRuleRe.exec(rest);
    if (!match) {
      out += rest;
      break;
    }
    const start = i + match.index;
    out += css.slice(i, start);
    const braceStart = css.indexOf("{", start);
    if (braceStart === -1) {
      out += css.slice(start);
      break;
    }
    let depth = 1;
    let j = braceStart + 1;
    while (j < css.length && depth > 0) {
      if (css[j] === "{") depth++;
      else if (css[j] === "}") depth--;
      j++;
    }
    i = j;
  }
  return out;
}

/**
 * Clean CSS for E-Ink: remove @font-face, forced font-family, colors, etc.
 */
export function cleanCssForEink(cssText, opts = {}) {
  const {
    stripFontFaces = true,
    stripFontFamily = true,
    stripFontSize = true,
    stripColors = true,
    stripMargins = false,
    stripLineHeight = false,
    appendEinkBase = true,
  } = opts;

  let css = opts.normalizeNfc !== false ? normalizeVietnameseText(cssText) : String(cssText || "");
  if (stripFontFaces) {
    css = stripCssBlock(css, /@font-face\b/i);
  }
  const props = [];
  if (stripFontFamily) props.push("font-family");
  if (stripFontSize) props.push("font-size");
  if (stripColors) props.push("color", "background-color", "background");
  if (stripMargins) props.push("margin(?:-(?:top|right|bottom|left))?", "padding(?:-(?:top|right|bottom|left))?");
  if (stripLineHeight) props.push("line-height");

  if (props.length > 0) {
    const propRe = new RegExp(`(^|[;{])\\s*(?:${props.join("|")})\\s*:[^;{}]*;?`, "gi");
    let prev;
    do {
      prev = css;
      css = css.replace(propRe, (_, lead) => (lead === "{" ? "{" : lead === ";" ? ";" : ""));
    } while (css !== prev);
    css = css.replace(/\{(\s*;)+/g, "{");
  }
  css = css.replace(/\n{3,}/g, "\n\n").trim();
  if (appendEinkBase) {
    css += (css ? "\n" : "") + "img, svg { max-width: 100%; height: auto; }\n";
  }
  return css;
}

function cleanInlineStyle(styleValue, opts) {
  const propsToDrop = new Set();
  if (opts.stripFontFamily) propsToDrop.add("font-family");
  if (opts.stripFontSize) propsToDrop.add("font-size");
  if (opts.stripColors) {
    propsToDrop.add("color");
    propsToDrop.add("background-color");
    propsToDrop.add("background");
  }
  if (opts.stripLineHeight) propsToDrop.add("line-height");
  const kept = [];
  for (const decl of styleValue.split(";")) {
    const colon = decl.indexOf(":");
    if (colon === -1) continue;
    const prop = decl.slice(0, colon).trim().toLowerCase();
    if (!prop || propsToDrop.has(prop)) continue;
    kept.push(decl.trim());
  }
  return kept.join("; ");
}

/**
 * Clean XHTML content: normalize Vietnamese NFC, strip inline font/color styles, rewrite image paths.
 */
export function cleanXhtmlForEink(xhtml, opts = {}, pathMap = null) {
  let out = opts.normalizeNfc !== false ? normalizeVietnameseText(xhtml) : String(xhtml || "");
  if (opts.stripInlineStyles !== false) {
    out = out.replace(/\sstyle=(["'])(.*?)\1/gis, (_, quote, val) => {
      const cleaned = cleanInlineStyle(val, opts);
      return cleaned ? ` style=${quote}${cleaned}${quote}` : "";
    });
    out = out.replace(/<font\b[^>]*>/gi, (tag) => tag.replace(/\s+(?:color|face|size)=(["']).*?\1/gi, ""));
  }
  if (pathMap && pathMap.size > 0) {
    for (const [oldRel, newRel] of pathMap.entries()) {
      if (oldRel === newRel) continue;
      const oldBase = oldRel.split("/").pop();
      const newBase = newRel.split("/").pop();
      if (oldBase && newBase && oldBase !== newBase) {
        out = out.split(oldBase).join(newBase);
      }
    }
  }
  return out;
}

const HEADING_RE = /^(?:chương|chuong|hồi|hoi|phần|phan|quyển|quyen|tập|tap|tiết|tiet|chapter|part|book|section|prologue|epilogue|lời mở đầu|mở đầu|lời nói đầu|lời kết|ngoại truyện|phụ lục)\b[^\n]{0,80}$/iu;
const ROMAN_HEADING_RE = /^(?:[IVXLCDM]{1,6}|[0-9]{1,3})\s*[.\-:]\s+[^\n]{1,80}$/;

function wrapParagraphsHtml(paragraphs) {
  return paragraphs
    .map((p) => `<p>${escapeXml(p.trim())}</p>`)
    .join("\n    ");
}

/**
 * Split plain text into structured chapters using Vietnamese & English heading rules.
 */
export function splitTextIntoChapters(rawText, fallbackTitle = "Chương 1") {
  const text = normalizeVietnameseText(rawText);
  const lines = text.split("\n");
  const chapters = [];
  let curTitle = "";
  let curParas = [];
  let paraBuf = [];

  const flushPara = () => {
    if (paraBuf.length > 0) {
      curParas.push(paraBuf.join(" ").replace(/\s+/g, " ").trim());
      paraBuf = [];
    }
  };

  const flushChapter = () => {
    flushPara();
    if (curParas.length > 0 || curTitle) {
      const title = curTitle || (chapters.length === 0 ? fallbackTitle : `Phần ${chapters.length + 1}`);
      chapters.push({
        title,
        bodyHtml: `<h2>${escapeXml(title)}</h2>\n    ${wrapParagraphsHtml(curParas)}`,
      });
    }
    curTitle = "";
    curParas = [];
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushPara();
      continue;
    }
    if (line.length <= 90 && (HEADING_RE.test(line) || ROMAN_HEADING_RE.test(line))) {
      flushPara();
      if (curParas.length > 0 || curTitle) {
        flushChapter();
      }
      curTitle = line;
    } else {
      paraBuf.push(line);
    }
  }
  flushChapter();

  if (chapters.length === 1 && curParas.length === 0) {
    const pCount = (chapters[0].bodyHtml.match(/<p>/g) || []).length;
    if (pCount > 180) {
      const allParas = chapters[0].bodyHtml.match(/<p>[\s\S]*?<\/p>/g) || [];
      const chunked = [];
      for (let i = 0; i < allParas.length; i += 120) {
        const num = chunked.length + 1;
        const title = `${fallbackTitle} (${num})`;
        chunked.push({
          title,
          bodyHtml: `<h2>${escapeXml(title)}</h2>\n    ${allParas.slice(i, i + 120).join("\n    ")}`,
        });
      }
      return chunked;
    }
  }
  return chapters.length > 0 ? chapters : [{ title: fallbackTitle, bodyHtml: `<h2>${escapeXml(fallbackTitle)}</h2><p></p>` }];
}

function renderInlineMarkdown(text) {
  let s = escapeXml(text);
  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return s;
}

export function markdownToChapters(mdText, fallbackTitle = "Chương 1") {
  const lines = normalizeVietnameseText(mdText).split("\n");
  const chapters = [];
  let curTitle = "";
  let blocks = [];
  let listItems = [];

  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push(`<ul>\n      ${listItems.map((li) => `<li>${renderInlineMarkdown(li)}</li>`).join("\n      ")}\n    </ul>`);
      listItems = [];
    }
  };
  const flushChapter = () => {
    flushList();
    if (blocks.length > 0 || curTitle) {
      const title = curTitle || (chapters.length === 0 ? fallbackTitle : `Phần ${chapters.length + 1}`);
      chapters.push({ title, bodyHtml: `<h2>${escapeXml(title)}</h2>\n    ${blocks.join("\n    ")}` });
    }
    curTitle = "";
    blocks = [];
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushList();
      continue;
    }
    const hMatch = /^(#{1,2})\s+(.+)$/.exec(line);
    if (hMatch) {
      if (blocks.length > 0 || curTitle) flushChapter();
      curTitle = hMatch[2].trim();
      continue;
    }
    const subMatch = /^#{3,6}\s+(.+)$/.exec(line);
    if (subMatch) {
      flushList();
      blocks.push(`<h3>${renderInlineMarkdown(subMatch[1].trim())}</h3>`);
      continue;
    }
    if (/^[-*_]{3,}$/.test(line)) {
      flushList();
      blocks.push("<hr/>");
      continue;
    }
    const listMatch = /^(?:[-*+]|\d+\.)\s+(.+)$/.exec(line);
    if (listMatch) {
      listItems.push(listMatch[1]);
      continue;
    }
    flushList();
    if (line.startsWith(">")) {
      blocks.push(`<blockquote><p>${renderInlineMarkdown(line.slice(1).trim())}</p></blockquote>`);
    } else {
      blocks.push(`<p>${renderInlineMarkdown(line)}</p>`);
    }
  }
  flushChapter();
  return chapters.length > 0 ? chapters : [{ title: fallbackTitle, bodyHtml: `<h2>${escapeXml(fallbackTitle)}</h2><p></p>` }];
}

export function htmlToChapters(htmlText, fallbackTitle = "Chương 1") {
  const norm = normalizeVietnameseText(htmlText);
  const titleMatch = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(norm);
  const docTitle = titleMatch ? titleMatch[1].replace(/<[^>]+>/g, "").trim() : fallbackTitle;
  const bodyMatch = /<body[^>]*>([\s\S]*?)<\/body>/i.exec(norm);
  let body = bodyMatch ? bodyMatch[1] : norm;
  body = body
    .replace(/<(script|style|noscript|iframe|svg)[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/\sstyle=(["']).*?\1/gi, "")
    .replace(/<br\s*>/gi, "<br/>")
    .replace(/<hr\s*>/gi, "<hr/>");

  const parts = body.split(/(?=<h[12]\b[^>]*>)/i).filter((s) => s.trim());
  const chapters = parts.map((part, idx) => {
    const hm = /<h[12]\b[^>]*>([\s\S]*?)<\/h[12]>/i.exec(part);
    const title = hm ? hm[1].replace(/<[^>]+>/g, "").trim() : `${docTitle || fallbackTitle} (${idx + 1})`;
    return { title: title || fallbackTitle, bodyHtml: part.trim() };
  });
  return {
    title: docTitle || fallbackTitle,
    chapters: chapters.length > 0 ? chapters : [{ title: docTitle || fallbackTitle, bodyHtml: body.trim() || "<p></p>" }],
  };
}

function unescapeXml(s = "") {
  return s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

export async function docxToChapters(bytes, fallbackTitle = "Chương 1", imageProcessor = null) {
  const entries = await unzipEntries(bytes);
  const docEntry = entries.find((e) => e.name === "word/document.xml");
  if (!docEntry) throw new Error("Invalid DOCX: missing word/document.xml");
  const docXml = normalizeVietnameseText(textDecoder.decode(docEntry.data));

  const relsEntry = entries.find((e) => e.name === "word/_rels/document.xml.rels");
  const relMap = new Map();
  if (relsEntry) {
    const relsXml = textDecoder.decode(relsEntry.data);
    for (const m of relsXml.matchAll(/<Relationship\b[^>]*Id="([^"]+)"[^>]*Target="([^"]+)"/g)) {
      relMap.set(m[1], m[2]);
    }
  }

  const images = [];
  const imgRelToName = new Map();
  for (const [rId, target] of relMap.entries()) {
    const normTarget = target.startsWith("word/") ? target : `word/${target.replace(/^\/+/, "")}`;
    const media = entries.find((e) => e.name === normTarget);
    if (!media || !IMAGE_EXT_RE.test(normTarget)) continue;
    let imgBytes = media.data;
    let ext = normTarget.split(".").pop().toLowerCase();
    let mime = ext === "png" ? "image/png" : "image/jpeg";
    if (imageProcessor) {
      const processed = await imageProcessor(media.data, mime, normTarget, false);
      imgBytes = processed.bytes;
      mime = processed.mime;
      ext = processed.ext;
    }
    const outName = `docx_${images.length + 1}.${ext}`;
    images.push({ name: outName, bytes: imgBytes, mime });
    imgRelToName.set(rId, outName);
  }

  const chapters = [];
  let curTitle = "";
  let blocks = [];
  const flush = () => {
    if (blocks.length > 0 || curTitle) {
      const title = curTitle || (chapters.length === 0 ? fallbackTitle : `Phần ${chapters.length + 1}`);
      chapters.push({ title, bodyHtml: `<h2>${escapeXml(title)}</h2>\n    ${blocks.join("\n    ")}` });
    }
    curTitle = "";
    blocks = [];
  };

  for (const pMatch of docXml.matchAll(/<w:p\b[\s\S]*?<\/w:p>/g)) {
    const pXml = pMatch[0];
    const styleMatch = /<w:pStyle\b[^>]*w:val="([^"]+)"/i.exec(pXml);
    const styleVal = styleMatch ? styleMatch[1] : "";
    const isHeading = /^(?:Heading[12]|Title|Tiêuđề)/i.test(styleVal);

    const embedMatch = /r:embed="([^"]+)"/i.exec(pXml);
    if (embedMatch && imgRelToName.has(embedMatch[1])) {
      const imgFile = imgRelToName.get(embedMatch[1]);
      blocks.push(`<p class="img-wrap"><img src="../Images/${escapeXml(imgFile)}" alt=""/></p>`);
    }

    const texts = [];
    for (const rMatch of pXml.matchAll(/<w:r\b[\s\S]*?<\/w:r>/g)) {
      const rXml = rMatch[0];
      const bold = /<w:b\b(?![^>]*w:val="0")/i.test(rXml);
      const italic = /<w:i\b(?![^>]*w:val="0")/i.test(rXml);
      let rText = "";
      for (const tMatch of rXml.matchAll(/<w:t\b[^>]*>([\s\S]*?)<\/w:t>/g)) {
        rText += unescapeXml(tMatch[1]);
      }
      if (!rText) continue;
      let escaped = escapeXml(rText);
      if (bold) escaped = `<strong>${escaped}</strong>`;
      if (italic) escaped = `<em>${escaped}</em>`;
      texts.push(escaped);
    }
    const joined = texts.join("").trim();
    if (!joined) continue;

    if (isHeading) {
      if (blocks.length > 0 || curTitle) flush();
      curTitle = joined.replace(/<[^>]+>/g, "");
    } else {
      blocks.push(`<p>${joined}</p>`);
    }
  }
  flush();

  return {
    title: fallbackTitle,
    chapters: chapters.length > 0 ? chapters : [{ title: fallbackTitle, bodyHtml: "<p></p>" }],
    images,
  };
}

function buildChapterXhtml(title, bodyHtml, cssHref = "../styles/eink.css", lang = "vi") {
  return `<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="${escapeXml(lang)}" lang="${escapeXml(lang)}">
<head>
  <meta charset="utf-8"/>
  <title>${escapeXml(title)}</title>
  <link rel="stylesheet" type="text/css" href="${escapeXml(cssHref)}"/>
</head>
<body>
  <section>
    ${bodyHtml}
  </section>
</body>
</html>
`;
}

/**
 * Build a clean EPUB 2 + EPUB 3 archive with uncompressed mimetype first.
 */
export async function buildEpubFromChapters({
  title = "Untitled",
  author = "dpReader",
  language = "vi",
  chapters = [],
  images = [],
  coverBytes = null,
  coverMime = "image/jpeg",
}) {
  const cleanTitle = normalizeVietnameseText(title || "Untitled");
  const cleanAuthor = normalizeVietnameseText(author || "dpReader");
  const uuid = `urn:uuid:dpreader-${Date.now().toString(16)}`;

  const entries = [
    { name: "mimetype", data: "application/epub+zip", store: true },
    {
      name: "META-INF/container.xml",
      data: `<?xml version="1.0" encoding="utf-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
  </rootfiles>
</container>
`,
    },
    {
      name: "OEBPS/styles/eink.css",
      data: `body { line-height: 1.55; margin: 0; padding: 0; }\np { text-indent: 1.2em; margin: 0.35em 0; }\nh1, h2, h3 { text-align: center; line-height: 1.3; margin: 0.9em 0 0.6em; }\nimg { max-width: 100%; height: auto; display: block; margin: 0.5em auto; }\n.img-wrap { text-indent: 0; text-align: center; }\n`,
    },
  ];

  const manifestItems = [
    `<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>`,
    `<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>`,
    `<item id="css" href="styles/eink.css" media-type="text/css"/>`,
  ];
  const spineRefs = [];
  const navPoints = [];
  const navLinks = [];

  if (coverBytes) {
    const ext = coverMime === "image/png" ? "png" : "jpg";
    const coverHref = `Images/cover.${ext}`;
    entries.push({ name: `OEBPS/${coverHref}`, data: coverBytes });
    manifestItems.push(
      `<item id="cover-img" href="${coverHref}" media-type="${coverMime}" properties="cover-image"/>`,
    );
    const coverPage = buildChapterXhtml(
      cleanTitle,
      `<p class="img-wrap"><img src="../${coverHref}" alt="${escapeXml(cleanTitle)}"/></p>`,
      "../styles/eink.css",
      language,
    );
    entries.push({ name: "OEBPS/Text/cover.xhtml", data: coverPage });
    manifestItems.push(`<item id="cover-page" href="Text/cover.xhtml" media-type="application/xhtml+xml"/>`);
    spineRefs.push(`<itemref idref="cover-page"/>`);
  }

  images.forEach((img, idx) => {
    const href = `Images/${img.name}`;
    entries.push({ name: `OEBPS/${href}`, data: img.bytes });
    manifestItems.push(`<item id="img_${idx + 1}" href="${escapeXml(href)}" media-type="${escapeXml(img.mime)}"/>`);
  });

  chapters.forEach((ch, idx) => {
    const num = String(idx + 1).padStart(3, "0");
    const id = `ch_${num}`;
    const href = `Text/${id}.xhtml`;
    const chTitle = normalizeVietnameseText(ch.title || `Chương ${idx + 1}`);
    entries.push({
      name: `OEBPS/${href}`,
      data: buildChapterXhtml(chTitle, ch.bodyHtml, "../styles/eink.css", language),
    });
    manifestItems.push(`<item id="${id}" href="${href}" media-type="application/xhtml+xml"/>`);
    spineRefs.push(`<itemref idref="${id}"/>`);
    navPoints.push(
      `<navPoint id="np_${num}" playOrder="${idx + 1}"><navLabel><text>${escapeXml(chTitle)}</text></navLabel><content src="${href}"/></navPoint>`,
    );
    navLinks.push(`<li><a href="${href}">${escapeXml(chTitle)}</a></li>`);
  });

  const navXhtml = `<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="${escapeXml(language)}" lang="${escapeXml(language)}">
<head><meta charset="utf-8"/><title>Mục lục</title></head>
<body>
  <nav epub:type="toc" id="toc">
    <h1>Mục lục</h1>
    <ol>${navLinks.join("")}</ol>
  </nav>
</body>
</html>
`;
  entries.push({ name: "OEBPS/nav.xhtml", data: navXhtml });

  const tocNcx = `<?xml version="1.0" encoding="utf-8"?>
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">
  <head>
    <meta name="dtb:uid" content="${uuid}"/>
    <meta name="dtb:depth" content="1"/>
  </head>
  <docTitle><text>${escapeXml(cleanTitle)}</text></docTitle>
  <navMap>${navPoints.join("")}</navMap>
</ncx>
`;
  entries.push({ name: "OEBPS/toc.ncx", data: tocNcx });

  const opf = `<?xml version="1.0" encoding="utf-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="bookid">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:identifier id="bookid">${uuid}</dc:identifier>
    <dc:title>${escapeXml(cleanTitle)}</dc:title>
    <dc:creator>${escapeXml(cleanAuthor)}</dc:creator>
    <dc:language>${escapeXml(language)}</dc:language>
    ${coverBytes ? '<meta name="cover" content="cover-img"/>' : ""}
  </metadata>
  <manifest>${manifestItems.join("\n    ")}</manifest>
  <spine toc="ncx">${spineRefs.join("\n    ")}</spine>
</package>
`;
  entries.push({ name: "OEBPS/content.opf", data: opf });

  return buildZip(entries);
}

function replaceExt(filePath, newExt) {
  const dot = filePath.lastIndexOf(".");
  return (dot === -1 ? filePath : filePath.slice(0, dot)) + "." + newExt;
}

function guessMimeFromExt(name) {
  const lower = name.toLowerCase();
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".webp")) return "image/webp";
  if (lower.endsWith(".gif")) return "image/gif";
  if (lower.endsWith(".bmp")) return "image/bmp";
  return "image/jpeg";
}

/**
 * Optimize an existing EPUB archive for E-Ink readers.
 */
export async function optimizeEpub(epubBytes, opts = {}, imageProcessor = null) {
  const entries = await unzipEntries(epubBytes);
  const container = entries.find((e) => e.name === "META-INF/container.xml");
  let opfPath = entries.find((e) => e.name.endsWith(".opf"))?.name || "";
  if (container) {
    const cXml = textDecoder.decode(container.data);
    const m = /full-path="([^"]+\.opf)"/i.exec(cXml);
    if (m) opfPath = m[1];
  }
  const opfEntry = entries.find((e) => e.name === opfPath);
  let opfText = opfEntry ? normalizeVietnameseText(textDecoder.decode(opfEntry.data)) : "";

  let coverHint = "";
  const coverMeta = /<meta\b[^>]*name=["']cover["'][^>]*content=["']([^"']+)["']/i.exec(opfText);
  if (coverMeta) coverHint = coverMeta[1];

  const stats = {
    originalBytes: epubBytes.byteLength,
    optimizedBytes: 0,
    fontsRemoved: 0,
    imagesProcessed: 0,
    imagesRotated: 0,
    xhtmlCleaned: 0,
    cssCleaned: 0,
    chaptersCount: 0,
    title: "",
    author: "",
  };

  const titleM = /<dc:title[^>]*>([\s\S]*?)<\/dc:title>/i.exec(opfText);
  const authorM = /<dc:creator[^>]*>([\s\S]*?)<\/dc:creator>/i.exec(opfText);
  stats.title = titleM ? titleM[1].replace(/<[^>]+>/g, "").trim() : "";
  stats.author = authorM ? authorM[1].replace(/<[^>]+>/g, "").trim() : "";

  const stripFonts = opts.stripFonts !== false;
  const pathMap = new Map();
  const mimeMap = new Map();
  const droppedNames = new Set();

  const processedEntries = [];

  for (const entry of entries) {
    if (entry.name === "mimetype") continue;
    if (stripFonts && FONT_EXT_RE.test(entry.name)) {
      stats.fontsRemoved++;
      droppedNames.add(entry.name);
      continue;
    }
    if (IMAGE_EXT_RE.test(entry.name) && imageProcessor) {
      const mime = guessMimeFromExt(entry.name);
      const isCover = /cover/i.test(entry.name) || (coverHint && opfText.includes(coverHint) && entry.name.includes(coverHint));
      const res = await imageProcessor(entry.data, mime, entry.name, isCover);
      const newName = res.ext ? replaceExt(entry.name, res.ext) : entry.name;
      pathMap.set(entry.name, newName);
      mimeMap.set(entry.name, res.mime);
      stats.imagesProcessed++;
      if (res.rotated) stats.imagesRotated++;
      processedEntries.push({ name: newName, data: res.bytes });
      continue;
    }
    processedEntries.push({ name: entry.name, data: entry.data });
  }

  const finalEntries = [{ name: "mimetype", data: "application/epub+zip", store: true }];

  for (const item of processedEntries) {
    if (item.name === opfPath && opfText) {
      let updatedOpf = opfText;
      if (stripFonts) {
        updatedOpf = updatedOpf.replace(/<item\b[^>]*href=["'][^"']*\.(?:ttf|otf|woff2?|eot)["'][^>]*\/?>\s*/gi, "");
      }
      for (const [oldPath, newPath] of pathMap.entries()) {
        const oldBase = oldPath.split("/").pop();
        const newBase = newPath.split("/").pop();
        const newMime = mimeMap.get(oldPath);
        if (oldBase && newBase && oldBase !== newBase) {
          updatedOpf = updatedOpf.split(oldBase).join(newBase);
        }
        if (newMime && newBase) {
          const escaped = newBase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          const hrefMatchRe = new RegExp(`\\bhref=(["'])[^"']*${escaped}\\1`, "i");
          updatedOpf = updatedOpf.replace(/<item\b[^>]*>/gi, (tag) => {
            if (!hrefMatchRe.test(tag)) return tag;
            return tag.replace(/(\bmedia-type=(["']))([^"']+)(\2)/i, `$1${newMime}$4`);
          });
        }
      }
      if (opts.overrideTitle) {
        if (/<dc:title\b[^>]*>[\s\S]*?<\/dc:title>/i.test(updatedOpf)) {
          updatedOpf = updatedOpf.replace(/<dc:title\b[^>]*>[\s\S]*?<\/dc:title>/i, `<dc:title>${escapeXml(opts.overrideTitle)}</dc:title>`);
        } else {
          updatedOpf = updatedOpf.replace(/<\/metadata>/i, `  <dc:title>${escapeXml(opts.overrideTitle)}</dc:title>\n  </metadata>`);
        }
        stats.title = opts.overrideTitle;
      }
      if (opts.overrideAuthor) {
        if (/<dc:creator\b[^>]*>[\s\S]*?<\/dc:creator>/i.test(updatedOpf)) {
          updatedOpf = updatedOpf.replace(/<dc:creator\b[^>]*>[\s\S]*?<\/dc:creator>/i, `<dc:creator>${escapeXml(opts.overrideAuthor)}</dc:creator>`);
        } else {
          updatedOpf = updatedOpf.replace(/<\/metadata>/i, `  <dc:creator>${escapeXml(opts.overrideAuthor)}</dc:creator>\n  </metadata>`);
        }
        stats.author = opts.overrideAuthor;
      }
      finalEntries.push({ name: item.name, data: updatedOpf });
      continue;
    }

    if (/\.css$/i.test(item.name)) {
      const css = cleanCssForEink(textDecoder.decode(item.data), opts);
      stats.cssCleaned++;
      finalEntries.push({ name: item.name, data: css });
      continue;
    }

    if (XHTML_EXT_RE.test(item.name) && item.name !== "META-INF/container.xml") {
      const cleaned = cleanXhtmlForEink(textDecoder.decode(item.data), opts, pathMap);
      if (/\.x?html?$/i.test(item.name)) {
        stats.xhtmlCleaned++;
        stats.chaptersCount++;
      }
      finalEntries.push({ name: item.name, data: cleaned });
      continue;
    }

    finalEntries.push(item);
  }

  const outBytes = await buildZip(finalEntries);
  stats.optimizedBytes = outBytes.byteLength;
  return { bytes: outBytes, stats };
}

function decodeTextAuto(bytes) {
  if (bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0xfe) {
    return new TextDecoder("utf-16le").decode(bytes.subarray(2));
  }
  if (bytes.length >= 2 && bytes[0] === 0xfe && bytes[1] === 0xff) {
    return new TextDecoder("utf-16be").decode(bytes.subarray(2));
  }
  return textDecoder.decode(bytes);
}

/**
 * Convert or optimize .epub, .txt, .md, .html, .docx, .cbz into an E-Ink EPUB.
 */
export async function convertBookToEpub(fileName, bytes, opts = {}, imageProcessor = null, autoCoverGenerator = null) {
  const lower = fileName.toLowerCase();
  const baseName = fileName.replace(/\.[^.]+$/, "");
  const title = normalizeVietnameseText(opts.overrideTitle || baseName);
  const author = normalizeVietnameseText(opts.overrideAuthor || "dpReader");
  const language = opts.language || "vi";

  if (lower.endsWith(".epub")) {
    return optimizeEpub(bytes, opts, imageProcessor);
  }

  let chapters = [];
  let images = [];
  let coverBytes = opts.coverBytes || null;
  let coverMime = opts.coverMime || "image/jpeg";
  if (coverBytes && imageProcessor) {
    const covRes = await imageProcessor(coverBytes, coverMime, "cover", true);
    coverBytes = covRes.bytes;
    coverMime = covRes.mime;
  }

  if (lower.endsWith(".txt")) {
    chapters = splitTextIntoChapters(decodeTextAuto(bytes), title);
  } else if (lower.endsWith(".md") || lower.endsWith(".markdown")) {
    chapters = markdownToChapters(decodeTextAuto(bytes), title);
  } else if (lower.endsWith(".html") || lower.endsWith(".htm")) {
    const parsed = htmlToChapters(decodeTextAuto(bytes), title);
    chapters = parsed.chapters;
  } else if (lower.endsWith(".docx")) {
    const parsed = await docxToChapters(bytes, title, imageProcessor);
    chapters = parsed.chapters;
    images = parsed.images;
  } else if (lower.endsWith(".cbz")) {
    const entries = await unzipEntries(bytes);
    const imgEntries = entries
      .filter((e) => IMAGE_EXT_RE.test(e.name) && !e.name.startsWith("__MACOSX/"))
      .sort((a, b) => naturalCollator.compare(a.name, b.name));
    if (imgEntries.length === 0) throw new Error("CBZ archive has no supported images");
    for (let i = 0; i < imgEntries.length; i++) {
      const entry = imgEntries[i];
      let imgBytes = entry.data;
      let ext = entry.name.split(".").pop().toLowerCase();
      let mime = guessMimeFromExt(entry.name);
      if (imageProcessor) {
        const res = await imageProcessor(entry.data, mime, entry.name, i === 0);
        imgBytes = res.bytes;
        mime = res.mime;
        ext = res.ext;
      }
      const outName = `page_${String(i + 1).padStart(4, "0")}.${ext}`;
      if (i === 0 && !coverBytes) {
        coverBytes = imgBytes;
        coverMime = mime;
      }
      images.push({ name: outName, bytes: imgBytes, mime });
      chapters.push({
        title: `Trang ${i + 1}`,
        bodyHtml: `<p class="img-wrap"><img src="../Images/${escapeXml(outName)}" alt="Trang ${i + 1}"/></p>`,
      });
    }
  } else {
    throw new Error(`Unsupported book format: ${fileName}`);
  }

  if (!coverBytes && opts.generateCover && autoCoverGenerator) {
    const generated = await autoCoverGenerator(title, author);
    if (generated) {
      coverBytes = generated.bytes;
      coverMime = generated.mime;
    }
  }

  const outBytes = await buildEpubFromChapters({
    title,
    author,
    language,
    chapters,
    images,
    coverBytes,
    coverMime,
  });

  return {
    bytes: outBytes,
    stats: {
      originalBytes: bytes.byteLength,
      optimizedBytes: outBytes.byteLength,
      fontsRemoved: 0,
      imagesProcessed: images.length,
      imagesRotated: 0,
      xhtmlCleaned: chapters.length,
      cssCleaned: 1,
      chaptersCount: chapters.length,
      title,
      author,
    },
  };
}
