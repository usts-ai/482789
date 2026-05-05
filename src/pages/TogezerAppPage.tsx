import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppHeader } from '../components/togezer/AppHeader';
import { BottomTabBar } from '../components/togezer/BottomTabBar';
import { AppFooter } from '../components/togezer/AppFooter';
import { DiscoverSection } from '../components/togezer/DiscoverSection';
import { MessagesPanel } from '../components/togezer/MessagesPanel';
import { ProfilePanel } from '../components/togezer/ProfilePanel';

export default function TogezerAppPage() {
  const [section, setSection] = useState('decouvrir');

  return (
    <div className="min-h-screen bg-[#050b14] text-white antialiased">
      <div
        className="pointer-events-none fixed inset-0 opacity-90"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(64,224,208,0.18), transparent), radial-gradient(ellipse 60% 40% at 100% 50%, rgba(34,139,34,0.12), transparent), radial-gradient(ellipse 50% 30% at 0% 80%, rgba(0,191,255,0.1), transparent)',
        }}
      />
      <div className="relative mx-auto min-h-screen max-w-lg sm:max-w-xl sm:py-6">
        <div className="overflow-hidden sm:rounded-[2rem] sm:border sm:border-white/10 sm:bg-[#0a1628]/65 sm:shadow-2xl sm:shadow-black/50 sm:ring-1 sm:ring-white/5 sm:backdrop-blur-xl">
          <AppHeader active={section} onSelect={setSection} />
          <main className="px-4 pb-28 pt-4 sm:px-5 sm:pb-6">
            <AnimatePresence mode="wait">
              {section === 'decouvrir' && (
                <motion.div
                  key="decouvrir"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <DiscoverSection />
                </motion.div>
              )}
              {section === 'messages' && (
                <motion.div
                  key="messages"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <MessagesPanel />
                </motion.div>
              )}
              {section === 'profil' && (
                <motion.div
                  key="profil"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProfilePanel />
                </motion.div>
              )}
            </AnimatePresence>
            <BottomTabBar active={section} onChange={setSection} />
            <AppFooter />
          </main>
        </div>
      </div>
    </div>
  );
}
