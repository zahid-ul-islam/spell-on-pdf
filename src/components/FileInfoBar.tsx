import { FileText, X } from 'lucide-react';
import type { PdfState } from '../types';
import { formatFileSize } from '../utils/pdfUtils';

interface FileInfoBarProps { pdfState: PdfState; onRemove: () => void; }

export default function FileInfoBar({ pdfState, onRemove }: FileInfoBarProps) {
  return (
    <div className="glass-card fade-in flex items-center justify-between rounded-2xl p-4 pl-5">
      <div className="flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-[#0071e3]">
          <FileText className="h-5 w-5" />
        </div>
        <div>
          <p className="font-medium text-gray-900" title={pdfState.fileName}>{pdfState.fileName}</p>
          <div className="mt-0.5 flex items-center gap-2 text-sm text-gray-500">
            <span>{formatFileSize(pdfState.fileSize)}</span>
            <span>•</span>
            <span>{pdfState.totalPages} pages</span>
          </div>
        </div>
      </div>
      <button
        onClick={onRemove}
        className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
