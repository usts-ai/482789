import React from 'react';
import { motion } from 'framer-motion';
import { MOCK_EVENTS } from '../../data/togezerMock';

export function EventCards() {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between px-0.5">
        <h2 className="text-base font-bold text-white sm:text-lg">Autour de vous</h2>
        <motion.span
          className="text-xs font-semibold text-[#40E0D0]"
          whileHover={{ x: 4 }}
        >
          Voir tout
        </motion.span>
      </div>
      <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {MOCK_EVENTS.map((ev, i) => (
          <motion.article
            key={ev.id}
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{ delay: i * 0.08, type: 'spring', stiffness: 260, damping: 24 }}
            whileHover={{ y: -6, rotate: -0.5 }}
            className="relative w-[78vw] max-w-[280px] flex-shrink-0 snap-start overflow-hidden rounded-3xl bg-[#0f2744]/80 ring-1 ring-white/10 backdrop-blur-md sm:w-[260px]"
          >
            <div className="relative h-36 overflow-hidden">
              <motion.img
                src={ev.image}
                alt=""
                className="h-full w-full object-cover"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.45 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-transparent to-transparent" />
              <span className="absolute left-3 top-3 rounded-full bg-black/40 px-2.5 py-0.5 text-[10px] font-semibold text-white ring-1 ring-white/20 backdrop-blur">
                {ev.tag}
              </span>
            </div>
            <div className="space-y-1.5 p-4">
              <h3 className="text-sm font-semibold leading-snug text-white">{ev.title}</h3>
              <p className="text-xs text-white/60">
                {ev.place} · {ev.time}
              </p>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] text-[#87CEEB]">{ev.attendees} participants</span>
                <motion.button
                  type="button"
                  className="rounded-full bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] px-3 py-1 text-[11px] font-bold text-[#0a1628] shadow-lg shadow-cyan-500/20"
                  whileTap={{ scale: 0.95 }}
                  whileHover={{ scale: 1.03 }}
                >
                  Rejoindre
                </motion.button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
