import { m } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader.jsx';

export default function Achievement() {
  return (
    <section id="achievement" className="container-shell scroll-mt-24 py-12 sm:py-16">
      <div className="grid items-center gap-8 rounded-[2rem] border border-brand-100 bg-gradient-to-br from-white/90 via-brand-50/75 to-white/75 p-6 shadow-glow backdrop-blur-2xl sm:p-9 lg:grid-cols-[220px_1fr]">
        <m.div
          animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative mx-auto flex h-44 w-44 items-center justify-center rounded-full border border-brand-100 bg-white shadow-card lg:h-52 lg:w-52"
        >
          <div className="absolute inset-6 rounded-full bg-brand-500/20 blur-2xl" />
          <Trophy className="relative text-brand-600 drop-shadow-xl" size={72} strokeWidth={1.5} />
        </m.div>

        <div>
          <SectionHeader
            kicker="Achievement"
            title="Runner-Up — HackDrift 2026"
            copy="Awarded 2nd place at HackDrift 2026 for engineering the real-time Driver Drowsiness Detection System using MediaPipe FaceLandmarker, gaze and head-pose checks, live Geolocation tracking, and a FastAPI + SQLite dispatch backend."
          />
          <div className="mt-6 flex flex-wrap gap-2">
            {['2nd Place', 'MediaPipe FaceLandmarker', 'FastAPI + SQLite', 'Real-Time Safety'].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-brand-200 bg-white/85 px-3.5 py-1.5 text-xs font-black text-brand-700 shadow-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
