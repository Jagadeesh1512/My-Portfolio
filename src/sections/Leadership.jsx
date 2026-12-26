import { m } from 'framer-motion';
import { MagneticCard } from '../components/MagneticCard.jsx';
import { SectionHeader } from '../components/SectionHeader.jsx';
import { certificates, leadershipItems } from '../data/portfolio.js';

export default function Leadership() {
  const lead = leadershipItems[0];
  const LeadIcon = lead.icon;

  return (
    <section id="leadership" className="container-shell scroll-mt-24 py-16 sm:py-24">
      <SectionHeader
        kicker="Leadership & Certificates"
        title="Community & credentials."
        copy="Coordinating AWS student workshops alongside hands-on certifications in AI agents, design thinking, and communication."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:items-stretch">
        <m.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-5"
        >
          <MagneticCard className="h-full p-6 sm:p-8">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-glow">
                <LeadIcon size={22} />
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand-600">Community Role</span>
            </div>
            <h3 className="mt-6 text-xl font-black text-slate-950 sm:text-2xl">{lead.role}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">{lead.description}</p>
          </MagneticCard>
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="glass-panel divide-y divide-brand-100 rounded-[2rem] p-6 sm:p-8 lg:col-span-7"
        >
          <div className="pb-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Certificates</p>
          </div>
          {certificates.map((cert) => {
            const Icon = cert.icon;
            return (
              <div key={cert.title} className="flex items-start gap-4 py-5 first:pt-4 last:pb-0">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon size={19} />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h3 className="text-base font-black text-slate-950">{cert.title}</h3>
                    <span className="text-xs font-bold text-brand-600">{cert.issuer}</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">{cert.detail}</p>
                </div>
              </div>
            );
          })}
        </m.div>
      </div>
    </section>
  );
}
