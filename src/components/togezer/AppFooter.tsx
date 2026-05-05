import React from 'react';
import { motion } from 'framer-motion';

const social = [
  { label: 'Instagram', hint: '@togezer.app' },
  { label: 'TikTok', hint: 'Moments ensemble' },
  { label: 'LinkedIn', hint: 'Communauté pro' },
];

export function AppFooter() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="mt-8 border-t border-white/10 bg-gradient-to-b from-transparent to-black/25 pb-6 pt-8 sm:pb-8"
    >
      <div className="mx-auto max-w-lg px-4 sm:px-5">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-bold text-white">Togezer</p>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-white/55">
              Une expérience visuelle de démonstration : rencontres locales, événements partagés et
              messagerie intégrée.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#87CEEB]">
              Réseaux
            </p>
            <ul className="space-y-2">
              {social.map((s) => (
                <li key={s.label}>
                  <motion.a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="group flex items-center gap-2 text-sm text-white/70"
                    whileHover={{ x: 6, color: '#40E0D0' }}
                  >
                    <motion.span
                      className="h-px w-6 bg-[#40E0D0]/0 group-hover:bg-[#40E0D0]"
                      layout
                    />
                    <span>
                      {s.label}
                      <span className="block text-[10px] text-white/40">{s.hint}</span>
                    </span>
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-[11px] text-white/45">
          {['Mentions légales', 'Confidentialité', 'Conditions', 'Accessibilité'].map((link) => (
            <motion.a
              key={link}
              href="#"
              onClick={(e) => e.preventDefault()}
              className="relative"
              whileHover={{ color: '#DEB887' }}
            >
              <span className="relative z-10">{link}</span>
              <motion.span
                className="absolute -bottom-0.5 left-0 h-px w-full origin-left bg-[#DEB887]"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.22 }}
              />
            </motion.a>
          ))}
        </div>
        <p className="mt-4 text-center text-[10px] text-white/35">
          © {new Date().getFullYear()} Togezer · Démo interface uniquement
        </p>
      </div>
    </motion.footer>
  );
}
