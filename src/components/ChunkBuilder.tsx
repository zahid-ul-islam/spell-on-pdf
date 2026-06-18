import { Layers } from 'lucide-react';

interface ChunkBuilderProps {
  chunkSize: number | '';
  totalPages: number;
  onChange: (size: number | '') => void;
}

export default function ChunkBuilder({ chunkSize, totalPages, onChange }: ChunkBuilderProps) {
  const activeSize = typeof chunkSize === 'number' && chunkSize > 0 ? chunkSize : 1;
  const fileCount = Math.ceil(totalPages / activeSize);

  return (
    <div className="glass-card slide-up flex h-full flex-col justify-center rounded-2xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Auto Split</h2>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-blue-600">
          <Layers className="h-4 w-4" />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Pages per PDF chunk
          </label>
          <input
            type="number"
            min={1}
            max={totalPages}
            value={chunkSize}
            onChange={(e) => {
              const valStr = e.target.value;
              if (valStr === '') {
                onChange('');
                return;
              }
              const val = parseInt(valStr);
              if (!isNaN(val)) {
                // Limit to totalPages, but don't force minimum of 1 while typing (allows erasing)
                onChange(Math.min(totalPages, val));
              }
            }}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-lg font-medium text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
          <p className="text-sm text-slate-700">
            This will generate <strong className="font-bold text-blue-700">{fileCount}</strong> separate PDF {fileCount === 1 ? 'file' : 'files'}.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            They will be bundled into a single .zip archive for quick downloading.
          </p>
        </div>
      </div>
    </div>
  );
}
