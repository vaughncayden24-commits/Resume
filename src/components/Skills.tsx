import { Droplets, Trash2, ShieldCheck, Package, Utensils, Wind, BookOpen, Clock, Star, Zap, Heart, CheckCircle } from 'lucide-react';

const janitorialSkills = [
  { icon: Wind, label: 'Floor Care', sub: 'Sweeping & Mopping' },
  { icon: Droplets, label: 'Sanitation & Disinfection', sub: 'Full facility sanitizing' },
  { icon: Utensils, label: 'Restroom & Kitchen', sub: 'Deep cleaning & upkeep' },
  { icon: Trash2, label: 'Waste Removal', sub: 'Proper disposal protocols' },
  { icon: ShieldCheck, label: 'Safe Chemical Handling', sub: 'MSDS compliant' },
  { icon: Package, label: 'Supply Management', sub: 'Inventory & restocking' },
];

const professionalStrengths = [
  { icon: BookOpen, label: 'Highly Teachable' },
  { icon: Clock, label: 'Punctual & Reliable' },
  { icon: Heart, label: 'Positive Attitude' },
  { icon: Zap, label: 'Excellent Stamina' },
  { icon: ShieldCheck, label: 'Safety-Conscious' },
  { icon: Star, label: 'Consistent Quality' },
  { icon: CheckCircle, label: 'Fast Learner' },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-slate-50 section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-teal-600 text-sm font-semibold uppercase tracking-widest mb-2">
            Core Competencies
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            What I Do Well
          </h2>
          <div className="w-12 h-1 bg-teal-500 rounded-full" />
        </div>

        <div className="mb-12">
          <h3 className="text-slate-700 font-semibold text-sm uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-5 h-px bg-teal-400" />
            Janitorial Skills
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {janitorialSkills.map(({ icon: Icon, label, sub }) => (
              <div
                key={label}
                className="bg-white rounded-xl border border-slate-100 p-5 hover:border-teal-300 hover:shadow-sm transition-all duration-200 group"
              >
                <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center mb-3 group-hover:bg-teal-100 transition-colors">
                  <Icon size={20} className="text-teal-600" />
                </div>
                <p className="font-semibold text-slate-800 text-sm">{label}</p>
                <p className="text-slate-400 text-xs mt-0.5">{sub}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-slate-700 font-semibold text-sm uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="w-5 h-px bg-amber-400" />
            Professional Strengths
          </h3>
          <div className="flex flex-wrap gap-3">
            {professionalStrengths.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="flex items-center gap-2 bg-amber-50 border border-amber-100 text-amber-800 text-sm font-medium px-4 py-2 rounded-full hover:bg-amber-100 hover:border-amber-300 transition-all duration-200"
              >
                <Icon size={14} className="text-amber-600" />
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
