import { useState } from 'react';
import { m } from 'framer-motion';
import { Send } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader.jsx';
import { contactLinks } from '../data/portfolio.js';

const EMAIL_ADDRESS = 'ivjagadeesh2006@gmail.com';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`,
    );
    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="container-shell scroll-mt-24 py-16 sm:py-24">
      <SectionHeader
        kicker="Let's Connect"
        title="Ready to build, learn, and contribute."
        copy="Open to internships, technical communities, hackathons, cloud projects, and software engineering opportunities."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-[0.85fr_1fr]">
        <div className="grid gap-3">
          {contactLinks.map((link) => {
            const Icon = link.icon;
            const content = (
              <>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon size={20} />
                </span>
                <span>{link.label}</span>
              </>
            );

            if (!link.href) {
              return (
                <div
                  key={link.label}
                  className="flex items-center gap-4 rounded-2xl border border-brand-100 bg-white/[0.72] p-4 font-semibold text-slate-700 shadow-sm backdrop-blur"
                >
                  {content}
                </div>
              );
            }

            const isExternal = link.href.startsWith('http');
            return (
              <a
                key={link.label}
                href={link.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-4 rounded-2xl border border-brand-100 bg-white/[0.72] p-4 font-semibold text-slate-700 shadow-sm backdrop-blur transition hover:border-brand-300 hover:text-brand-700 hover:shadow-glow"
              >
                {content}
              </a>
            );
          })}
        </div>

        <m.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="glass-panel rounded-[2rem] p-6 sm:p-8"
        >
          <div className="grid gap-5">
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              Name
              <input
                name="name"
                required
                value={form.name}
                onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 outline-none transition focus:border-brand-400 focus:shadow-[0_0_0_4px_rgba(37,99,235,0.12)]"
                placeholder="Your name"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              Email
              <input
                name="email"
                type="email"
                required
                value={form.email}
                onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 outline-none transition focus:border-brand-400 focus:shadow-[0_0_0_4px_rgba(37,99,235,0.12)]"
                placeholder="you@example.com"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              Message
              <textarea
                name="message"
                rows="6"
                required
                value={form.message}
                onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
                className="resize-none rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 outline-none transition focus:border-brand-400 focus:shadow-[0_0_0_4px_rgba(37,99,235,0.12)]"
                placeholder="Tell me about the opportunity or project."
              />
            </label>
            <button className="premium-button w-full" type="submit">
              <Send size={18} />
              Send Message
            </button>
            {submitted && (
              <p className="rounded-2xl border border-brand-200 bg-brand-50/80 px-4 py-3 text-xs font-semibold text-brand-800">
                Opening your email app to send to{' '}
                <a href={`mailto:${EMAIL_ADDRESS}`} className="underline">
                  {EMAIL_ADDRESS}
                </a>
                .
              </p>
            )}
          </div>
        </m.form>
      </div>

      <footer className="mt-20 py-8 text-center text-sm font-semibold text-slate-500">
        © 2026 Jagadeesh. Built with React, Tailwind CSS, and a passion for technology.
      </footer>
    </section>
  );
}
