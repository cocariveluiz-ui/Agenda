import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  GraduationCap,
  CheckCircle2,
  Circle,
  PlusCircle,
  BookOpen,
  Clock,
  FileText,
  Calendar,
  Sparkles,
  Award,
  ChevronDown,
  ChevronUp,
  Tag,
  Save,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TheologyLesson, TheologyModule } from '../types';

export const TheologyCourse: React.FC = () => {
  const {
    theologyModules,
    toggleLessonCompleted,
    updateLessonNotes,
    addTheologyLesson,
    addTheologyModule,
    stats,
  } = useApp();

  const [expandedModuleId, setExpandedModuleId] = useState<string | null>(
    theologyModules[0]?.id || null
  );
  const [selectedLessonForNotes, setSelectedLessonForNotes] = useState<TheologyLesson | null>(null);
  const [lessonNotesDraft, setLessonNotesDraft] = useState('');
  const [lessonSummaryDraft, setLessonSummaryDraft] = useState('');

  // Modals for adding module / lesson
  const [isAddModuleModalOpen, setIsAddModuleModalOpen] = useState(false);
  const [newModuleTitle, setNewModuleTitle] = useState('');
  const [newModuleDesc, setNewModuleDesc] = useState('');
  const [newModuleInstructor, setNewModuleInstructor] = useState('');

  const [activeModuleForNewLesson, setActiveModuleForNewLesson] = useState<string | null>(null);
  const [newLessonTitle, setNewLessonTitle] = useState('');
  const [newLessonDuration, setNewLessonDuration] = useState('45 min');

  const handleOpenNotesEditor = (lesson: TheologyLesson) => {
    setSelectedLessonForNotes(lesson);
    setLessonNotesDraft(lesson.notes || '');
    setLessonSummaryDraft(lesson.summary || '');
  };

  const handleSaveLessonNotes = () => {
    if (selectedLessonForNotes) {
      updateLessonNotes(selectedLessonForNotes.id, lessonNotesDraft, lessonSummaryDraft);
      setSelectedLessonForNotes(null);
    }
  };

  const handleCreateModule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newModuleTitle.trim()) return;
    addTheologyModule(newModuleTitle, newModuleDesc, newModuleInstructor);
    setNewModuleTitle('');
    setNewModuleDesc('');
    setNewModuleInstructor('');
    setIsAddModuleModalOpen(false);
  };

  const handleCreateLesson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeModuleForNewLesson || !newLessonTitle.trim()) return;
    addTheologyLesson(activeModuleForNewLesson, newLessonTitle, newLessonDuration);
    setNewLessonTitle('');
    setActiveModuleForNewLesson(null);
  };

  return (
    <div className="space-y-8">
      {/* Header & Overview Card */}
      <div className="bg-[#4A4A35] text-[#F5F5F0] rounded-2xl p-6 sm:p-7 shadow-md border border-[#3A3A28]">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#8E8E68]/30 text-[#F5F5F0] border border-[#8E8E68]/50 rounded-full text-xs font-semibold">
              <GraduationCap className="w-3.5 h-3.5 text-[#E6D488]" />
              <span>Formação & Estudos Teológicos</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif italic font-bold text-[#FDFCF8]">
              Curso de Teologia & Doutrina
            </h2>
            <p className="text-xs sm:text-sm text-[#D8D8C8] max-w-xl">
              Acompanhe suas matérias, aulas assistidas, sintetize resumos e registre suas anotações exegéticas e teológicas.
            </p>
          </div>

          {/* Stats Box */}
          <div className="flex items-center gap-6 bg-[#3A3A28]/90 p-4 rounded-xl border border-[#5A5A40]/70 w-full lg:w-auto justify-around">
            <div className="text-center">
              <span className="text-3xl sm:text-4xl font-extrabold text-[#E6D488] font-serif">
                {stats.percentTheologyCompleted}%
              </span>
              <span className="block text-[11px] uppercase tracking-wider text-[#C8C8B8] font-semibold mt-0.5">
                Conclusão Geral
              </span>
            </div>
            <div className="h-10 w-px bg-[#5A5A40]" />
            <div className="text-center">
              <span className="text-2xl sm:text-3xl font-bold text-white">
                {stats.theologyLessonsCompleted} / {stats.totalTheologyLessons}
              </span>
              <span className="block text-[11px] uppercase tracking-wider text-[#C8C8B8] font-semibold mt-0.5">
                Aulas Assistidas
              </span>
            </div>
          </div>
        </div>

        {/* Global Progress Bar */}
        <div className="mt-6 pt-5 border-t border-[#5A5A40]/50">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-[#E6E6DA] font-semibold">Progresso dos Módulos do Curso</span>
            <span className="text-[#E6D488] font-bold">{stats.percentTheologyCompleted}% completo</span>
          </div>
          <div className="w-full bg-[#2C2C24] h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-[#8E8E68] h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.max(stats.percentTheologyCompleted, 2)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Top Action Bar */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-serif font-bold text-[#2C2C24] flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#5A5A40]" />
            Módulos e Grade Curricular
          </h3>
          <p className="text-xs text-[#707050]">
            {theologyModules.length} módulos estruturados com material de estudo.
          </p>
        </div>

        <button
          onClick={() => setIsAddModuleModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#5A5A40] hover:bg-[#4A4A35] text-white text-xs font-semibold rounded-full shadow-xs transition-colors"
        >
          <PlusCircle className="w-4 h-4 text-[#E6D488]" />
          <span>Novo Módulo</span>
        </button>
      </div>

      {/* Modules List */}
      <div className="space-y-4">
        {theologyModules.map((module) => {
          const isExpanded = expandedModuleId === module.id;
          const completedCount = module.lessons.filter((l) => l.completed).length;
          const totalCount = module.lessons.length;
          const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
          const isAllCompleted = totalCount > 0 && completedCount === totalCount;

          return (
            <motion.div
              key={module.id}
              layout
              className={`bg-white rounded-2xl border transition-all ${
                isAllCompleted
                  ? 'border-[#8E8E68]/70 shadow-xs bg-[#F9F9F4] border-l-4 border-l-[#8E8E68]'
                  : 'border-[#E6E6DA] shadow-xs'
              }`}
            >
              {/* Module Header */}
              <div className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#F2F2EB] text-[#5A5A40] border border-[#8E8E68]/30">
                        {module.title.split(':')[0] || 'Módulo'}
                      </span>
                      {isAllCompleted && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 bg-[#F0F5EE] text-[#3D6638] rounded-full border border-[#A8CFA3]">
                          <CheckCircle2 className="w-3 h-3" />
                          Módulo Concluído
                        </span>
                      )}
                    </div>
                    <h4 className="text-lg font-serif font-bold text-[#2C2C24]">
                      {module.title}
                    </h4>
                    {module.description && (
                      <p className="text-xs text-[#707050] leading-relaxed max-w-2xl">
                        {module.description}
                      </p>
                    )}
                    {module.instructor && (
                      <p className="text-[11px] text-[#8C8C70]">
                        Instrutor: <span className="text-[#3A3A30] font-medium">{module.instructor}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-start">
                    <button
                      onClick={() => setActiveModuleForNewLesson(module.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#5A5A40] bg-[#F2F2EB] hover:bg-[#E6E6DA] border border-[#E6E6DA] px-2.5 py-1.5 rounded-lg transition-colors"
                      title="Adicionar nova aula neste módulo"
                    >
                      <PlusCircle className="w-3.5 h-3.5" />
                      <span>Aula</span>
                    </button>
                    <button
                      onClick={() => setExpandedModuleId(isExpanded ? null : module.id)}
                      className="p-1.5 text-[#707050] hover:text-[#2C2C24] hover:bg-[#F2F2EB] rounded-lg transition-colors"
                    >
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Progress Bar for Module */}
                <div className="mt-4 pt-3 border-t border-[#F2F2EB]">
                  <div className="flex items-center justify-between text-xs mb-1.5 text-[#707050]">
                    <span>
                      {completedCount} de {totalCount} aulas assistidas
                    </span>
                    <span className="font-semibold text-[#2C2C24]">{percent}%</span>
                  </div>
                  <div className="w-full bg-[#F2F2EB] h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isAllCompleted ? 'bg-[#5A5A40]' : 'bg-[#8E8E68]'
                      }`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Lessons List Accordion */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="border-t border-[#F2F2EB] bg-[#FDFCF8] p-4 sm:p-5 rounded-b-2xl space-y-3"
                  >
                    {module.lessons.length === 0 ? (
                      <div className="text-center py-6 text-xs text-[#8C8C70]">
                        Nenhuma aula cadastrada ainda neste módulo.
                      </div>
                    ) : (
                      module.lessons.map((lesson) => (
                        <div
                          key={lesson.id}
                          className={`bg-white rounded-xl p-4 border transition-all ${
                            lesson.completed
                              ? 'border-[#8E8E68]/60 shadow-2xs bg-[#F9F9F4]'
                              : 'border-[#E6E6DA] shadow-2xs'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-3 flex-1">
                              {/* Checkbox button */}
                              <button
                                onClick={() => toggleLessonCompleted(lesson.id)}
                                className="mt-0.5 text-[#8C8C70] hover:text-[#5A5A40] transition-colors"
                                title={lesson.completed ? 'Marcar como não assistida' : 'Marcar como assistida'}
                              >
                                {lesson.completed ? (
                                  <CheckCircle2 className="w-5 h-5 text-[#5A5A40] fill-[#F0F5EE]" />
                                ) : (
                                  <Circle className="w-5 h-5 text-[#8C8C70]/50 hover:text-[#5A5A40]" />
                                )}
                              </button>

                              <div className="space-y-1 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <h5
                                    className={`text-sm font-bold ${
                                      lesson.completed
                                        ? 'text-[#707050] line-through decoration-[#8C8C70]'
                                        : 'text-[#2C2C24]'
                                    }`}
                                  >
                                    {lesson.title}
                                  </h5>
                                  {lesson.duration && (
                                    <span className="inline-flex items-center gap-1 text-[11px] text-[#707050] bg-[#F2F2EB] px-2 py-0.5 rounded-md">
                                      <Clock className="w-3 h-3 text-[#8C8C70]" />
                                      {lesson.duration}
                                    </span>
                                  )}
                                  {lesson.completed && lesson.completedDate && (
                                    <span className="text-[11px] text-[#3D6638] bg-[#F0F5EE] px-2 py-0.5 rounded-md border border-[#A8CFA3]">
                                      Concluída em {new Date(lesson.completedDate + 'T00:00:00').toLocaleDateString('pt-BR')}
                                    </span>
                                  )}
                                </div>

                                {lesson.summary && (
                                  <p className="text-xs text-[#707050] leading-relaxed">
                                    {lesson.summary}
                                  </p>
                                )}

                                {lesson.keyThemes && lesson.keyThemes.length > 0 && (
                                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                                    {lesson.keyThemes.map((theme, i) => (
                                      <span
                                        key={i}
                                        className="text-[10px] bg-[#F2F2EB] text-[#5A5A40] px-2 py-0.5 rounded-md border border-[#8E8E68]/30 font-medium"
                                      >
                                        #{theme}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Open Notes Button */}
                            <button
                              onClick={() => handleOpenNotesEditor(lesson)}
                              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors shrink-0 ${
                                lesson.notes
                                  ? 'bg-[#F2F2EB] text-[#5A5A40] border border-[#8E8E68]/40 hover:bg-[#E6E6DA]'
                                  : 'bg-[#FDFCF8] text-[#707050] hover:bg-[#F2F2EB] border border-[#E6E6DA]'
                              }`}
                            >
                              <FileText className="w-3.5 h-3.5 text-[#5A5A40]" />
                              <span>{lesson.notes ? 'Ver Anotações' : 'Anotar'}</span>
                            </button>
                          </div>

                          {/* Render Notes Snippet if present */}
                          {lesson.notes && (
                            <div className="mt-3 text-xs text-[#3A3A30] bg-[#F9F9F4] p-3 rounded-xl border border-[#E6E6DA]">
                              <span className="font-semibold text-[#5A5A40] block mb-1">
                                Suas Anotações da Aula:
                              </span>
                              <p className="whitespace-pre-line leading-relaxed">{lesson.notes}</p>
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Lesson Notes & Summary Editor Modal */}
      <AnimatePresence>
        {selectedLessonForNotes && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C2C24]/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-xl border border-[#E6E6DA] w-full max-w-2xl max-h-[90vh] overflow-y-auto p-5"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#F2F2EB]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-[#F2F2EB] text-[#5A5A40] flex items-center justify-center">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-serif italic font-bold text-[#2C2C24] text-lg">
                      Anotações da Aula
                    </h3>
                    <p className="text-xs text-[#707050]">
                      {selectedLessonForNotes.title}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedLessonForNotes(null)}
                  className="text-[#8C8C70] hover:text-[#2C2C24] font-semibold p-1"
                >
                  ✕
                </button>
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                    Resumo Geral do Conteúdo
                  </label>
                  <textarea
                    rows={3}
                    value={lessonSummaryDraft}
                    onChange={(e) => setLessonSummaryDraft(e.target.value)}
                    placeholder="Síntese dos tópicos principais abordados pelo professor..."
                    className="w-full text-xs sm:text-sm p-3 rounded-xl border border-[#E6E6DA] focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] bg-[#FDFCF8]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                    Suas Anotações Detalhadas, Referências Exegéticas e Citações
                  </label>
                  <textarea
                    rows={8}
                    value={lessonNotesDraft}
                    onChange={(e) => setLessonNotesDraft(e.target.value)}
                    placeholder="Escreva livremente suas anotações, versículos correlatos, questionamentos e aplicações práticas..."
                    className="w-full text-xs sm:text-sm p-3 rounded-xl border border-[#E6E6DA] focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] leading-relaxed font-sans bg-[#FDFCF8]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 mt-5 pt-3 border-t border-[#F2F2EB]">
                <button
                  onClick={() => setSelectedLessonForNotes(null)}
                  className="px-4 py-2 text-xs font-semibold text-[#707050] bg-[#F2F2EB] hover:bg-[#E6E6DA] rounded-full transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSaveLessonNotes}
                  className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold text-white bg-[#5A5A40] hover:bg-[#4A4A35] rounded-full shadow-xs transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>Salvar Anotações da Aula</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Module Modal */}
      <AnimatePresence>
        {isAddModuleModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C2C24]/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-xl border border-[#E6E6DA] w-full max-w-lg p-5"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#F2F2EB]">
                <h3 className="font-serif italic font-bold text-[#2C2C24] text-lg">
                  Cadastrar Novo Módulo de Teologia
                </h3>
                <button onClick={() => setIsAddModuleModalOpen(false)} className="text-[#8C8C70] hover:text-[#2C2C24] p-1">
                  ✕
                </button>
              </div>

              <form onSubmit={handleCreateModule} className="mt-4 space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                    Título do Módulo <span className="text-[#A34343]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Módulo 4: Escatologia Bíblica"
                    value={newModuleTitle}
                    onChange={(e) => setNewModuleTitle(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] bg-[#FDFCF8]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                    Descrição da Ementa
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Ex: Estudo das profecias das Escrituras, o retorno de Cristo e a Nova Jerusalém."
                    value={newModuleDesc}
                    onChange={(e) => setNewModuleDesc(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] bg-[#FDFCF8]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                    Professor / Instrutor
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Prof. Samuel Martins"
                    value={newModuleInstructor}
                    onChange={(e) => setNewModuleInstructor(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] bg-[#FDFCF8]"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#F2F2EB]">
                  <button
                    type="button"
                    onClick={() => setIsAddModuleModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-[#707050] bg-[#F2F2EB] hover:bg-[#E6E6DA] rounded-full"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-semibold text-white bg-[#5A5A40] hover:bg-[#4A4A35] rounded-full shadow-xs"
                  >
                    Criar Módulo
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Lesson Modal */}
      <AnimatePresence>
        {activeModuleForNewLesson && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C2C24]/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-xl border border-[#E6E6DA] w-full max-w-md p-5"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#F2F2EB]">
                <h3 className="font-serif italic font-bold text-[#2C2C24] text-lg">
                  Adicionar Nova Aula
                </h3>
                <button onClick={() => setActiveModuleForNewLesson(null)} className="text-[#8C8C70] hover:text-[#2C2C24] p-1">
                  ✕
                </button>
              </div>

              <form onSubmit={handleCreateLesson} className="mt-4 space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                    Título da Aula <span className="text-[#A34343]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: 5. O Arrebatamento e a Grande Tribulação"
                    value={newLessonTitle}
                    onChange={(e) => setNewLessonTitle(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] bg-[#FDFCF8]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                    Duração Estimada
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: 50 min"
                    value={newLessonDuration}
                    onChange={(e) => setNewLessonDuration(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] bg-[#FDFCF8]"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#F2F2EB]">
                  <button
                    type="button"
                    onClick={() => setActiveModuleForNewLesson(null)}
                    className="px-4 py-2 text-xs font-semibold text-[#707050] bg-[#F2F2EB] hover:bg-[#E6E6DA] rounded-full"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-semibold text-white bg-[#5A5A40] hover:bg-[#4A4A35] rounded-full shadow-xs"
                  >
                    Adicionar Aula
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
