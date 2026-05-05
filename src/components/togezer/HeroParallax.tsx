import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function HeroParallax() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.35]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <div ref={ref} className="relative overflow-hidden rounded-3xl ring-1 ring-white/10">
      <motion.div style={{ y, scale }} className="relative h-[220px] sm:h-[280px]">
        <motion.img
          src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1400&q=80"
          alt=""
          className="h-full w-full object-cover"
          style={{ opacity }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-[#0a1628]/55 to-transparent" />
      </motion.div>
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <motion.p
          className="mb-2 inline-flex rounded-full bg-white/10 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-[#40E0D0] ring-1 ring-white/15 backdrop-blur-md"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
        >
          Nouveau sur la Côte
        </motion.p>
        <motion.h1
          className="max-w-md text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, type: 'spring', stiffness: 260, damping: 22 }}
        >
          Rencontrez, partagez, vivez des moments qui comptent.
        </motion.h1>
        <motion.p
          className="mt-2 max-w-md text-sm text-white/75"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
        >
          Togezer réunit les personnes autour d&apos;événements locaux, de passions communes et de
          conversations simples.
        </motion.p>
        <motion.div
          className="mt-4 flex flex-wrap gap-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          {['Sorties', 'Ateliers', 'Sport', 'Culture'].map((label, i) => (
            <motion.span
              key={label}
              className="rounded-full bg-white/10 px-3 py-1 text-[11px] text-white/85 ring-1 ring-white/10 backdrop-blur"
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(64,224,208,0.25)' }}
              transition={{ delay: i * 0.04 }}
            >
              {label}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
