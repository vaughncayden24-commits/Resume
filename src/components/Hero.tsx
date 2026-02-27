import { MapPin, Phone, Mail, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen bg-slate-900 flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="text-teal-400 text-sm font-semibold uppercase tracking-widest mb-4">
          Available for Part-Time Work
        </p>

        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 leading-tight">
          Cayden{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-teal-300">
            Vaughn
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-300 font-medium mb-3">
          Janitorial & Facilities Maintenance
        </p>

        <p className="text-slate-400 text-lg max-w-xl mx-auto mb-8 leading-relaxed">
          "Leaving every space better than I found it."
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-400 mb-10">
          <span className="flex items-center gap-1.5">
            <MapPin size={14} className="text-teal-400" />
            Broken Arrow, OK
          </span>
          <span className="w-px h-4 bg-slate-700" />
          <a
            href="tel:9182199100"
            className="flex items-center gap-1.5 hover:text-teal-400 transition-colors"
          >
            <Phone size={14} className="text-teal-400" />
            (918) 219-9100
          </a>
          <span className="w-px h-4 bg-slate-700" />
          <a
            href="mailto:vaughncayden24@gmail.com"
            className="flex items-center gap-1.5 hover:text-teal-400 transition-colors"
          >
            <Mail size={14} className="text-teal-400" />
            vaughncayden24@gmail.com
          </a>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#experience"
            className="bg-teal-500 hover:bg-teal-400 text-white font-semibold px-8 py-3 rounded-full transition-colors duration-200 text-sm"
          >
            View My Experience
          </a>
          <a
            href="#contact"
            className="border border-slate-600 hover:border-teal-500 text-slate-300 hover:text-teal-400 font-semibold px-8 py-3 rounded-full transition-all duration-200 text-sm"
          >
            Get In Touch
          </a>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 hover:text-teal-400 transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  );
}
