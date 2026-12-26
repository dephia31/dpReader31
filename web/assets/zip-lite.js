/**
 * Zero-dependency ZIP reader/writer for dpReader Web Flash Tools.
 * Supports Store (method 0) and Deflate (method 8 via Web Streams API).
 * Works in modern browsers and Node 20+.
 */

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder("utf-8");

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

export function crc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

async function runStreamTransform(bytes, stream) {
  const writer = stream.writable.getWriter();
  const writePromise = writer.write(bytes).then(() => writer.close());
  const reader = stream.readable.getReader();
  const chunks = [];
  let total = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    chunks.push(value);
    total += value.byteLength;
  }
  await writePromise;
  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return out;
}

async function deflateRaw(bytes) {
  return runStreamTransform(bytes, new CompressionStream("deflate-raw"));
}

async function inflateRaw(bytes) {
  return runStreamTransform(bytes, new DecompressionStream("deflate-raw"));
}

function toDosTimeDate(date = new Date()) {
  const year = Math.max(1980, date.getFullYear());
  const dosTime =
    ((date.getHours() & 0x1f) << 11) |
    ((date.getMinutes() & 0x3f) << 5) |
    ((date.getSeconds() >> 1) & 0x1f);
  const dosDate =
    (((year - 1980) & 0x7f) << 9) |
    (((date.getMonth() + 1) & 0x0f) << 5) |
    (date.getDate() & 0x1f);
  return { dosTime, dosDate };
}

function normalizeBytes(input) {
  if (input instanceof Uint8Array) return input;
  if (input instanceof ArrayBuffer) return new Uint8Array(input);
  if (ArrayBuffer.isView(input)) {
    return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
  }
  if (typeof input === "string") return textEncoder.encode(input);
  throw new TypeError("Unsupported input type for zip-lite");
}

function findEocdOffset(bytes) {
  const minOffset = Math.max(0, bytes.length - 65557);
  for (let i = bytes.length - 22; i >= minOffset; i--) {
    if (
      bytes[i] === 0x50 &&
      bytes[i + 1] === 0x4b &&
      bytes[i + 2] === 0x05 &&
      bytes[i + 3] === 0x06
    ) {
      return i;
    }
  }
  throw new Error("Invalid ZIP: End of Central Directory not found");
}

/**
 * Parse a ZIP archive and return decoded entries.
 * @param {ArrayBuffer|Uint8Array} input
 * @returns {Promise<Array<{name: string, data: Uint8Array, method: number}>>}
 */
export async function unzipEntries(input) {
  const bytes = normalizeBytes(input);
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const eocdOffset = findEocdOffset(bytes);
  const entryCount = view.getUint16(eocdOffset + 10, true);
  const cdOffset = view.getUint32(eocdOffset + 16, true);

  const entries = [];
  let cursor = cdOffset;
  for (let i = 0; i < entryCount; i++) {
    if (view.getUint32(cursor, true) !== 0x02014b50) {
      throw new Error("Invalid ZIP: bad Central Directory signature");
    }
    const method = view.getUint16(cursor + 10, true);
    const compressedSize = view.getUint32(cursor + 20, true);
    const nameLen = view.getUint16(cursor + 28, true);
    const extraLen = view.getUint16(cursor + 30, true);
    const commentLen = view.getUint16(cursor + 32, true);
    const localOffset = view.getUint32(cursor + 42, true);
    const nameBytes = bytes.subarray(cursor + 46, cursor + 46 + nameLen);
    const name = textDecoder.decode(nameBytes);
    cursor += 46 + nameLen + extraLen + commentLen;

    if (name.endsWith("/")) continue;

    if (view.getUint32(localOffset, true) !== 0x04034b50) {
      throw new Error(`Invalid ZIP: bad Local File Header for ${name}`);
    }
    const localNameLen = view.getUint16(localOffset + 26, true);
    const localExtraLen = view.getUint16(localOffset + 28, true);
    const dataStart = localOffset + 30 + localNameLen + localExtraLen;
    const payload = bytes.subarray(dataStart, dataStart + compressedSize);

    let data;
    if (method === 0) {
      data = new Uint8Array(payload);
    } else if (method === 8) {
      data = await inflateRaw(payload);
    } else {
      throw new Error(`Unsupported ZIP compression method ${method} for ${name}`);
    }
    entries.push({ name, data, method });
  }
  return entries;
}

