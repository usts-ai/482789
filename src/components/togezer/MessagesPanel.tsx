import React from 'react';
import { motion } from 'framer-motion';
import { MOCK_MESSAGES } from '../../data/togezerMock';

export function MessagesPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.28 }}
      className="space-y-3"
    >
      <div className="rounded-3xl border border-white/10 bg-[#0f2744]/75 p-4 ring-1 ring-white/5 backdrop-blur-xl">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#87CEEB]">
          Messagerie
        </p>
        <h2 className="mt-1 text-lg font-bold text-white">Vos conversations</h2>
        <p className="mt-1 text-xs text-white/60">
          Invitations, rappels et échanges autour de vos prochaines sorties.
        </p>
      </div>
      <ul className="space-y-2">
        {MOCK_MESSAGES.map((m, i) => (
          <motion.li
            key={m.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            whileHover={{ scale: 1.01, backgroundColor: 'rgba(255,255,255,0.06)' }}
            className="flex cursor-default items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 ring-1 ring-white/5"
          >
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#40E0D0]/40 to-[#228B22]/35 text-sm font-bold text-white">
              {m.name.charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-sm font-semibold text-white">{m.name}</p>
                {m.unread && (
                  <span className="h-2 w-2 flex-shrink-0 rounded-full bg-[#E2725B]" />
                )}
              </div>
              <p className="truncate text-xs text-white/55">{m.preview}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
