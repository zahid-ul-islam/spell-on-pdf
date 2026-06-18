import { useMemo } from 'react';
import type { PageRange } from '../types';

interface PageGridProps {
  totalPages: number; ranges: PageRange[]; onTogglePage: (page: number) => void;
}

export default function PageGrid({ totalPages, ranges, onTogglePage }: PageGridProps) {
  const selectedPages = useMemo(() => {
    const selected = new Set<number>();
    for (const range of ranges) {
      const start = Math.max(1, Math.min(range.start, totalPages));
      const end = Math.max(start, Math.min(range.end, totalPages));
      for (let i = start; i <= end; i++) selected.add(i);
    }
    return selected;
  }, [ranges, totalPages]);

  if (totalPages > 200) {
    return (
      <div className="glass-card slide-up rounded-2xl p-6 h-full">
        <h2 className="text-lg font-semibold text-gray-900">Overview</h2>
        <p className="mt-1 text-sm text-gray-500">Grid hidden for large documents.</p>
      </div>
    );
  }

  return (
    <div className="glass-card slide-up rounded-2xl p-6 h-full">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Selection Overview</h2>
        <span className="text-sm font-medium text-gray-500">
          <span className="text-gray-900">{selectedPages.size}</span> of {totalPages}
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
          const isSelected = selectedPages.has(page);
          return (
            <button
              key={page} onClick={() => onTogglePage(page)}
              className={`page-chip flex h-10 w-10 items-center justify-center rounded-xl border text-sm font-medium transition-colors ${
                isSelected ? 'selected' : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
              }`}
            >
              {page}
            </button>
          );
        })}
      </div>
    </div>
  );
}
