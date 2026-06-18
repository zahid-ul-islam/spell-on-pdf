import { ShieldCheck, HardDrive, WifiOff } from 'lucide-react';

export default function PrivacyBanner() {
  return (
    <div className="fade-in grid grid-cols-1 gap-4 sm:grid-cols-3">
      {[
        { icon: ShieldCheck, title: 'Private & Secure', desc: 'Files never leave your browser.' },
        { icon: HardDrive, title: 'Local Processing', desc: 'Everything happens on your device.' },
        { icon: WifiOff, title: 'Works Offline', desc: 'No internet connection required.' },
      ].map((f) => (
        <div key={f.title} className="glass-card flex flex-col items-center rounded-2xl p-5 text-center">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-600">
            <f.icon className="h-5 w-5" />
          </div>
          <h3 className="text-sm font-semibold text-gray-900">{f.title}</h3>
          <p className="mt-1 text-xs text-gray-500">{f.desc}</p>
        </div>
      ))}
    </div>
  );
}
