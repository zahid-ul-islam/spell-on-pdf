import { ArrowDownToLine, Loader2, Archive } from 'lucide-react';
import type { OperationMode } from '../types';

interface ActionBarProps {
  mode: OperationMode;
  onAction: () => void;
  isProcessing: boolean;
  isDisabled: boolean;
  summaryText: React.ReactNode;
}

export default function ActionBar({ mode, onAction, isProcessing, isDisabled, summaryText }: ActionBarProps) {
  return (
    <div className="slide-up flex flex-col gap-4 py-2 sm:flex-row sm:items-center sm:justify-between">
      <div className="text-sm text-slate-500">
        {summaryText}
      </div>
      <button
        onClick={onAction}
        disabled={isDisabled || isProcessing}
        className="btn-primary flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium shadow-sm"
      >
        {isProcessing ? (
          <>
            <Loader2 className="h-4 w-4 spin" /> Processing...
          </>
        ) : mode === 'extract' ? (
          <>
            <ArrowDownToLine className="h-4 w-4" /> Download PDF
          </>
        ) : (
          <>
            <Archive className="h-4 w-4" /> Download ZIP
          </>
        )}
      </button>
    </div>
  );
}
