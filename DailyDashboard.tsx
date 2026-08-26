import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  PlusCircle,
  BookOpen,
  GraduationCap,
  Library,
  Clock,
  Quote,
  Trash2,
  Filter,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  TrendingUp,
  BookmarkCheck,
  Award,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StudyCategory, DailyStudyLog } from '../types';

export const DailyDashboard: React.FC = () => {
  const {
    dailyLogs,
    addDailyLog,
    deleteDailyLog,
    stats,
    setActiveTab,
    theologyModules,
    auxiliaryBooks,
    bibleBooks,
  } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    title: '',
    category: 'biblia' as StudyCategory,
    reference: '',
    durationMinutes: 30,
    summary: '',
    insights: '',
    keyVerseOrQuote: '',
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    addDailyLog({
      date: formData.date,
      title: formData.title,
      category: formData.category,
      reference: formData.reference,
      durationMinutes: Number(formData.durationMinutes) || 0,
      summary: formData.summary,
      insights: formData.insights,
      keyVerseOrQuote: formData.keyVerseOrQuote,
    });

    setFormData({
      date: new Date().toISOString().split('T')[0],
      title: '',
      category: 'biblia',
      reference: '',
      durationMinutes: 30,
      summary: '',
      insights: '',
      keyVerseOrQuote: '',
    });
    setIsModalOpen(false);
  };

  const getCategoryBadge = (cat: StudyCategory) => {
    switch (cat) {
      case 'biblia':
        return { label: 'Leitura Bíblica', bg: 'bg-[#F2F2EB] text-[#5A5A40] border-[#8E8E68]/40', icon: <BookOpen className="w-3.5 h-3.5" /> };
      case 'teologia':
        return { label: 'Teologia', bg: 'bg-[#F0F4F2] text-[#425E50] border-[#95B5A5]/40', icon: <GraduationCap className="w-3.5 h-3.5" /> };
      case 'livro':
        return { label: 'Livro Auxiliar', bg: 'bg-[#F7F5EF] text-[#6A5E3E] border-[#BDB088]/40', icon: <Library className="w-3.5 h-3.5" /> };
      case 'devocional':
        return { label: 'Devocional / Oração', bg: 'bg-[#F7F0EE] text-[#7A4B45] border-[#CCA5A0]/40', icon: <Sparkles className="w-3.5 h-3.5" /> };
      case 'rjm_prep':
        return { label: 'Preparação RJM', bg: 'bg-[#F4F2F7] text-[#584D6B] border-[#AFA6C2]/40', icon: <Award className="w-3.5 h-3.5" /> };
      default:
        return { label: 'Geral', bg: 'bg-[#F2F2EB] text-[#3A3A30] border-[#E6E6DA]', icon: <Calendar className="w-3.5 h-3.5" /> };
    }
  };

  const filteredLogs = dailyLogs.filter((log) => {
    const matchesCategory = selectedCategoryFilter === 'todos' || log.category === selectedCategoryFilter;
    const matchesSearch =
      log.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (log.reference && log.reference.toLowerCase().includes(searchQuery.toLowerCase())) ||
      log.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.insights.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Calculate current streak / today logged
  const todayStr = new Date().toISOString().split('T')[0];
  const loggedToday = dailyLogs.some((l) => l.date === todayStr);

  // Suggested references helper
  const handleQuickPreset = (presetType: 'biblia' | 'teologia' | 'livro') => {
    if (presetType === 'biblia') {
      const activeBook = bibleBooks.find((b) => b.completedChapters.length < b.totalChapters) || bibleBooks[0];
      const nextChapter = (activeBook.completedChapters[activeBook.completedChapters.length - 1] || 0) + 1;
      setFormData((prev) => ({
        ...prev,
        category: 'biblia',
        title: `Leitura diária em ${activeBook.name}`,
        reference: `${activeBook.name} cap. ${nextChapter > activeBook.totalChapters ? 1 : nextChapter}`,
      }));
    } else if (presetType === 'teologia') {
      const activeModule = theologyModules.find((m) => m.lessons.some((l) => !l.completed)) || theologyModules[0];
      const pendingLesson = activeModule.lessons.find((l) => !l.completed) || activeModule.lessons[0];
      setFormData((prev) => ({
        ...prev,
        category: 'teologia',
        title: `Estudo: ${pendingLesson.title}`,
        reference: `${activeModule.title}`,
      }));
    } else if (presetType === 'livro') {
      const activeBook = auxiliaryBooks.find((b) => b.status === 'lendo') || auxiliaryBooks[0];
      if (activeBook) {
        setFormData((prev) => ({
          ...prev,
          category: 'livro',
          title: `Leitura: ${activeBook.title}`,
          reference: `Páginas ${activeBook.currentPage} a ${Math.min(activeBook.currentPage + 15, activeBook.totalPages)}`,
        }));
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Banner & Quick Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Daily Streak & Status */}
        <div className="bg-white rounded-2xl p-5 border border-[#E6E6DA] shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#707050]">
              Status de Hoje
            </span>
            <span className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
              loggedToday ? 'bg-[#F0F5EE] text-[#3D6638] border border-[#A8CFA3]' : 'bg-[#F9F6ED] text-[#705828] border border-[#D5C28F]'
            }`}>
              {loggedToday ? <CheckCircle2 className="w-3.5 h-3.5 text-[#3D6638]" /> : <Clock className="w-3.5 h-3.5 text-[#705828]" />}
              {loggedToday ? 'Estudo Registrado' : 'Pendente'}
            </span>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-bold text-[#2C2C24] font-serif">
              {loggedToday ? 'Meta Cumprida!' : 'Dedique seu Tempo'}
            </h3>
            <p className="text-xs text-[#707050] mt-1">
              {loggedToday
                ? 'Você já alimentou seu espírito e mente hoje.'
                : 'Registre seu capítulo bíblico, aula ou leitura de hoje.'}
            </p>
          </div>
          <button
            onClick={() => {
              setFormData((prev) => ({ ...prev, date: todayStr }));
              setIsModalOpen(true);
            }}
            className="mt-4 w-full flex items-center justify-center gap-2 py-2 px-3 bg-[#5A5A40] hover:bg-[#4A4A35] text-[#FDFCF8] font-semibold text-xs rounded-xl transition-colors shadow-xs"
          >
            <PlusCircle className="w-4 h-4 text-[#8E8E68]" />
            <span>Registrar Estudo de Hoje</span>
          </button>
        </div>

        {/* Bible Progress Card */}
        <div
          onClick={() => setActiveTab('biblia')}
          className="bg-white rounded-2xl p-5 border border-[#E6E6DA] shadow-xs cursor-pointer hover:border-[#8E8E68] hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#707050] flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-[#5A5A40]" />
              Plano Bíblico
            </span>
            <span className="text-xs font-bold text-[#5A5A40] bg-[#F2F2EB] px-2.5 py-0.5 rounded-full border border-[#8E8E68]/40">
              {stats.percentBibleCompleted}%
            </span>
          </div>
          <div className="mt-3">
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-bold text-[#2C2C24]">{stats.totalChaptersRead}</span>
              <span className="text-xs text-[#707050]">/ 1.189 capítulos</span>
            </div>
            <div className="w-full bg-[#F2F2EB] h-2 rounded-full mt-2.5 overflow-hidden">
              <div
                className="bg-[#5A5A40] h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.max(stats.percentBibleCompleted, 2)}%` }}
              />
            </div>
            <p className="text-xs text-[#707050] mt-2 flex items-center justify-between">
              <span>Restam {stats.chaptersRemaining} caps</span>
              <span className="text-[#5A5A40] group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5 font-medium">
                Ver plano <ArrowRight className="w-3 h-3" />
              </span>
            </p>
          </div>
        </div>

        {/* Theology Course Card */}
        <div
          onClick={() => setActiveTab('teologia')}
          className="bg-white rounded-2xl p-5 border border-[#E6E6DA] shadow-xs cursor-pointer hover:border-[#8E8E68] hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#707050] flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-[#425E50]" />
              Curso de Teologia
            </span>
            <span className="text-xs font-bold text-[#425E50] bg-[#F0F4F2] px-2.5 py-0.5 rounded-full border border-[#95B5A5]/40">
              {stats.percentTheologyCompleted}%
            </span>
          </div>
          <div className="mt-3">
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-bold text-[#2C2C24]">{stats.theologyLessonsCompleted}</span>
              <span className="text-xs text-[#707050]">/ {stats.totalTheologyLessons} aulas concluídas</span>
            </div>
            <div className="w-full bg-[#F2F2EB] h-2 rounded-full mt-2.5 overflow-hidden">
              <div
                className="bg-[#425E50] h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.max(stats.percentTheologyCompleted, 3)}%` }}
              />
            </div>
            <p className="text-xs text-[#707050] mt-2 flex items-center justify-between">
              <span>{theologyModules.length} módulos ativos</span>
              <span className="text-[#425E50] group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5 font-medium">
                Acessar aulas <ArrowRight className="w-3 h-3" />
              </span>
            </p>
          </div>
        </div>

        {/* Auxiliary Books Card */}
        <div
          onClick={() => setActiveTab('livros')}
          className="bg-white rounded-2xl p-5 border border-[#E6E6DA] shadow-xs cursor-pointer hover:border-[#8E8E68] hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#707050] flex items-center gap-1.5">
              <Library className="w-4 h-4 text-[#6A5E3E]" />
              Livros Auxiliares
            </span>
            <span className="text-xs font-bold text-[#6A5E3E] bg-[#F7F5EF] px-2.5 py-0.5 rounded-full border border-[#BDB088]/40">
              {stats.booksReadingCount} lendo
            </span>
          </div>
          <div className="mt-3">
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-bold text-[#2C2C24]">{stats.booksFinishedCount}</span>
              <span className="text-xs text-[#707050]">livros lidos</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-[#707050] mt-3 pt-1 border-t border-[#F2F2EB]">
              <span className="flex items-center gap-1">
                <BookmarkCheck className="w-3.5 h-3.5 text-[#6A5E3E]" />
                {stats.booksReadingCount} em andamento
              </span>
              <span>•</span>
              <span>{auxiliaryBooks.length} cadastrados</span>
            </div>
          </div>
        </div>
      </div>

      {/* Inspirational Daily Verse Banner */}
      <div className="bg-[#4A4A35] text-[#F5F5F0] rounded-2xl p-6 sm:p-7 shadow-md border border-[#3A3A28] relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-[#8E8E68]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#8E8E68]/30 border border-[#8E8E68]/50 rounded-full text-[#F5F5F0] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#E6D488]" />
              <span>Versículo para Edificação e Meditação</span>
            </div>
            <blockquote className="font-serif italic text-lg sm:text-xl text-[#FDFCF8] leading-relaxed">
              &ldquo;Toda a Escritura é divinamente inspirada, e proveitosa para ensinar, para redarguir, para corrigir, para instruir em justiça; para que o homem de Deus seja perfeito, e perfeitamente instruído para toda a boa obra.&rdquo;
            </blockquote>
            <p className="text-xs sm:text-sm font-sans font-semibold text-[#E6E6DA]">
              2 Timóteo 3:16-17
            </p>
          </div>
          <div className="flex md:flex-col gap-2 shrink-0">
            <button
              onClick={() => setActiveTab('rjm')}
              className="px-4 py-2.5 bg-[#5A5A40] hover:bg-[#3A3A28] text-xs font-semibold text-[#FDFCF8] border border-[#6A6A50] rounded-full transition-colors flex items-center justify-center gap-2 shadow-xs"
            >
              <Award className="w-3.5 h-3.5 text-[#E6D488]" />
              <span>Acompanhar RJM</span>
            </button>
          </div>
        </div>
      </div>

      {/* Daily History & Timeline Section */}
      <div className="bg-white rounded-2xl border border-[#E6E6DA] p-5 sm:p-7 shadow-xs">
        {/* Header & Filter Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#F2F2EB]">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-serif font-bold text-[#2C2C24] flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#5A5A40]" />
                Agenda & Histórico Diário de Estudos
              </h2>
            </div>
            <p className="text-xs text-[#707050] mt-0.5">
              Registro cronológico de leituras, reflexões, aulas e notas práticas.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar nas anotações..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="text-xs py-2 pl-3 pr-8 rounded-xl border border-[#E6E6DA] focus:outline-none focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] w-44 sm:w-56 bg-[#FDFCF8]"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1 bg-[#F2F2EB] p-1 rounded-xl">
              <button
                onClick={() => setSelectedCategoryFilter('todos')}
                className={`text-xs px-2.5 py-1 rounded-lg font-medium transition-colors ${
                  selectedCategoryFilter === 'todos'
                    ? 'bg-white text-[#2C2C24] shadow-xs font-semibold'
                    : 'text-[#707050] hover:text-[#2C2C24]'
                }`}
              >
                Todos
              </button>
              <button
                onClick={() => setSelectedCategoryFilter('biblia')}
                className={`text-xs px-2.5 py-1 rounded-lg font-medium transition-colors ${
                  selectedCategoryFilter === 'biblia'
                    ? 'bg-white text-[#2C2C24] shadow-xs font-semibold'
                    : 'text-[#707050] hover:text-[#2C2C24]'
                }`}
              >
                Bíblia
              </button>
              <button
                onClick={() => setSelectedCategoryFilter('teologia')}
                className={`text-xs px-2.5 py-1 rounded-lg font-medium transition-colors ${
                  selectedCategoryFilter === 'teologia'
                    ? 'bg-white text-[#2C2C24] shadow-xs font-semibold'
                    : 'text-[#707050] hover:text-[#2C2C24]'
                }`}
              >
                Teologia
              </button>
              <button
                onClick={() => setSelectedCategoryFilter('livro')}
                className={`text-xs px-2.5 py-1 rounded-lg font-medium transition-colors ${
                  selectedCategoryFilter === 'livro'
                    ? 'bg-white text-[#2C2C24] shadow-xs font-semibold'
                    : 'text-[#707050] hover:text-[#2C2C24]'
                }`}
              >
                Livros
              </button>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#5A5A40] hover:bg-[#4A4A35] text-white text-xs font-semibold rounded-full shadow-xs transition-colors"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Novo Registro</span>
            </button>
          </div>
        </div>

        {/* Timeline Entries List */}
        <div className="mt-6">
          {filteredLogs.length === 0 ? (
            <div className="text-center py-12 px-4 border border-dashed border-[#E6E6DA] rounded-2xl bg-[#F9F9F4]">
              <Calendar className="w-10 h-10 text-[#8C8C70] mx-auto mb-3" />
              <h3 className="text-sm font-semibold text-[#2C2C24]">Nenhum registro encontrado</h3>
              <p className="text-xs text-[#707050] mt-1 max-w-sm mx-auto">
                {searchQuery || selectedCategoryFilter !== 'todos'
                  ? 'Nenhum item corresponde aos filtros selecionados. Tente ajustar os termos de busca.'
                  : 'Comece registrando o que você leu ou estudou hoje para manter seu histórico organizado.'}
              </p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 bg-[#5A5A40] text-[#FDFCF8] text-xs font-semibold rounded-full hover:bg-[#4A4A35] transition-colors"
              >
                <PlusCircle className="w-4 h-4 text-[#8E8E68]" />
                <span>Adicionar Primeiro Registro</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredLogs.map((log) => {
                const catBadge = getCategoryBadge(log.category);
                const formattedDate = new Date(log.date + 'T00:00:00').toLocaleDateString('pt-BR', {
                  weekday: 'short',
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                });

                return (
                  <motion.div
                    key={log.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-4 sm:p-5 rounded-2xl border border-[#E6E6DA] hover:border-[#8E8E68] hover:shadow-xs transition-all bg-white group border-l-4 border-l-[#8E8E68]"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${catBadge.bg}`}>
                            {catBadge.icon}
                            {catBadge.label}
                          </span>
                          <span className="text-xs text-[#8C8C70] font-medium capitalize">
                            {formattedDate}
                          </span>
                          {log.durationMinutes > 0 && (
                            <span className="inline-flex items-center gap-1 text-[11px] text-[#707050] bg-[#F2F2EB] px-2 py-0.5 rounded-md">
                              <Clock className="w-3 h-3 text-[#8C8C70]" />
                              {log.durationMinutes} min
                            </span>
                          )}
                          {log.reference && (
                            <span className="text-xs font-semibold text-[#5A5A40] bg-[#F2F2EB] border border-[#8E8E68]/30 px-2 py-0.5 rounded-md">
                              {log.reference}
                            </span>
                          )}
                        </div>

                        <h4 className="text-base font-bold text-[#2C2C24] group-hover:text-[#5A5A40] transition-colors">
                          {log.title}
                        </h4>
                      </div>

                      <button
                        onClick={() => deleteDailyLog(log.id)}
                        className="opacity-60 group-hover:opacity-100 text-[#8C8C70] hover:text-rose-600 transition-opacity p-1.5 hover:bg-rose-50 rounded-lg self-end sm:self-start"
                        title="Excluir este registro"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Summary and Insights */}
                    {log.summary && (
                      <div className="mt-3 text-xs sm:text-sm text-[#3A3A30] leading-relaxed bg-[#F9F9F4] p-3 rounded-xl border border-[#E6E6DA]">
                        <span className="font-semibold text-[#2C2C24] block text-xs mb-1">
                          Resumo / O que foi estudado:
                        </span>
                        {log.summary}
                      </div>
                    )}

                    {log.insights && (
                      <div className="mt-2.5 text-xs sm:text-sm text-[#3A3A30] bg-[#F4F4EE] p-3 rounded-xl border border-[#8E8E68]/30">
                        <span className="font-semibold text-[#5A5A40] block text-xs mb-1">
                          Insights & Aplicação Prática:
                        </span>
                        {log.insights}
                      </div>
                    )}

                    {log.keyVerseOrQuote && (
                      <div className="mt-2.5 flex items-start gap-2 text-xs italic text-[#5A5A40] border-l-2 border-[#8E8E68] pl-3 py-0.5">
                        <Quote className="w-3.5 h-3.5 text-[#8E8E68] shrink-0 mt-0.5" />
                        <span>{log.keyVerseOrQuote}</span>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* New Daily Study Log Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C2C24]/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-xl border border-[#E6E6DA] w-full max-w-xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between p-5 border-b border-[#F2F2EB]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-[#F2F2EB] flex items-center justify-center text-[#5A5A40]">
                    <PlusCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif italic font-bold text-[#2C2C24] text-lg">
                      Novo Registro de Estudo
                    </h3>
                    <p className="text-xs text-[#707050]">
                      Grave o que foi lido, meditado ou assistido no dia.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-[#8C8C70] hover:text-[#2C2C24] text-sm font-semibold p-1"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleFormSubmit} className="p-5 space-y-4">
                {/* Quick Presets */}
                <div className="bg-[#F9F9F4] p-3 rounded-xl border border-[#E6E6DA] text-xs">
                  <span className="font-semibold text-[#2C2C24] block mb-1.5">
                    Preenchimento Rápido com Base no seu Progresso:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleQuickPreset('biblia')}
                      className="px-2.5 py-1 bg-white hover:bg-[#F2F2EB] border border-[#E6E6DA] hover:border-[#8E8E68] rounded-lg text-[#5A5A40] font-medium transition-colors"
                    >
                      📖 Próximo Capítulo Bíblico
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickPreset('teologia')}
                      className="px-2.5 py-1 bg-white hover:bg-[#F0F4F2] border border-[#E6E6DA] hover:border-[#95B5A5] rounded-lg text-[#425E50] font-medium transition-colors"
                    >
                      🎓 Próxima Aula Teologia
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickPreset('livro')}
                      className="px-2.5 py-1 bg-white hover:bg-[#F7F5EF] border border-[#E6E6DA] hover:border-[#BDB088] rounded-lg text-[#6A5E3E] font-medium transition-colors"
                    >
                      📚 Livro em Leitura
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                      Data do Estudo
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] bg-[#FDFCF8]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                      Categoria
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value as StudyCategory })}
                      className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] bg-[#FDFCF8]"
                    >
                      <option value="biblia">📖 Leitura Bíblica</option>
                      <option value="teologia">🎓 Curso de Teologia</option>
                      <option value="livro">📚 Livro Auxiliar</option>
                      <option value="devocional">🕊️ Devocional / Oração</option>
                      <option value="rjm_prep">📜 Preparação RJM</option>
                      <option value="outro">📝 Outro Estudo</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                    Título / Tema Principal <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Leitura de João 14 e reflexão sobre a paz de Cristo"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] bg-[#FDFCF8]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                      Referência / Módulo / Páginas
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: João 14:1-27 ou Teologia Módulo 1"
                      value={formData.reference}
                      onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
                      className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] bg-[#FDFCF8]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                      Tempo Dedicado (Minutos)
                    </label>
                    <input
                      type="number"
                      min="5"
                      max="600"
                      value={formData.durationMinutes}
                      onChange={(e) => setFormData({ ...formData, durationMinutes: Number(e.target.value) })}
                      className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] bg-[#FDFCF8]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                    Resumo do que foi estudado
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Breve resumo dos tópicos abordados..."
                    value={formData.summary}
                    onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] bg-[#FDFCF8]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                    Notas Rápidas, Insights & Aplicação Pessoal
                  </label>
                  <textarea
                    rows={2}
                    placeholder="O que o Senhor falou ao seu coração? Como aplicar na prática?"
                    value={formData.insights}
                    onChange={(e) => setFormData({ ...formData, insights: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] bg-[#FDFCF8]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                    Versículo-Chave ou Citação Memorável
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Deixo-vos a paz, a minha paz vos dou... (Jo 14:27)"
                    value={formData.keyVerseOrQuote}
                    onChange={(e) => setFormData({ ...formData, keyVerseOrQuote: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] bg-[#FDFCF8]"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#F2F2EB]">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-[#707050] hover:text-[#2C2C24] bg-[#F2F2EB] hover:bg-[#E6E6DA] rounded-full transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-semibold text-white bg-[#5A5A40] hover:bg-[#4A4A35] rounded-full shadow-xs transition-colors"
                  >
                    Salvar Registro Diário
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
