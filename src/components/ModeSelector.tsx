import type { OperationMode } from '../types';

interface ModeSelectorProps {
  mode: OperationMode;
  onChange: (mode: OperationMode) => void;
}

export default function ModeSelector({ mode, onChange }: ModeSelectorProps) {
  return (
    <div className="fade-in mb-6 flex w-full justify-center">
      <div className="inline-flex rounded-full bg-slate-100 p-1 shadow-inner border border-slate-200">
        <button
          onClick={() => onChange('extract')}
          className={`rounded-full px-6 py-2 text-sm font-medium transition-all ${
            mode === 'extract'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Extract Ranges
        </button>
        <button
          onClick={() => onChange('split')}
          className={`rounded-full px-6 py-2 text-sm font-medium transition-all ${
            mode === 'split'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Auto Split
        </button>
      </div>
    </div>
  );
}
