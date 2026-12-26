import { m } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader.jsx';
import { skillGroups } from '../data/portfolio.js';

export default function Skills() {
  return (
    <section id="skills" className="container-shell scroll-mt-24 py-16 sm:py-24">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <SectionHeader
            kicker="Technical Stack"
            title="Tools for AI, APIs & cloud."
            copy="Hands-on experience across Python, Hugging Face smolagents, FastAPI, SQL databases, AWS fundamentals, Docker, and IoT simulation."
          />

          <div className="mt-6 rounded-3xl border border-brand-100 bg-white/75 p-5 shadow-sm backdrop-blur">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-600">Core Engineering Principles</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Object-Oriented Programming (OOP), read-only query guardrails, RESTful API design, and automated offline testing with{' '}
              <span className="font-bold text-slate-800">pytest</span>.
            </p>
          </div>
        </div>

        <m.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel divide-y divide-brand-100/90 rounded-[2rem] p-6 sm:p-8 lg:col-span-7"
        >
          {skillGroups.map((group) => {
            const Icon = group.icon;
            return (
              <div key={group.title} className="py-6 first:pt-0 last:pb-0">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-glow">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-black text-slate-950 sm:text-xl">{group.title}</h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="rounded-full border border-brand-100 bg-white/85 px-3.5 py-1.5 text-xs font-bold text-slate-700 shadow-sm transition hover:border-brand-300 hover:text-brand-700 sm:text-sm"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </m.div>
      </div>
    </section>
  );
}
