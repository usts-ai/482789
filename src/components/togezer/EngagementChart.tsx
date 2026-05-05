import React from 'react';
import { motion } from 'framer-motion';
import { CHART_WEEKS } from '../../data/togezerMock';

export function EngagementChart() {
  const max = Math.max(...CHART_WEEKS.map((w) => w.value));

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ type: 'spring', stiffness: 280, damping: 28 }}
      className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#0f2744]/90 to-[#0a1628]/90 p-4 shadow-xl shadow-black/30 ring-1 ring-white/5 backdrop-blur-xl sm:p-5"
    >
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#87CEEB]">
            Engagement
          </p>
          <h2 className="text-lg font-bold text-white">Participations cette semaine</h2>
        </div>
        <motion.div
          className="rounded-2xl bg-[#228B22]/25 px-3 py-1.5 text-xs font-semibold text-[#98FF98] ring-1 ring-[#228B22]/40"
          animate={{ boxShadow: ['0 0 0 0 rgba(34,139,34,0)', '0 0 0 8px rgba(34,139,34,0.15)', '0 0 0 0 rgba(34,139,34,0)'] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        >
          +24 %
        </motion.div>
      </div>
      <div className="flex h-44 items-end justify-between gap-1.5 sm:h-48 sm:gap-2">
        {CHART_WEEKS.map((w, i) => {
          const pct = w.value / max;
          const barHeight = Math.max(36, Math.round(pct * 132));
          return (
            <div
              key={w.label}
              className="flex h-full flex-1 flex-col items-center justify-end gap-2"
            >
              <motion.div
                className="relative w-full max-w-[36px] origin-bottom rounded-t-xl bg-gradient-to-t from-[#00BFFF]/20 via-[#40E0D0] to-[#DEB887] sm:max-w-[44px]"
                initial={{ height: 0 }}
                whileInView={{ height: barHeight }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, type: 'spring', stiffness: 200, damping: 18 }}
                whileHover={{
                  scaleY: 1.06,
                  filter: 'brightness(1.15)',
                  transition: { duration: 0.2 },
                }}
              >
                <motion.span
                  className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-semibold text-white/90"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                >
                  {w.value}%
                </motion.span>
              </motion.div>
              <span className="text-[10px] font-medium text-white/55">{w.label}</span>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-center text-[11px] text-white/45">
        Données illustratives pour la démo visuelle
      </p>
    </motion.section>
  );
}
