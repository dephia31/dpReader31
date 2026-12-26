/**
 * Pure pixel-level E-Ink image processing & dithering utilities.
 * Zero DOM dependencies so it runs identically in browsers and Node tests.
 */

export const EINK_PALETTES = {
  gray16: Array.from({ length: 16 }, (_, i) => i * 17),
  gray4: [0, 85, 170, 255],
  mono1: [0, 255],
};

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

function clamp255(v) {
  return v < 0 ? 0 : v > 255 ? 255 : v;
}

function lumaAt(rgba, idx) {
  return 0.299 * rgba[idx] + 0.587 * rgba[idx + 1] + 0.114 * rgba[idx + 2];
}

/**
 * Compute clipped histogram bounds for auto-contrast stretching.
 */
export function computeAutoContrastLevels(rgba, width, height, clipPercent = 1.0) {
  const hist = new Uint32Array(256);
  let total = 0;
  const count = width * height;
  for (let i = 0; i < count; i++) {
    const idx = i * 4;
    if (rgba[idx + 3] < 16) continue;
    const y = Math.round(clamp255(lumaAt(rgba, idx)));
    hist[y]++;
    total++;
  }
  if (total < 16) return { low: 0, high: 255 };

  const clipCount = Math.floor((total * clipPercent) / 100);
  let acc = 0;
  let low = 0;
  for (let v = 0; v < 256; v++) {
    acc += hist[v];
    if (acc > clipCount) {
      low = v;
      break;
    }
  }
  acc = 0;
  let high = 255;
  for (let v = 255; v >= 0; v--) {
    acc += hist[v];
    if (acc > clipCount) {
      high = v;
      break;
    }
  }
  if (high <= low + 8) return { low: 0, high: 255 };
  return { low, high };
}

/**
 * Apply 3x3 Gaussian unsharp mask on a grayscale float buffer.
 */
export function applyUnsharpMask(grayFloat, width, height, amount) {
  if (!amount || amount <= 0 || width < 3 || height < 3) return grayFloat;
  const out = new Float32Array(grayFloat.length);
  out.set(grayFloat);
  for (let y = 1; y < height - 1; y++) {
    const row = y * width;
    for (let x = 1; x < width - 1; x++) {
      const i = row + x;
      const blur =
        (grayFloat[i - width - 1] + 2 * grayFloat[i - width] + grayFloat[i - width + 1] +
          2 * grayFloat[i - 1] + 4 * grayFloat[i] + 2 * grayFloat[i + 1] +
          grayFloat[i + width - 1] + 2 * grayFloat[i + width] + grayFloat[i + width + 1]) /
        16;
      out[i] = clamp255(grayFloat[i] + amount * (grayFloat[i] - blur));
    }
  }
  return out;
}

/**
 * Convert near-white background pixels to transparent with smooth feathering.
 */
export function removeWhiteBackground(rgba, threshold = 240, feather = 18) {
  const low = Math.max(0, threshold - feather);
  for (let i = 0; i < rgba.length; i += 4) {
    if (rgba[i + 3] === 0) continue;
    const minCh = Math.min(rgba[i], rgba[i + 1], rgba[i + 2]);
    if (minCh >= threshold) {
      rgba[i + 3] = 0;
    } else if (minCh > low) {
      const ratio = (threshold - minCh) / Math.max(1, threshold - low);
      rgba[i + 3] = Math.round(rgba[i + 3] * ratio);
    }
  }
  return rgba;
}

function quantizeNearest(val, levels) {
  if (levels === 16) return Math.round(clamp255(val) / 17) * 17;
  if (levels === 4) return Math.round(clamp255(val) / 85) * 85;
  return val >= 128 ? 255 : 0;
}

function adjustScalar(val, low, high, brightness, contrast, gamma, invert) {
  let v = val;
  if (high > low) {
    v = ((v - low) * 255) / (high - low);
  }
  v = clamp255(v + brightness);
  if (contrast !== 0) {
    const c = Math.max(-99, Math.min(99, contrast));
    const factor = (259 * (c + 255)) / (255 * (259 - c));
    v = clamp255(factor * (v - 128) + 128);
  }
  if (gamma && Math.abs(gamma - 1.0) > 0.01) {
    v = clamp255(255 * Math.pow(v / 255, gamma));
  }
  if (invert) v = 255 - v;
  return v;
}

