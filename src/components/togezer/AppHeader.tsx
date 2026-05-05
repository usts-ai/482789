import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const menuItems = [
  { id: 'decouvrir', label: 'Découvrir' },
  { id: 'messages', label: 'Messages' },
  { id: 'profil', label: 'Profil' },
];

type Props = {
  active: string;
  onSelect: (id: string) => void;
};

export function AppHeader({ active, onSelect }: Props) {
  const [open, setOpen] = useState(false);
  const [hoverMenu, setHoverMenu] = useState<string | null>(null);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
      className="sticky top-0 z-50 border-b border-white/10 bg-[#0a1628]/85 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <motion.div
            className="h-9 w-9 rounded-2xl bg-gradient-to-br from-[#40E0D0] via-[#00BFFF] to-[#228B22] shadow-lg shadow-cyan-500/25"
            whileHover={{ scale: 1.06, rotate: -4 }}
            whileTap={{ scale: 0.96 }}
          />
          <div>
            <p className="text-sm font-semibold tracking-tight text-white">Togezer</p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#87CEEB]/90">
              Activités près de chez vous
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-1 sm:flex">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className="relative"
              onMouseEnter={() => setHoverMenu(item.id)}
              onMouseLeave={() => setHoverMenu(null)}
            >
              <motion.button
                type="button"
                onClick={() => onSelect(item.id)}
                className={`relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  active === item.id ? 'text-white' : 'text-white/60 hover:text-white'
                }`}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
              >
                {active === item.id && (
                  <motion.span
                    layoutId="navpill"
                    className="absolute inset-0 -z-10 rounded-full bg-white/15 ring-1 ring-white/20"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                {item.label}
              </motion.button>
              <AnimatePresence>
                {hoverMenu === item.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.18 }}
                    className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 w-44 -translate-x-1/2 rounded-xl border border-white/10 bg-[#0f2744]/95 px-3 py-2 text-[10px] text-white/80 shadow-xl backdrop-blur-md"
                  >
                    {item.id === 'decouvrir' && (
                      <span>Explorer les sorties et événements locaux en direct.</span>
                    )}
                    {item.id === 'messages' && (
                      <span>Invitations et discussions avec les membres de vos activités.</span>
                    )}
                    {item.id === 'profil' && (
                      <span>
                        Centres d&apos;intérêt, préférences et préparation de vos prochains plans.
                      </span>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <motion.div
            className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-[10px] font-semibold text-[#40E0D0]">3</span>
            <motion.span
              className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#E2725B]"
              animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          </motion.div>
          <motion.button
            type="button"
            className="rounded-2xl bg-white/10 px-3 py-2 text-xs font-semibold text-white ring-1 ring-white/15 sm:hidden"
            whileTap={{ scale: 0.96 }}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
          >
            Menu
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#0a1628]/95 sm:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelect(item.id);
                    setOpen(false);
                  }}
                  className={`rounded-xl px-3 py-2 text-left text-sm ${
                    active === item.id ? 'bg-white/15 text-white' : 'text-white/70'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
