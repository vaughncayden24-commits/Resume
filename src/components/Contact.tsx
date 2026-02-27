import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Job Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Hi Cayden,\n\nMy name is ${form.name} and I wanted to reach out regarding a job opportunity.\n\n${form.message}\n\nBest,\n${form.name}\n${form.email}`
    );
    window.location.href = `mailto:vaughncayden24@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="bg-slate-900 section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-teal-400 text-sm font-semibold uppercase tracking-widest mb-2">
            Let's Connect
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Get In Touch
          </h2>
          <div className="w-12 h-1 bg-teal-500 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              Ready to bring a reliable, hardworking team member on board? Reach out directly
              and I'll get back to you as soon as possible.
            </p>

            <div className="space-y-5">
              <a
                href="mailto:vaughncayden24@gmail.com"
                className="flex items-center gap-4 group"
              >
                <div className="w-11 h-11 bg-teal-500/10 border border-teal-500/20 rounded-xl flex items-center justify-center group-hover:bg-teal-500/20 transition-colors">
                  <Mail size={20} className="text-teal-400" />
                </div>
                <div>
                  <p className="text-slate-500 text-xs uppercase tracking-wide mb-0.5">Email</p>
                  <p className="text-white font-medium group-hover:text-teal-400 transition-colors text-sm">
                    vaughncayden24@gmail.com
                  </p>
                </div>
              </a>

              <a href="tel:9182199100" className="flex items-center gap-4 group">
                <div className="w-11 h-11 bg-teal-500/10 border border-teal-500/20 rounded-xl flex items-center justify-center group-hover:bg-teal-500/20 transition-colors">
                  <Phone size={20} className="text-teal-400" />
                </div>
                <div>
                  <p className="text-slate-500 text-xs uppercase tracking-wide mb-0.5">Phone</p>
                  <p className="text-white font-medium group-hover:text-teal-400 transition-colors text-sm">
                    (918) 219-9100
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-teal-500/10 border border-teal-500/20 rounded-xl flex items-center justify-center">
                  <MapPin size={20} className="text-teal-400" />
                </div>
                <div>
                  <p className="text-slate-500 text-xs uppercase tracking-wide mb-0.5">Location</p>
                  <p className="text-white font-medium text-sm">Broken Arrow, OK</p>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-slate-400 text-sm mb-2">
                Your Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Jane Smith"
                className="w-full bg-slate-800 border border-slate-700 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-slate-400 text-sm mb-2">
                Your Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="jane@company.com"
                className="w-full bg-slate-800 border border-slate-700 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-slate-400 text-sm mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the position..."
                className="w-full bg-slate-800 border border-slate-700 text-white placeholder-slate-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-teal-500 hover:bg-teal-400 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors duration-200"
            >
              <Send size={16} />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
