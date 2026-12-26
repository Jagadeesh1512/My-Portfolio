import { AnimatePresence, m } from 'framer-motion';
import { ArrowRight, Award, Cloud, Code2, Cpu, MapPin, Send } from 'lucide-react';
import { rotatingTitles } from '../data/portfolio.js';
import { useRotatingText } from '../utils/useRotatingText.js';

const highlights = [
  { label: 'Focus', value: 'AI Agents, Computer Vision & FastAPI', icon: Code2 },
  { label: 'Recognition', value: 'Runner-Up — HackDrift 2026', icon: Award },
  { label: 'Cloud & Infra', value: 'AWS Fundamentals, Docker & pytest', icon: Cloud },
  { label: 'Hardware & IoT', value: 'Wokwi ESP32 & Microgrid Systems', icon: Cpu },
];

export function Hero() {
  const title = useRotatingText(rotatingTitles, 2000);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="container-shell flex min-h-screen items-center pb-14 pt-28 sm:pt-32 lg:pb-20">
      <div className="grid w-full items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <m.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/75 px-4 py-1.5 text-xs font-bold text-brand-700 shadow-sm backdrop-blur sm:text-sm">
            <span className="h-2 w-2 shrink-0 rounded-full bg-brand-600 shadow-[0_0_14px_rgba(37,99,235,0.85)]" />
            B.Tech ECE ’27 • AI Agents, Vision &amp; Cloud
          </div>

          <h1 className="mt-5 text-[1.9rem] font-black leading-[1.06] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Ippagunta Venkata <span className="text-brand-600">Jagadeesh</span>
          </h1>

          <div className="mt-4 flex min-h-9 flex-wrap items-center gap-x-2 text-lg font-extrabold text-slate-900 sm:text-2xl">
            <span className="text-slate-500">Building as an</span>
            <AnimatePresence mode="wait">
              <m.span
                key={title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="text-brand-600"
              >
                {title}
              </m.span>
            </AnimatePresence>
          </div>

          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            ECE undergraduate building and deploying real-time applications with Python, FastAPI, Hugging Face{' '}
            <span className="font-semibold text-slate-800">smolagents</span>, MediaPipe, AWS, and Docker.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => scrollTo('projects')} className="premium-button">
              View Selected Work
              <ArrowRight size={17} />
            </button>
            <button type="button" onClick={() => scrollTo('contact')} className="secondary-button">
              <Send size={16} />
              Contact Me
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} className="text-brand-600" />
              Nellore, Andhra Pradesh
            </span>
            <span>CGPA 8.73 / 10.0 • Mohan Babu University</span>
          </div>
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="glass-panel relative overflow-hidden rounded-[2rem] p-6 sm:p-8"
        >
          <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-brand-400/20 blur-3xl" />

          <div className="relative flex items-center gap-4 border-b border-brand-100 pb-6">
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-brand-200 bg-gradient-to-br from-white via-brand-50 to-brand-100 shadow-glow">
              <span className="text-3xl font-black text-brand-600">J</span>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Engineering Profile</p>
              <h2 className="mt-0.5 text-lg font-black text-slate-950">Systems &amp; AI Portfolio</h2>
            </div>
          </div>

          <div className="relative mt-5 divide-y divide-brand-100/80">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-start gap-3.5 py-3.5 first:pt-0 last:pb-0">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon size={17} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">{item.label}</p>
                    <p className="mt-0.5 text-sm font-bold text-slate-800">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </m.div>
      </div>
    </section>
  );
}
