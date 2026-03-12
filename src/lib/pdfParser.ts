export async function extractTextFromPDF(buffer: Buffer): Promise<string> {
  // Dynamic import avoids Next.js build-time issues with pdf-parse's test fixtures
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const pdfParse = require("pdf-parse");
  const data = await pdfParse(buffer);
  return data.text;
}