/**
 * Build a standard ZIP archive (UTF-8 filenames).
 * @param {Array<{name: string, data: Uint8Array|string, store?: boolean}>} entries
 * @returns {Promise<Uint8Array>}
 */
export async function buildZip(entries) {
  const { dosTime, dosDate } = toDosTimeDate();
  const prepared = [];
  let localTotal = 0;
  let cdTotal = 0;

  for (const entry of entries) {
    const nameBytes = textEncoder.encode(entry.name);
    const raw = normalizeBytes(entry.data);
    const crc = crc32(raw);

    let method = 0;
    let payload = raw;
    if (!entry.store && raw.length > 0 && typeof CompressionStream !== "undefined") {
      const compressed = await deflateRaw(raw);
      if (compressed.length < raw.length) {
        method = 8;
        payload = compressed;
      }
    }

    const offset = localTotal;
    localTotal += 30 + nameBytes.length + payload.length;
    cdTotal += 46 + nameBytes.length;
    prepared.push({ nameBytes, rawLen: raw.length, crc, method, payload, offset });
  }

  const out = new Uint8Array(localTotal + cdTotal + 22);
  const view = new DataView(out.buffer);
  let pos = 0;

  for (const item of prepared) {
    view.setUint32(pos, 0x04034b50, true);
    view.setUint16(pos + 4, 20, true);
    view.setUint16(pos + 6, 0x0800, true);
    view.setUint16(pos + 8, item.method, true);
    view.setUint16(pos + 10, dosTime, true);
    view.setUint16(pos + 12, dosDate, true);
    view.setUint32(pos + 14, item.crc, true);
    view.setUint32(pos + 18, item.payload.length, true);
    view.setUint32(pos + 22, item.rawLen, true);
    view.setUint16(pos + 26, item.nameBytes.length, true);
    view.setUint16(pos + 28, 0, true);
    out.set(item.nameBytes, pos + 30);
    out.set(item.payload, pos + 30 + item.nameBytes.length);
    pos += 30 + item.nameBytes.length + item.payload.length;
  }

  const cdStart = pos;
  for (const item of prepared) {
    view.setUint32(pos, 0x02014b50, true);
    view.setUint16(pos + 4, 20, true);
    view.setUint16(pos + 6, 20, true);
    view.setUint16(pos + 8, 0x0800, true);
    view.setUint16(pos + 10, item.method, true);
    view.setUint16(pos + 12, dosTime, true);
    view.setUint16(pos + 14, dosDate, true);
    view.setUint32(pos + 16, item.crc, true);
    view.setUint32(pos + 20, item.payload.length, true);
    view.setUint32(pos + 24, item.rawLen, true);
    view.setUint16(pos + 28, item.nameBytes.length, true);
    view.setUint16(pos + 30, 0, true);
    view.setUint16(pos + 32, 0, true);
    view.setUint16(pos + 34, 0, true);
    view.setUint16(pos + 36, 0, true);
    view.setUint32(pos + 38, 0, true);
    view.setUint32(pos + 42, item.offset, true);
    out.set(item.nameBytes, pos + 46);
    pos += 46 + item.nameBytes.length;
  }

  view.setUint32(pos, 0x06054b50, true);
  view.setUint16(pos + 4, 0, true);
  view.setUint16(pos + 6, 0, true);
  view.setUint16(pos + 8, prepared.length, true);
  view.setUint16(pos + 10, prepared.length, true);
  view.setUint32(pos + 12, cdTotal, true);
  view.setUint32(pos + 16, cdStart, true);
  view.setUint16(pos + 20, 0, true);

  return out;
}
