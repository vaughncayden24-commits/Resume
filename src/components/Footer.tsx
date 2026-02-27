import { Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-teal-400" />
          <span className="text-slate-400 text-sm font-medium">Cayden Vaughn</span>
        </div>
        <p className="text-slate-600 text-xs text-center">
          Reliable. Coachable. Ready to work. &mdash; Broken Arrow, OK
        </p>
        <p className="text-slate-600 text-xs">&copy; {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
