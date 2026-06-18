import { Plus, Minus } from 'lucide-react';
import type { PageRange } from '../types';

interface RangeInputProps {
  range: PageRange; totalPages: number; canRemove: boolean;
  onUpdate: (id: string, field: 'start' | 'end', value: number) => void;
  onRemove: (id: string) => void;
}

function RangeRow({ range, totalPages, canRemove, onUpdate, onRemove }: RangeInputProps) {
  const isValid = range.start >= 1 && range.end >= range.start && range.end <= totalPages;
  return (
    <div className={`flex items-center gap-3 rounded-xl bg-gray-50/50 p-3 ${!isValid ? 'border border-red-200 bg-red-50' : ''}`}>
      <div className="flex items-center gap-2">
        <label className="text-xs font-medium text-gray-500">From</label>
        <input
          type="number" min={1} max={totalPages} value={range.start}
          onChange={(e) => onUpdate(range.id, 'start', parseInt(e.target.value) || 1)}
          className="w-16 rounded-lg border border-gray-200 bg-white px-2 py-1.5 text-center text-sm font-medium text-gray-900 focus:border-[#0071e3] focus:outline-none focus:ring-1 focus:ring-[#0071e3]"
        />
      </div>
      <span className="text-gray-400">—</span>
      <div className="flex items-center gap-2">
        <label className="text-xs font-medium text-gray-500">To</label>
        <input
          type="number" min={1} max={totalPages} value={range.end}
          onChange={(e) => onUpdate(range.id, 'end', parseInt(e.target.value) || 1)}
          className="w-16 rounded-lg border border-gray-200 bg-white px-2 py-1.5 text-center text-sm font-medium text-gray-900 focus:border-[#0071e3] focus:outline-none focus:ring-1 focus:ring-[#0071e3]"
        />
      </div>
      <div className="flex-1 ml-2">
        {!isValid && <span className="text-xs text-red-500">Invalid</span>}
      </div>
      {canRemove && (
        <button onClick={() => onRemove(range.id)} className="rounded-lg p-2 text-gray-400 hover:bg-gray-200 hover:text-gray-600 transition-colors">
          <Minus className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

interface RangeBuilderProps {
  ranges: PageRange[]; totalPages: number;
  onUpdateRange: (id: string, field: 'start' | 'end', value: number) => void;
  onRemoveRange: (id: string) => void;
  onAddRange: () => void;
}

export default function RangeBuilder({ ranges, totalPages, onUpdateRange, onRemoveRange, onAddRange }: RangeBuilderProps) {
  return (
    <div className="glass-card slide-up rounded-2xl p-6 h-full">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Pages to extract</h2>
        <button onClick={onAddRange} className="flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors">
          <Plus className="h-4 w-4" /> Add Range
        </button>
      </div>
      <div className="flex flex-col gap-3">
        {ranges.map((range) => (
          <RangeRow key={range.id} range={range} totalPages={totalPages} canRemove={ranges.length > 1} onUpdate={onUpdateRange} onRemove={onRemoveRange} />
        ))}
      </div>
    </div>
  );
}
