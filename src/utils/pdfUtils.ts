import { PDFDocument } from 'pdf-lib';
import type { PageRange } from '../types';

/**
 * Loads a PDF file and returns its byte array and page count.
 * All processing happens in browser memory.
 */
export async function loadPdf(file: File): Promise<{ pdfBytes: Uint8Array; totalPages: number }> {
  const arrayBuffer = await file.arrayBuffer();
  const pdfBytes = new Uint8Array(arrayBuffer);
  const pdfDoc = await PDFDocument.load(pdfBytes, { ignoreEncryption: true });
  const totalPages = pdfDoc.getPageCount();
  return { pdfBytes, totalPages };
}

/**
 * Extracts selected page ranges from a source PDF and returns the new PDF as a Uint8Array.
 * Pages are 1-indexed in PageRange but PDFDocument uses 0-indexed internally.
 */
export async function extractPages(
  sourcePdfBytes: Uint8Array,
  ranges: PageRange[],
  totalPages: number,
): Promise<Uint8Array> {
  const srcDoc = await PDFDocument.load(sourcePdfBytes, { ignoreEncryption: true });
  const newDoc = await PDFDocument.create();

  // Collect all unique 0-indexed page numbers from ranges
  const pageIndices: number[] = [];
  for (const range of ranges) {
    const start = Math.max(1, Math.min(range.start, totalPages));
    const end = Math.max(start, Math.min(range.end, totalPages));
    for (let i = start; i <= end; i++) {
      pageIndices.push(i - 1); // convert to 0-indexed
    }
  }

  // Remove duplicates and sort
  const uniqueIndices = [...new Set(pageIndices)].sort((a, b) => a - b);

  if (uniqueIndices.length === 0) {
    throw new Error('No valid pages selected');
  }

  const copiedPages = await newDoc.copyPages(srcDoc, uniqueIndices);
  for (const page of copiedPages) {
    newDoc.addPage(page);
  }

  return newDoc.save();
}

/**
 * Triggers browser download of a Uint8Array as a PDF file.
 * The blob URL is revoked immediately after the click to avoid memory leaks.
 */
export function downloadPdf(pdfBytes: Uint8Array, fileName: string): void {
  const blob = new Blob([pdfBytes as BlobPart], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Revoke after a small delay to ensure the download starts
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Generates a meaningful output filename from the source filename.
 */
export function generateOutputFilename(sourceFileName: string, ranges: PageRange[]): string {
  const baseName = sourceFileName.replace(/\.pdf$/i, '');
  if (ranges.length === 1) {
    const r = ranges[0];
    if (r.start === r.end) {
      return `${baseName}_page${r.start}.pdf`;
    }
    return `${baseName}_pages${r.start}-${r.end}.pdf`;
  }
  return `${baseName}_extracted.pdf`;
}

/**
 * Formats file size in bytes to a human-readable string.
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const k = 1024;
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const size = bytes / Math.pow(k, i);
  return `${size.toFixed(i > 0 ? 1 : 0)} ${units[i]}`;
}

/**
 * Generates a unique ID for page ranges.
 */
export function generateId(): string {
  return Math.random().toString(36).substring(2, 10);
}

/**
 * Splits a PDF into equal-sized chunks of `chunkSize` pages.
 * Returns an array of Uint8Arrays representing the split PDFs.
 */
export async function extractPdfChunks(
  sourcePdfBytes: Uint8Array,
  totalPages: number,
  chunkSize: number,
): Promise<{ bytes: Uint8Array; start: number; end: number }[]> {
  const srcDoc = await PDFDocument.load(sourcePdfBytes, { ignoreEncryption: true });
  const chunks: { bytes: Uint8Array; start: number; end: number }[] = [];

  for (let startPage = 1; startPage <= totalPages; startPage += chunkSize) {
    const endPage = Math.min(startPage + chunkSize - 1, totalPages);
    
    const newDoc = await PDFDocument.create();
    const indices: number[] = [];
    for (let i = startPage; i <= endPage; i++) {
      indices.push(i - 1); // 0-indexed internally
    }

    const copiedPages = await newDoc.copyPages(srcDoc, indices);
    for (const page of copiedPages) {
      newDoc.addPage(page);
    }

    chunks.push({
      bytes: await newDoc.save(),
      start: startPage,
      end: endPage,
    });
  }

  return chunks;
}

/**
 * Triggers browser download of a zip blob.
 */
export function downloadZip(zipBlob: Blob, fileName: string): void {
  const url = URL.createObjectURL(zipBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
