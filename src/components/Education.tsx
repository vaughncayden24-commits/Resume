import { GraduationCap, MapPin, Calendar } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="bg-slate-50 section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-teal-600 text-sm font-semibold uppercase tracking-widest mb-2">
            Background
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            Education
          </h2>
          <div className="w-12 h-1 bg-teal-500 rounded-full" />
        </div>

        <div className="max-w-xl">
          <div className="bg-white border border-slate-100 rounded-2xl p-6 hover:border-teal-200 hover:shadow-sm transition-all duration-200">
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <GraduationCap size={24} className="text-teal-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-slate-900">Prince George High School</h3>
                <p className="text-teal-600 font-semibold text-sm mt-0.5">
                  High School Diploma, General Education
                </p>
                <div className="flex flex-wrap gap-4 mt-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <MapPin size={12} />
                    Prince George, VA
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    Graduated 2020
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
