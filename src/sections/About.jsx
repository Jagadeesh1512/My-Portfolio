import { GraduationCap } from 'lucide-react';
import { m } from 'framer-motion';
import { SectionHeader } from '../components/SectionHeader.jsx';
import { education, stats } from '../data/portfolio.js';
import { useCountUp } from '../utils/useCountUp.js';

function StatTile({ stat }) {
  const [ref, value] = useCountUp(stat.value);

  return (
    <div ref={ref} className="rounded-2xl border border-brand-100 bg-white/80 p-4 shadow-sm backdrop-blur">
      <div className="text-3xl font-black text-brand-600 sm:text-4xl">
        {value}
        {stat.suffix}
      </div>
      <p className="mt-1 text-xs font-bold text-slate-600 sm:text-sm">{stat.label}</p>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="container-shell scroll-mt-24 py-16 sm:py-24">
      <SectionHeader
        kicker="About & Education"
        title="Engineering real-time systems."
        copy="Electronics and Communication Engineering undergraduate at Mohan Babu University (CGPA: 8.73 / 10.0) focused on AI Agents, Computer Vision, backend APIs, and IoT systems."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-6">
          <m.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel rounded-[2rem] p-6 sm:p-8"
          >
            <div className="space-y-4 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              <p>
                I build and deploy real-time applications combining Python, FastAPI, REST APIs, and Hugging Face—spanning guarded AI SQL agents, browser-side computer vision safety tools, and peer-to-peer IoT microgrid simulations.
              </p>
              <p>
                With a strong foundation in cloud fundamentals (AWS, Docker), SQL databases (PostgreSQL, SQLite), and automated testing (pytest), I actively maintain and contribute to projects on GitHub.
              </p>
            </div>
          </m.div>

          <m.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat) => (
              <m.div key={stat.label} variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}>
                <StatTile stat={stat} />
              </m.div>
            ))}
          </m.div>
        </div>

        <m.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="glass-panel rounded-[2rem] p-6 sm:p-8 lg:col-span-6"
        >
          <div className="flex items-center justify-between gap-3 border-b border-brand-100 pb-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white shadow-glow">
                <GraduationCap size={19} />
              </span>
              <h3 className="text-lg font-black text-slate-950">Academic Record</h3>
            </div>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-brand-600">2021 – 2027</span>
          </div>

          <div className="mt-6 space-y-6 border-l-2 border-brand-100 pl-5">
            {education.map((item) => (
              <div key={item.institution} className="relative">
                <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-brand-600 shadow-sm" />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-base font-black text-slate-950 sm:text-lg">{item.institution}</h4>
                  <span className="rounded-full bg-brand-50 px-3 py-0.5 text-xs font-bold text-brand-700">{item.period}</span>
                </div>
                <p className="mt-0.5 text-xs font-semibold text-slate-500">{item.location}</p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-medium text-slate-700">{item.degree}</p>
                  <span className="text-sm font-extrabold text-brand-600">{item.score}</span>
                </div>
              </div>
            ))}
          </div>
        </m.div>
      </div>
    </section>
  );
}
