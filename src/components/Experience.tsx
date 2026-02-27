import { MapPin, Calendar, Briefcase } from 'lucide-react';

const experiences = [
  {
    company: 'Walmart',
    role: 'Janitorial & Maintenance',
    location: 'Broken Arrow, OK',
    period: 'Sep 2025',
    color: 'teal',
    bullets: [
      'Maintained cleanliness and sanitation standards in a fast-paced retail environment, ensuring a safe and welcoming atmosphere for customers and staff.',
      'Performed duties including cleaning facilities and managing supplies, contributing to operational efficiency and resource optimization.',
      'Adapted to a routine-based work schedule, significantly improving speed and efficiency.',
    ],
  },
  {
    company: 'Save-A-Lot',
    role: 'Retail & Stocking Support',
    location: 'Tulsa, OK',
    period: 'Aug 2025',
    color: 'amber',
    bullets: [
      'Organized and maintained product displays, ensuring optimal presentation and accessibility for customers.',
      'Practiced safe equipment handling and adhered to company protocols to maintain a secure working environment.',
      'Enhanced overall store appearance and efficiency by systematically stocking and facing products on shelves.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="bg-white section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-teal-600 text-sm font-semibold uppercase tracking-widest mb-2">
            Work History
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            Vocational Training & Preparation
          </h2>
          <div className="w-12 h-1 bg-teal-500 rounded-full" />
        </div>

        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-px bg-slate-100 hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <div key={i} className="md:pl-16 relative">
                <div
                  className={`absolute left-0 top-5 w-10 h-10 rounded-full hidden md:flex items-center justify-center ${
                    exp.color === 'teal'
                      ? 'bg-teal-100 border-2 border-teal-300'
                      : 'bg-amber-100 border-2 border-amber-300'
                  }`}
                >
                  <Briefcase
                    size={16}
                    className={exp.color === 'teal' ? 'text-teal-600' : 'text-amber-600'}
                  />
                </div>

                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 hover:border-teal-200 hover:shadow-sm transition-all duration-200">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">{exp.company}</h3>
                      <p
                        className={`text-sm font-semibold mt-0.5 ${
                          exp.color === 'teal' ? 'text-teal-600' : 'text-amber-600'
                        }`}
                      >
                        {exp.role}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1 text-xs text-slate-400 sm:text-right">
                      <span className="flex items-center gap-1 sm:justify-end">
                        <MapPin size={12} />
                        {exp.location}
                      </span>
                      <span className="flex items-center gap-1 sm:justify-end">
                        <Calendar size={12} />
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {exp.bullets.map((bullet, j) => (
                      <li key={j} className="flex gap-3 text-slate-600 text-sm leading-relaxed">
                        <span
                          className={`mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                            exp.color === 'teal' ? 'bg-teal-400' : 'bg-amber-400'
                          }`}
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
