const CHUNK_SIZE_WORDS = 1000;
const CHUNK_OVERLAP_WORDS = 100;


function splitTextIntoChunks(text) {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  const chunks = [];
  let start = 0;

  while (start < words.length) {
    const end = Math.min(start + CHUNK_SIZE_WORDS, words.length);
    chunks.push(words.slice(start, end).join(" "));

    if (end === words.length) break;
    start = end - CHUNK_OVERLAP_WORDS;
  }

  return chunks;
}

export function splitIntoChunks(pages) {
  const chunks = [];
  let chunkIndex = 0;

  for (const page of pages) {
    const pageChunks = splitTextIntoChunks(page.text);

    for (const content of pageChunks) {
      chunks.push({ content, chunkIndex, pageNumber: page.pageNumber });
      chunkIndex += 1;
    }
  }

  return chunks;
}
