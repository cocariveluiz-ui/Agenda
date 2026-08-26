import React from 'react';
import { motion } from 'motion/react';
import {
  BookOpen,
  Calendar,
  GraduationCap,
  Library,
  Users,
  Database,
  CheckCircle2,
  Sparkles,
  LayoutDashboard,
  Sun,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ActiveTab } from '../types';

interface NavbarProps {
  onOpenBackupModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBackupModal }) => {
  const { activeTab, setActiveTab, stats } = useApp();

  const navItems: { id: ActiveTab; label: string; icon: React.ReactNode; badge?: string | number }[] = [
    {
      id: 'devocional',
      label: 'Devocional Diário',
      icon: <Sun className="w-4 h-4 text-[#E6D488]" />,
      badge: 'Hoje',
    },
    {
      id: 'biblia',
      label: 'Plano Bíblico',
      icon: <BookOpen className="w-4 h-4" />,
      badge: `${stats.percentBibleCompleted}%`,
    },
    {
      id: 'teologia',
      label: 'Curso de Teologia',
      icon: <GraduationCap className="w-4 h-4" />,
      badge: `${stats.theologyLessonsCompleted}/${stats.totalTheologyLessons}`,
    },
    {
      id: 'livros',
      label: 'Livros Auxiliares',
      icon: <Library className="w-4 h-4" />,
      badge: stats.booksReadingCount > 0 ? `${stats.booksReadingCount} lendo` : undefined,
    },
    {
      id: 'rjm',
      label: 'Acompanhamento RJM',
      icon: <Users className="w-4 h-4" />,
      badge: stats.totalRJMRecords > 0 ? stats.totalRJMRecords : undefined,
    },
    {
      id: 'painel',
      label: 'Painel & Resumo Geral',
      icon: <LayoutDashboard className="w-4 h-4" />,
      badge: stats.totalDailyLogs > 0 ? `${stats.totalDailyLogs} logs` : undefined,
    },
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#5A5A40] border-b border-[#4A4A35] text-[#F5F5F0] shadow-md">
      {/* Top Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#8E8E68] flex items-center justify-center shadow-inner text-white border border-[#A2A27E]/40">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif italic font-bold text-lg text-[#FDFCF8] tracking-wide">
                  TeoPlan & RJM
                </h1>
                <span className="text-[10px] uppercase font-semibold px-2 py-0.5 bg-[#4A4A35] text-[#E6E6DA] border border-[#6A6A50] rounded-full">
                  Estudos & Mocidade
                </span>
              </div>
              <p className="text-xs text-[#D8D8C8] font-sans hidden sm:block">
                Estudos Bíblicos • Teologia • Reuniões de Jovens & Menores
              </p>
            </div>
          </div>

          {/* Quick Stats & Backup Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden md:flex items-center gap-4 bg-[#4A4A35] border border-[#6A6A50]/70 px-3 py-1.5 rounded-full text-xs text-[#E6E6DA]">
              <div className="flex items-center gap-1.5" title="Capítulos bíblicos lidos">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#A8C490]" />
                <span className="font-semibold text-white">{stats.totalChaptersRead}</span>
                <span className="text-[#C8C8B8]">/ 1.189 caps</span>
              </div>
              <div className="h-3 w-px bg-[#6A6A50]" />
              <div className="flex items-center gap-1.5" title="Última quantidade de recitativos">
                <Sparkles className="w-3.5 h-3.5 text-[#E6D488]" />
                <span className="font-semibold text-white">{stats.recentRJMRecitatives}</span>
                <span className="text-[#C8C8B8]">recitativos RJM</span>
              </div>
            </div>

            <button
              onClick={onOpenBackupModal}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[#3A3A30] bg-[#E6E6DA] hover:bg-[#D8D8C8] rounded-full transition-colors shadow-xs uppercase tracking-wider"
              title="Exportar/Importar dados e backups"
            >
              <Database className="w-3.5 h-3.5 text-[#5A5A40]" />
              <span className="hidden sm:inline">Backup</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-[#4A4A35] border-t border-[#3A3A28]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-1 sm:space-x-2 overflow-x-auto py-2 scrollbar-thin" aria-label="Abas de Navegação">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-150 ${
                    isActive
                      ? 'text-[#FDFCF8] font-semibold'
                      : 'text-[#D8D8C8] hover:text-white hover:bg-[#5A5A40]/50'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      className="absolute inset-0 bg-[#8E8E68]/40 rounded-xl border border-[#8E8E68]/60 shadow-xs"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10">{item.icon}</span>
                  <span className="relative z-10">{item.label}</span>
                  {item.badge !== undefined && (
                    <span
                      className={`relative z-10 text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-[#FDFCF8] text-[#5A5A40]'
                          : 'bg-[#5A5A40] text-[#D8D8C8] border border-[#6A6A50]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
};
