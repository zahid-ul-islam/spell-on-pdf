import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText } from 'lucide-react';

interface DropZoneProps {
  onFileAccepted: (file: File) => void;
  isLoading: boolean;
}

export default function DropZone({ onFileAccepted, isLoading }: DropZoneProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) onFileAccepted(acceptedFiles[0]);
  }, [onFileAccepted]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { 'application/pdf': ['.pdf'] }, maxFiles: 1, disabled: isLoading,
  });

  return (
    <div
      {...getRootProps()}
      className={`glass-card relative cursor-pointer rounded-3xl border-2 border-dashed p-16 text-center transition-all duration-200 ${
        isDragActive ? 'dropzone-active border-[#0071e3]' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50/50'
      } ${isLoading ? 'pointer-events-none opacity-50' : ''}`}
    >
      <input {...getInputProps()} />
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 transition-colors">
        {isDragActive ? <FileText className="h-8 w-8 text-[#0071e3]" /> : <Upload className="h-8 w-8 text-gray-500" />}
      </div>
      <p className="text-lg font-medium text-gray-900">
        {isDragActive ? 'Drop your PDF here' : 'Select a PDF file'}
      </p>
      <p className="mt-2 text-sm text-gray-500">
        or drag and drop it here
      </p>
    </div>
  );
}
