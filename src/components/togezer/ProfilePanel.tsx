import React from 'react';
import { motion } from 'framer-motion';

const interests = ['Randonnée', 'Photo', 'Musique live', 'Bénévolat', 'Cuisine'];

export function ProfilePanel() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.28 }}
      className="space-y-4"
    >
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0f2744] to-[#0a1628] ring-1 ring-white/10">
        <div className="relative h-28">
          <img
            src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80"
            alt=""
            className="h-full w-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] to-transparent" />
        </div>
        <div className="-mt-10 flex flex-col items-center px-4 pb-4">
          <motion.div
            className="h-20 w-20 rounded-[28px] border-4 border-[#0a1628] bg-gradient-to-br from-[#DEB887] to-[#40E0D0] shadow-xl"
            whileHover={{ rotate: [0, -3, 3, 0] }}
            transition={{ duration: 0.5 }}
          />
          <p className="mt-3 text-lg font-bold text-white">Camille R.</p>
          <p className="text-xs text-white/55">Nice · Membre depuis 2024</p>
        </div>
      </div>
      <div className="rounded-3xl border border-white/10 bg-white/5 p-4 ring-1 ring-white/5 backdrop-blur-md">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#87CEEB]">
          Centres d&apos;intérêt
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {interests.map((tag, i) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -2, backgroundColor: 'rgba(64,224,208,0.2)' }}
              className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-white/90 ring-1 ring-white/10"
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>
      <motion.div
        className="rounded-3xl border border-dashed border-[#40E0D0]/40 bg-[#228B22]/10 p-4"
        whileHover={{ borderColor: 'rgba(64,224,208,0.7)' }}
      >
        <p className="text-sm font-semibold text-white">Prochaine étape</p>
        <p className="mt-1 text-xs text-white/65">
          Créez un événement, invitez vos amis et suivez les réponses en temps réel.
        </p>
        <motion.button
          type="button"
          className="mt-3 w-full rounded-2xl bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] py-2.5 text-sm font-bold text-[#0a1628]"
          whileTap={{ scale: 0.98 }}
        >
          Publier une activité
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
