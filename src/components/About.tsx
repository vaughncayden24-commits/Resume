import { Clock, ShieldCheck, ThumbsUp } from 'lucide-react';

const stats = [
  {
    icon: Clock,
    label: 'Part-Time Focused',
    desc: 'Flexible availability built around your schedule',
  },
  {
    icon: ShieldCheck,
    label: 'Safety-First Mindset',
    desc: 'Trained in safe chemical handling and workplace protocols',
  },
  {
    icon: ThumbsUp,
    label: 'Dependable Every Shift',
    desc: 'Punctual, consistent, and ready to show up for the team',
  },
];

export default function About() {
  return (
    <section id="about" className="bg-white section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-teal-600 text-sm font-semibold uppercase tracking-widest mb-2">
            Who I Am
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            About Me
          </h2>
          <div className="w-12 h-1 bg-teal-500 rounded-full mb-8" />

          <div className="border-l-4 border-teal-500 pl-6 max-w-3xl">
            <p className="text-slate-600 text-lg leading-relaxed">
              A reliable and coachable individual with demonstrated skills in janitorial services
              and general maintenance. I thrive in structured, routine-based environments and am
              committed to maintaining a clean and safe facility by consistently following all
              procedures.
            </p>
            <p className="text-slate-500 text-base mt-4 leading-relaxed">
              Whether it's sweeping a warehouse floor or deep-cleaning a restroom before the
              morning rush, I bring the same level of care and attention to every task. I'm
              actively seeking a <span className="text-teal-600 font-semibold">part-time position</span> where
              I can contribute to a clean, welcoming environment every day.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map(({ icon: Icon, label, desc }) => (
            <div
              key={label}
              className="bg-slate-50 border border-slate-100 rounded-2xl p-6 hover:border-teal-200 hover:bg-teal-50/30 transition-all duration-200 group"
            >
              <div className="w-11 h-11 bg-teal-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-teal-200 transition-colors">
                <Icon size={22} className="text-teal-600" />
              </div>
              <h3 className="font-semibold text-slate-800 mb-1">{label}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
