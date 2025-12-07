import extractChunksCJS from "png-chunks-extract";
import encodeChunksCJS from "png-chunks-encode";

const extractChunks = extractChunksCJS.default || extractChunksCJS;
const encodeChunks = encodeChunksCJS.default || encodeChunksCJS;

// Validate PNG header
export function isValidPNG(buffer) {
  if (!buffer || buffer.byteLength < 8) return false;
  const header = new Uint8Array(buffer.slice(0, 8));
  return header[0] === 0x89 &&
         header[1] === 0x50 &&
         header[2] === 0x4E &&
         header[3] === 0x47 &&
         header[4] === 0x0D &&
         header[5] === 0x0A &&
         header[6] === 0x1A &&
         header[7] === 0x0A;
}

// Parse PNG chunks safely
export function parsePNG(buffer) {
  if (!isValidPNG(buffer)) return [];
  try {
    return extractChunks(buffer);
  } catch (err) {
    console.error("Invalid PNG:", err);
    return [];
  }
}

// Encode message in PNG
export function encodeMessage(buffer, chunkType, message) {
  if (!isValidPNG(buffer)) throw new Error("Invalid PNG file");
  const chunks = extractChunks(buffer);
  const customChunk = { name: chunkType, data: new TextEncoder().encode(message) };
  const iendIndex = chunks.findIndex(c => c.name === "IEND");
  const finalChunks = [
    ...chunks.slice(0, iendIndex),
    customChunk,
    ...chunks.slice(iendIndex)
  ];
  return encodeChunks(finalChunks);
}

// Decode messages
export function decodeMessage(buffer, chunkType) {
  if (!isValidPNG(buffer)) throw new Error("Invalid PNG file");
  const chunks = extractChunks(buffer);
  const matched = chunks.filter(c => c.name === chunkType);
  return matched.map((c, i) => ({ index: i + 1, text: new TextDecoder().decode(c.data) }));
}
