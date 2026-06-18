export type OperationMode = 'extract' | 'split';

/** Represents a user-defined page range (1-indexed, inclusive on both ends) */
export interface PageRange {
  id: string;
  start: number;
  end: number;
}

/** State for a loaded PDF document */
export interface PdfState {
  fileName: string;
  fileSize: number;
  totalPages: number;
  pdfBytes: Uint8Array;
}
