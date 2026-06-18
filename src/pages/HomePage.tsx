import { Link } from 'react-router-dom';
import { Scissors, FileDigit, FileArchive, Stamp, Lock, FileUp } from 'lucide-react';

const tools = [
  {
    id: 'divide',
    name: 'Split & Extract PDF',
    description: 'Extract specific pages or chunk your PDF into multiple smaller files.',
    icon: Scissors,
    path: '/divide',
    active: true,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    id: 'merge',
    name: 'Merge PDF',
    description: 'Combine multiple PDF files into one single document seamlessly.',
    icon: FileUp,
    path: '#',
    active: false,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
  },
  {
    id: 'compress',
    name: 'Compress PDF',
    description: 'Reduce the file size of your PDF while maintaining quality.',
    icon: FileArchive,
    path: '#',
    active: false,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
  {
    id: 'watermark',
    name: 'Add Watermark',
    description: 'Stamp your documents with text or image watermarks.',
    icon: Stamp,
    path: '#',
    active: false,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    id: 'protect',
    name: 'Protect PDF',
    description: 'Add password protection and encryption to your sensitive files.',
    icon: Lock,
    path: '#',
    active: false,
    color: 'text-rose-600',
    bgColor: 'bg-rose-50',
  },
  {
    id: 'number',
    name: 'Page Numbers',
    description: 'Easily insert page numbers into your PDF documents.',
    icon: FileDigit,
    path: '#',
    active: false,
    color: 'text-cyan-600',
    bgColor: 'bg-cyan-50',
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-12">
      <div className="fade-in text-center">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          All the PDF tools you need, <span className="text-blue-600">100% private.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500">
          We process all your files directly in your browser. No uploads, no servers, no tracking. Your files never leave your device.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return tool.active ? (
            <Link
              key={tool.id}
              to={tool.path}
              className="glass-card slide-up group relative flex flex-col items-start gap-4 rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${tool.bgColor} ${tool.color} transition-transform group-hover:scale-110`}>
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">{tool.name}</h3>
                <p className="mt-2 text-sm text-slate-500">{tool.description}</p>
              </div>
            </Link>
          ) : (
            <div
              key={tool.id}
              className="glass-card slide-up relative flex flex-col items-start gap-4 rounded-2xl p-6 opacity-75 grayscale transition-all hover:grayscale-0"
            >
              <div className="absolute right-4 top-4 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
                Coming Soon
              </div>
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${tool.bgColor} ${tool.color}`}>
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">{tool.name}</h3>
                <p className="mt-2 text-sm text-slate-500">{tool.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
