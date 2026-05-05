import React from 'react';
import { motion } from 'framer-motion';

const tabs = [
  { id: 'decouvrir', label: 'Découvrir' },
  { id: 'messages', label: 'Messages' },
  { id: 'profil', label: 'Profil' },
];

type Props = {
  active: string;
  onChange: (id: string) => void;
};

export function BottomTabBar({ active, onChange }: Props) {
  return (
    <motion.nav
      initial={{ y: 48, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 280, damping: 28, delay: 0.1 }}
      className="fixed bottom-0 left-0 right-0 z-50 sm:static sm:z-auto"
    >
      <div className="mx-auto max-w-lg border-t border-white/10 bg-[#0a1628]/92 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-2xl sm:mt-6 sm:rounded-3xl sm:border sm:border-white/10 sm:pb-3 sm:shadow-2xl sm:shadow-black/40">
        <div className="flex items-stretch justify-around gap-1">
        {tabs.map((t) => {
          const isOn = active === t.id;
          return (
            <motion.button
              key={t.id}
              type="button"
              onClick={() => onChange(t.id)}
              className={`relative flex flex-1 flex-col items-center gap-1 rounded-2xl py-2 text-[10px] font-semibold sm:text-xs ${
                isOn ? 'text-white' : 'text-white/45'
              }`}
              whileTap={{ scale: 0.94 }}
            >
              {isOn && (
                <motion.span
                  layoutId="tabglow"
                  className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-t from-[#40E0D0]/25 to-transparent ring-1 ring-[#40E0D0]/30"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span
                className={`h-1.5 w-1.5 rounded-full ${isOn ? 'bg-[#40E0D0]' : 'bg-white/25'}`}
              />
              {t.label}
            </motion.button>
          );
        })}
        </div>
      </div>
    </motion.nav>
  );
}
