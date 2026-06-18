import { useState, useCallback, useMemo } from 'react';
import JSZip from 'jszip';
import type { PdfState, PageRange, OperationMode } from '../types';
import { loadPdf, extractPages, downloadPdf, extractPdfChunks, downloadZip, generateOutputFilename, generateId } from '../utils/pdfUtils';

import DropZone from '../components/DropZone';
import FileInfoBar from '../components/FileInfoBar';
import ModeSelector from '../components/ModeSelector';
import RangeBuilder from '../components/RangeBuilder';
import PageGrid from '../components/PageGrid';
import ChunkBuilder from '../components/ChunkBuilder';
import ActionBar from '../components/ActionBar';
import PrivacyBanner from '../components/PrivacyBanner';

function createDefaultRange(totalPages: number): PageRange {
  return { id: generateId(), start: 1, end: totalPages };
}

export default function PdfDividerPage() {
  const [pdfState, setPdfState] = useState<PdfState | null>(null);
  const [mode, setMode] = useState<OperationMode>('extract');
  const [ranges, setRanges] = useState<PageRange[]>([]);
  const [chunkSize, setChunkSize] = useState<number | ''>(5);
  
  const [isLoading, setIsLoading] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileAccepted = useCallback(async (file: File) => {
    setIsLoading(true); setError(null);
    try {
      const { pdfBytes, totalPages } = await loadPdf(file);
      setPdfState({ fileName: file.name, fileSize: file.size, totalPages, pdfBytes });
      setRanges([createDefaultRange(totalPages)]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load PDF.');
      setPdfState(null); setRanges([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleRemoveFile = useCallback(() => {
    setPdfState(null); setRanges([]); setError(null);
  }, []);

  const handleAddRange = useCallback(() => {
    if (!pdfState) return;
    setRanges((prev) => [...prev, createDefaultRange(pdfState.totalPages)]);
  }, [pdfState]);

  const handleUpdateRange = useCallback((id: string, field: 'start' | 'end', value: number) => {
    setRanges((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  }, []);

  const handleRemoveRange = useCallback((id: string) => {
    setRanges((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const handleTogglePage = useCallback((page: number) => {
    if (!pdfState || mode !== 'extract') return;
    const isSelected = ranges.some((r) => page >= Math.max(1, r.start) && page <= Math.min(r.end, pdfState.totalPages));

    if (isSelected) {
      const newRanges: PageRange[] = [];
      for (const range of ranges) {
        const start = Math.max(1, range.start);
        const end = Math.min(range.end, pdfState.totalPages);
        if (page < start || page > end) newRanges.push(range);
        else {
          if (start < page) newRanges.push({ id: generateId(), start, end: page - 1 });
          if (page < end) newRanges.push({ id: generateId(), start: page + 1, end });
        }
      }
      setRanges(newRanges.length > 0 ? newRanges : [{ id: generateId(), start: 1, end: 1 }]);
    } else {
      setRanges((prev) => [...prev, { id: generateId(), start: page, end: page }]);
    }
  }, [ranges, pdfState, mode]);

  const selectedPageCount = useMemo(() => {
    if (!pdfState) return 0;
    const pages = new Set<number>();
    for (const range of ranges) {
      const start = Math.max(1, Math.min(range.start, pdfState.totalPages));
      const end = Math.max(start, Math.min(range.end, pdfState.totalPages));
      for (let i = start; i <= end; i++) pages.add(i);
    }
    return pages.size;
  }, [ranges, pdfState]);

  const hasValidRanges = useMemo(() => {
    if (!pdfState) return false;
    return ranges.some((r) => r.start >= 1 && r.end >= r.start && r.end <= pdfState.totalPages);
  }, [ranges, pdfState]);

  const handleProcess = useCallback(async () => {
    if (!pdfState) return;
    if (mode === 'extract' && !hasValidRanges) return;
    
    setIsProcessing(true); setError(null);
    try {
      if (mode === 'extract') {
        const validRanges = ranges.filter((r) => r.start >= 1 && r.end >= r.start && r.end <= pdfState.totalPages);
        const newPdfBytes = await extractPages(pdfState.pdfBytes, validRanges, pdfState.totalPages);
        const outputName = generateOutputFilename(pdfState.fileName, validRanges);
        downloadPdf(newPdfBytes, outputName);
      } else {
        const activeChunkSize = typeof chunkSize === 'number' && chunkSize > 0 ? chunkSize : 1;
        const chunks = await extractPdfChunks(pdfState.pdfBytes, pdfState.totalPages, activeChunkSize);
        const baseName = pdfState.fileName.replace(/\.pdf$/i, '');
        
        if (chunks.length === 1) {
          downloadPdf(chunks[0].bytes, `${baseName}_chunk1.pdf`);
        } else {
          const zip = new JSZip();
          chunks.forEach((chunk, i) => {
            const fileName = `${baseName}_part${i + 1}_pages${chunk.start}-${chunk.end}.pdf`;
            zip.file(fileName, chunk.bytes);
          });
          
          const zipBlob = await zip.generateAsync({ type: 'blob' });
          downloadZip(zipBlob, `${baseName}_split.zip`);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process PDF.');
    } finally {
      setIsProcessing(false);
    }
  }, [pdfState, ranges, hasValidRanges, mode, chunkSize]);

  const renderActionBar = () => {
    if (!pdfState) return null;
    
    let isDisabled: boolean;
    let summaryText: React.ReactNode;
    
    if (mode === 'extract') {
      isDisabled = !hasValidRanges || selectedPageCount === 0;
      summaryText = (
        <>Ready to extract <strong className="font-medium text-slate-900">{selectedPageCount}</strong> pages</>
      );
    } else {
      const activeChunkSize = typeof chunkSize === 'number' && chunkSize > 0 ? chunkSize : 1;
      const fileCount = Math.ceil(pdfState.totalPages / activeChunkSize);
      isDisabled = typeof chunkSize !== 'number' || chunkSize < 1;
      summaryText = (
        <>Ready to generate <strong className="font-medium text-slate-900">{fileCount}</strong> PDFs</>
      );
    }

    return (
      <ActionBar 
        mode={mode} 
        onAction={handleProcess} 
        isProcessing={isProcessing} 
        isDisabled={isDisabled} 
        summaryText={summaryText} 
      />
    );
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
      {!pdfState && (
        <div className="fade-in mb-4 text-center">
          <h2 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Split & Extract <span className="text-blue-600">securely.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-500">
            A fast, private tool to extract pages or chunk your PDFs. Everything runs directly in your browser.
          </p>
        </div>
      )}

      {error && (
        <div className="fade-in rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-600">
          {error}
        </div>
      )}

      {!pdfState ? (
        <DropZone onFileAccepted={handleFileAccepted} isLoading={isLoading} />
      ) : (
        <div className="flex flex-col gap-6">
          <FileInfoBar pdfState={pdfState} onRemove={handleRemoveFile} />
          
          <ModeSelector mode={mode} onChange={setMode} />
          
          <div className="grid gap-6 md:grid-cols-2">
            {mode === 'extract' ? (
              <>
                <RangeBuilder ranges={ranges} totalPages={pdfState.totalPages} onUpdateRange={handleUpdateRange} onRemoveRange={handleRemoveRange} onAddRange={handleAddRange} />
                <PageGrid totalPages={pdfState.totalPages} ranges={ranges} onTogglePage={handleTogglePage} />
              </>
            ) : (
              <>
                <ChunkBuilder chunkSize={chunkSize} totalPages={pdfState.totalPages} onChange={setChunkSize} />
                <div className="flex h-full flex-col justify-center rounded-2xl border border-dashed border-slate-200 p-8 text-center">
                  <p className="text-sm text-slate-500">
                    In Auto Split mode, the PDF will be divided into sequential parts automatically.
                  </p>
                </div>
              </>
            )}
          </div>
          
          <div className="border-t border-slate-200 pt-6">
            {renderActionBar()}
          </div>
        </div>
      )}

      {!pdfState && <div className="mt-12"><PrivacyBanner /></div>}
    </div>
  );
}
