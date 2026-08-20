import fs from "fs";
import pdfParse from "pdf-parse/lib/pdf-parse.js";

export async function extractTextFromPdf(filePath) {
  const fileBuffer = fs.readFileSync(filePath);

  const pages = [];

  async function onPageRender(pageData) {
    const textContent = await pageData.getTextContent();
    const pageText = textContent.items.map((item) => item.str).join(" ");
    pages.push({ pageNumber: pages.length + 1, text: pageText });
    return pageText;
  }

  await pdfParse(fileBuffer, { pagerender: onPageRender });

  return pages;
}