/**
 * Process RGBA image pixels for E-Ink display. Returns a new Uint8ClampedArray.
 */
export function processRgbaForEink(rgbaInput, width, height, opts = {}) {
  const out = new Uint8ClampedArray(rgbaInput);
  const {
    mode = "gray16",
    brightness = 0,
    contrast = 0,
    gamma = 1.0,
    sharpen = 0,
    autoContrast = false,
    invert = false,
    removeWhite = false,
    whiteThreshold = 240,
    bayer16 = false,
    atkinson1bit = false,
  } = opts;

  if (removeWhite) {
    removeWhiteBackground(out, whiteThreshold, 18);
  }

  const levels = autoContrast ? computeAutoContrastLevels(out, width, height, 1.0) : { low: 0, high: 255 };
  const count = width * height;

  if (mode === "keep-color") {
    for (let i = 0; i < out.length; i += 4) {
      if (out[i + 3] === 0) continue;
      out[i] = Math.round(adjustScalar(out[i], levels.low, levels.high, brightness, contrast, gamma, invert));
      out[i + 1] = Math.round(adjustScalar(out[i + 1], levels.low, levels.high, brightness, contrast, gamma, invert));
      out[i + 2] = Math.round(adjustScalar(out[i + 2], levels.low, levels.high, brightness, contrast, gamma, invert));
    }
    return out;
  }

  let gray = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const idx = i * 4;
    if (out[idx + 3] < 8) {
      gray[i] = 255;
      continue;
    }
    gray[i] = adjustScalar(lumaAt(out, idx), levels.low, levels.high, brightness, contrast, gamma, invert);
  }

  if (sharpen > 0) {
    gray = applyUnsharpMask(gray, width, height, sharpen);
  }

  if (mode === "gray16") {
    for (let y = 0; y < height; y++) {
      const row = y * width;
      for (let x = 0; x < width; x++) {
        const i = row + x;
        const idx = i * 4;
        if (out[idx + 3] < 8) continue;
        let v = gray[i];
        if (bayer16) {
          v += ((BAYER_4X4[y & 3][x & 3] - 7.5) / 16) * 17;
        }
        const q = quantizeNearest(v, 16);
        out[idx] = q;
        out[idx + 1] = q;
        out[idx + 2] = q;
      }
    }
    return out;
  }

  const targetLevels = mode === "gray4-fs" ? 4 : mode === "atkinson" ? (atkinson1bit ? 1 : 4) : 1;
  const isAtkinson = mode === "atkinson";

  for (let y = 0; y < height; y++) {
    const row = y * width;
    for (let x = 0; x < width; x++) {
      const i = row + x;
      const idx = i * 4;
      if (out[idx + 3] < 8) continue;
      const oldVal = clamp255(gray[i]);
      const newVal = quantizeNearest(oldVal, targetLevels);
      out[idx] = newVal;
      out[idx + 1] = newVal;
      out[idx + 2] = newVal;

      const err = oldVal - newVal;
      if (isAtkinson) {
        const step = err / 8;
        if (x + 1 < width) gray[i + 1] += step;
        if (x + 2 < width) gray[i + 2] += step;
        if (y + 1 < height) {
          if (x > 0) gray[i + width - 1] += step;
          gray[i + width] += step;
          if (x + 1 < width) gray[i + width + 1] += step;
        }
        if (y + 2 < height) {
          gray[i + 2 * width] += step;
        }
      } else {
        if (x + 1 < width) gray[i + 1] += err * (7 / 16);
        if (y + 1 < height) {
          if (x > 0) gray[i + width - 1] += err * (3 / 16);
          gray[i + width] += err * (5 / 16);
          if (x + 1 < width) gray[i + width + 1] += err * (1 / 16);
        }
      }
    }
  }

  return out;
}
