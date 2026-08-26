/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { DailyDashboard } from './components/DailyDashboard';
import { DailyDevotional } from './components/DailyDevotional';
import { BibleReadingPlan } from './components/BibleReadingPlan';
import { TheologyCourse } from './components/TheologyCourse';
import { AuxiliaryBooks } from './components/AuxiliaryBooks';
import { RJMTracker } from './components/RJMTracker';
import { DataBackupModal } from './components/DataBackupModal';
import { BookOpen, Heart, Sparkles, Shield } from 'lucide-react';

const AppContent: React.FC = () => {
  const { activeTab } = useApp();
  const [isBackupModalOpen, setIsBackupModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCF8] text-[#3A3A30] font-sans selection:bg-[#8E8E68]/20 selection:text-[#2C2C24]">
      {/* Top Navbar */}
      <Navbar onOpenBackupModal={() => setIsBackupModalOpen(true)} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'devocional' && (
            <motion.div
              key="devocional"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
            >
              <DailyDevotional />
            </motion.div>
          )}

          {activeTab === 'biblia' && (
            <motion.div
              key="biblia"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
            >
              <BibleReadingPlan />
            </motion.div>
          )}

          {activeTab === 'teologia' && (
            <motion.div
              key="teologia"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
            >
              <TheologyCourse />
            </motion.div>
          )}

          {activeTab === 'livros' && (
            <motion.div
              key="livros"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
            >
              <AuxiliaryBooks />
            </motion.div>
          )}

          {activeTab === 'rjm' && (
            <motion.div
              key="rjm"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
            >
              <RJMTracker />
            </motion.div>
          )}

          {activeTab === 'painel' && (
            <motion.div
              key="painel"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
            >
              <DailyDashboard />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-[#4A4A35] border-t border-[#3A3A28] text-[#D8D8C8] py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#8E8E68]" />
            <span className="font-serif italic font-semibold text-[#F5F5F0]">
              TeoPlan & RJM — Organizador de Estudos & Reuniões
            </span>
          </div>

          <div className="flex items-center gap-4 text-[#C8C8B8]">
            <span>66 Livros • 1.189 Capítulos</span>
            <span>•</span>
            <span>Persistência Local Automática</span>
            <span>•</span>
            <button
              onClick={() => setIsBackupModalOpen(true)}
              className="text-[#E6E6DA] hover:text-white underline font-medium transition-colors"
            >
              Backup & Instruções
            </button>
          </div>
        </div>
      </footer>

      {/* Backup and Instructions Modal */}
      <DataBackupModal
        isOpen={isBackupModalOpen}
        onClose={() => setIsBackupModalOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
