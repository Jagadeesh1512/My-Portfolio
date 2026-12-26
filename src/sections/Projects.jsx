import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { m } from 'framer-motion';
import { MagneticCard } from '../components/MagneticCard.jsx';
import { SectionHeader } from '../components/SectionHeader.jsx';
import { projects } from '../data/portfolio.js';

const projectMetrics = [
  ['3,590-row demo DB + .db upload', '2-layer sqlglot guardrails', '110 offline pytest tests'],
  ['EAR & rolling PERCLOS', 'Gaze, head-pose & fire checks', 'FastAPI + SQLite dispatch'],
  ['$0.13/kWh clearing tariff', '+116% seller / -35% buyer cost', '25 kWh battery + islanding'],
];

export default function Projects() {
  const [featured, second, third] = projects;
  const FeaturedIcon = featured.icon;
  const secondary = [
    { project: second, metrics: projectMetrics[1], index: 1 },
    { project: third, metrics: projectMetrics[2], index: 2 },
  ];

  return (
    <section id="projects" className="container-shell scroll-mt-24 py-16 sm:py-24">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeader
          kicker="Selected Work"
          title="Software, AI & IoT builds."
          copy="Three builds spanning audited natural-language SQL analytics, browser computer vision safety, and peer-to-peer solar microgrids."
        />
        <p className="text-sm font-semibold text-slate-500 lg:max-w-xs lg:text-right">
          Ordered from flagship AI agent architecture to hackathon-winning vision and IoT simulation.
        </p>
      </div>

      {/* Lead Featured Project — Full-width Asymmetric Split */}
      <m.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-12"
      >
        <MagneticCard className="p-6 sm:p-9 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-glow">
                  <FeaturedIcon size={23} />
                </div>
                <span className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-brand-700">
                  Flagship Project • 01
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">{featured.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">{featured.description}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {featured.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-brand-100 bg-white/80 px-3 py-1 text-xs font-bold text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-brand-100 bg-gradient-to-br from-brand-50/90 via-white/90 to-brand-50/50 p-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Architecture &amp; Verification</p>
              <ul className="mt-4 space-y-3">
                {projectMetrics[0].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-bold text-slate-800">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-brand-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-2xl border border-brand-100 bg-white/85 p-4 text-xs font-semibold leading-6 text-brand-800 sm:text-sm">
                {featured.goal}
              </p>
            </div>
          </div>
        </MagneticCard>
      </m.div>

      {/* Secondary Projects — Unequal Rhythm (7/5 Split on Desktop) */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {secondary.map(({ project, metrics, index }) => {
          const Icon = project.icon;
          const spanClass = index === 1 ? 'lg:col-span-7' : 'lg:col-span-5';
          return (
            <m.div
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className={spanClass}
            >
              <MagneticCard className="h-full p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-glow">
                      <Icon size={22} />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand-600">Project 0{index + 1}</span>
                  </div>
                  {project.href && (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title}`}
                      className="text-slate-400 transition group-hover:text-brand-600"
                    >
                      <ArrowUpRight size={20} />
                    </a>
                  )}
                </div>

                <h3 className="mt-6 text-xl font-black tracking-tight text-slate-950 sm:text-2xl">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{project.description}</p>

                <ul className="mt-5 grid gap-2 border-t border-brand-100 pt-4 sm:grid-cols-2">
                  {metrics.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs font-bold text-slate-700">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 rounded-2xl bg-brand-50/90 p-4 text-xs font-semibold leading-6 text-brand-800 sm:text-sm">
                  {project.goal}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-brand-100 bg-white/75 px-3 py-1 text-xs font-bold text-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </MagneticCard>
            </m.div>
          );
        })}
      </div>
    </section>
  );
}
