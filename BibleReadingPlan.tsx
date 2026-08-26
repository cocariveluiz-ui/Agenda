import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Search,
  Filter,
  CheckCheck,
  RotateCcw,
  FileText,
  Calendar,
  Sparkles,
  Award,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BibleBook, BibleBookCategory, Testament } from '../types';
import { TOTAL_BIBLE_CHAPTERS, TOTAL_AT_CHAPTERS, TOTAL_NT_CHAPTERS } from '../data/bibleData';

export const BibleReadingPlan: React.FC = () => {
  const { bibleBooks, toggleBibleChapter, markAllBookChapters, updateBookNotes } = useApp();

  const [testamentFilter, setTestamentFilter] = useState<'ALL' | Testament>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedBookId, setExpandedBookId] = useState<string | null>('gen');
  const [selectedBookForNotes, setSelectedBookForNotes] = useState<BibleBook | null>(null);
  const [bookNotesDraft, setBookNotesDraft] = useState('');

  // Calculate detailed statistics
  let totalRead = 0;
  let atRead = 0;
  let ntRead = 0;
  let booksFinished = 0;

  bibleBooks.forEach((b) => {
    const count = b.completedChapters.length;
    totalRead += count;
    if (b.testament === 'AT') atRead += count;
    else ntRead += count;
    if (count === b.totalChapters && b.totalChapters > 0) booksFinished++;
  });

  const remaining = TOTAL_BIBLE_CHAPTERS - totalRead;
  const percentTotal = Math.round((totalRead / TOTAL_BIBLE_CHAPTERS) * 1000) / 10;
  const percentAT = Math.round((atRead / TOTAL_AT_CHAPTERS) * 1000) / 10;
  const percentNT = Math.round((ntRead / TOTAL_NT_CHAPTERS) * 1000) / 10;

  // Filtered books
  const filteredBooks = bibleBooks.filter((book) => {
    const matchesTestament = testamentFilter === 'ALL' || book.testament === testamentFilter;
    const matchesCategory = categoryFilter === 'ALL' || book.category === categoryFilter;
    const matchesSearch =
      book.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.abbrev.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTestament && matchesCategory && matchesSearch;
  });

  const handleOpenNotes = (book: BibleBook) => {
    setSelectedBookForNotes(book);
    setBookNotesDraft(book.notes || '');
  };

  const handleSaveNotes = () => {
    if (selectedBookForNotes) {
      updateBookNotes(selectedBookForNotes.id, bookNotesDraft);
      setSelectedBookForNotes(null);
    }
  };

  const categoriesAT = [
    'Pentateuco',
    'Históricos',
    'Poéticos',
    'Profetas Maiores',
    'Profetas Menores',
  ];

  const categoriesNT = [
    'Evangelhos',
    'Histórico NT',
    'Epístolas Paulinas',
    'Epístolas Gerais',
    'Profético NT',
  ];

  return (
    <div className="space-y-8">
      {/* Visual Progress Header */}
      <div className="bg-[#4A4A35] text-[#F5F5F0] rounded-2xl p-6 sm:p-7 shadow-md border border-[#3A3A28]">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#8E8E68]/30 text-[#F5F5F0] border border-[#8E8E68]/50 rounded-full text-xs font-semibold">
              <BookOpen className="w-3.5 h-3.5 text-[#E6D488]" />
              <span>Plano Bíblico Completo (66 Livros)</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif italic font-bold text-[#FDFCF8]">
              Progresso da Leitura Bíblica
            </h2>
            <p className="text-xs sm:text-sm text-[#D8D8C8] max-w-xl">
              Acompanhe cada capítulo lido. Conclua os 1.189 capítulos das Sagradas Escrituras em seu próprio ritmo com anotações e reflexões por livro.
            </p>
          </div>

          {/* Donut / Big Percent Block */}
          <div className="flex items-center gap-6 bg-[#3A3A28]/90 p-4 rounded-xl border border-[#5A5A40]/70 w-full lg:w-auto justify-around">
            <div className="text-center">
              <span className="text-3xl sm:text-4xl font-extrabold text-[#E6D488] font-serif">
                {percentTotal}%
              </span>
              <span className="block text-[11px] uppercase tracking-wider text-[#C8C8B8] font-semibold mt-0.5">
                Bíblia Concluída
              </span>
            </div>
            <div className="h-10 w-px bg-[#5A5A40]" />
            <div className="text-center">
              <span className="text-2xl sm:text-3xl font-bold text-white">
                {totalRead}
              </span>
              <span className="block text-[11px] uppercase tracking-wider text-[#C8C8B8] font-semibold mt-0.5">
                Lidos ({remaining} faltam)
              </span>
            </div>
            <div className="h-10 w-px bg-[#5A5A40] hidden sm:block" />
            <div className="text-center hidden sm:block">
              <span className="text-2xl sm:text-3xl font-bold text-[#A8C490]">
                {booksFinished}
              </span>
              <span className="block text-[11px] uppercase tracking-wider text-[#C8C8B8] font-semibold mt-0.5">
                Livros 100%
              </span>
            </div>
          </div>
        </div>

        {/* Breakdown Progress Bars for AT and NT */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 pt-6 border-t border-[#5A5A40]/50">
          {/* Antigo Testamento */}
          <div className="bg-[#3A3A28]/60 p-4 rounded-xl border border-[#5A5A40]/60">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-semibold text-[#E6E6DA] flex items-center gap-1.5">
                📜 Antigo Testamento (39 livros)
              </span>
              <span className="font-bold text-[#E6D488]">
                {atRead} / {TOTAL_AT_CHAPTERS} caps ({percentAT}%)
              </span>
            </div>
            <div className="w-full bg-[#2C2C24] h-2 rounded-full overflow-hidden">
              <div
                className="bg-[#8E8E68] h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.max(percentAT, 1)}%` }}
              />
            </div>
          </div>

          {/* Novo Testamento */}
          <div className="bg-[#3A3A28]/60 p-4 rounded-xl border border-[#5A5A40]/60">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-semibold text-[#E6E6DA] flex items-center gap-1.5">
                ✝️ Novo Testamento (27 livros)
              </span>
              <span className="font-bold text-[#A8C490]">
                {ntRead} / {TOTAL_NT_CHAPTERS} caps ({percentNT}%)
              </span>
            </div>
            <div className="w-full bg-[#2C2C24] h-2 rounded-full overflow-hidden">
              <div
                className="bg-[#6B8065] h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.max(percentNT, 1)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Search Controls */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E6E6DA] shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Testament Tabs */}
          <div className="flex items-center gap-1 bg-[#F2F2EB] p-1 rounded-xl self-start md:self-auto">
            <button
              onClick={() => {
                setTestamentFilter('ALL');
                setCategoryFilter('ALL');
              }}
              className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${
                testamentFilter === 'ALL'
                  ? 'bg-white text-[#2C2C24] shadow-xs font-semibold'
                  : 'text-[#707050] hover:text-[#2C2C24]'
              }`}
            >
              Todos os Livros (66)
            </button>
            <button
              onClick={() => {
                setTestamentFilter('AT');
                setCategoryFilter('ALL');
              }}
              className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${
                testamentFilter === 'AT'
                  ? 'bg-white text-[#2C2C24] shadow-xs font-semibold'
                  : 'text-[#707050] hover:text-[#2C2C24]'
              }`}
            >
              Antigo Testamento (39)
            </button>
            <button
              onClick={() => {
                setTestamentFilter('NT');
                setCategoryFilter('ALL');
              }}
              className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${
                testamentFilter === 'NT'
                  ? 'bg-white text-[#2C2C24] shadow-xs font-semibold'
                  : 'text-[#707050] hover:text-[#2C2C24]'
              }`}
            >
              Novo Testamento (27)
            </button>
          </div>

          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#8C8C70] absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Buscar livro bíblico ou categoria..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="text-xs py-2 pl-9 pr-3 rounded-xl border border-[#E6E6DA] focus:outline-none focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] w-full sm:w-64 bg-[#FDFCF8]"
            />
          </div>
        </div>

        {/* Category Pill Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs pt-1 border-t border-[#F2F2EB]">
          <span className="text-[#707050] font-semibold text-[11px] mr-1 shrink-0">Categorias:</span>
          <button
            onClick={() => setCategoryFilter('ALL')}
            className={`px-3 py-1 rounded-full text-xs font-medium shrink-0 transition-colors ${
              categoryFilter === 'ALL'
                ? 'bg-[#5A5A40] text-white'
                : 'bg-[#F2F2EB] text-[#707050] hover:bg-[#E6E6DA]'
            }`}
          >
            Todas
          </button>
          {(testamentFilter === 'ALL' || testamentFilter === 'AT' ? categoriesAT : []).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1 rounded-full text-xs font-medium shrink-0 transition-colors ${
                categoryFilter === cat
                  ? 'bg-[#5A5A40] text-white'
                  : 'bg-[#F2F2EB] text-[#707050] hover:bg-[#E6E6DA]'
              }`}
            >
              {cat}
            </button>
          ))}
          {(testamentFilter === 'ALL' || testamentFilter === 'NT' ? categoriesNT : []).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1 rounded-full text-xs font-medium shrink-0 transition-colors ${
                categoryFilter === cat
                  ? 'bg-[#5A5A40] text-white'
                  : 'bg-[#F2F2EB] text-[#707050] hover:bg-[#E6E6DA]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Books Interactive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredBooks.map((book) => {
          const isCompleted = book.completedChapters.length === book.totalChapters && book.totalChapters > 0;
          const isExpanded = expandedBookId === book.id;
          const bookPercent = Math.round((book.completedChapters.length / book.totalChapters) * 100);

          return (
            <motion.div
              key={book.id}
              layout
              className={`bg-white rounded-2xl border transition-all ${
                isCompleted
                  ? 'border-[#8E8E68]/70 shadow-xs bg-[#F9F9F4] border-l-4 border-l-[#8E8E68]'
                  : 'border-[#E6E6DA] hover:border-[#8E8E68] shadow-xs'
              }`}
            >
              {/* Book Header Card */}
              <div className="p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                        book.testament === 'AT'
                          ? 'bg-[#F2F2EB] text-[#5A5A40] border border-[#8E8E68]/30'
                          : 'bg-[#F0F4F2] text-[#425E50] border border-[#95B5A5]/30'
                      }`}>
                        {book.abbrev}
                      </span>
                      <h3 className="font-serif font-bold text-base text-[#2C2C24]">
                        {book.name}
                      </h3>
                      {isCompleted && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 bg-[#F0F5EE] text-[#3D6638] rounded-full border border-[#A8CFA3]">
                          <CheckCircle2 className="w-3 h-3" />
                          Concluído
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#707050] mt-1">
                      {book.category} • {book.completedChapters.length} de {book.totalChapters} capítulos lidos ({bookPercent}%)
                    </p>
                  </div>

                  {/* Quick Book Actions */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleOpenNotes(book)}
                      className={`p-1.5 rounded-lg text-xs transition-colors ${
                        book.notes
                          ? 'text-[#5A5A40] bg-[#F2F2EB] hover:bg-[#E6E6DA]'
                          : 'text-[#8C8C70] hover:text-[#2C2C24] hover:bg-[#F2F2EB]'
                      }`}
                      title={book.notes ? 'Ver/Editar Anotações do Livro' : 'Adicionar Anotações'}
                    >
                      <FileText className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setExpandedBookId(isExpanded ? null : book.id)}
                      className="p-1.5 text-[#707050] hover:text-[#2C2C24] hover:bg-[#F2F2EB] rounded-lg transition-colors"
                      title={isExpanded ? 'Recolher capítulos' : 'Expandir capítulos'}
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-[#F2F2EB] h-2 rounded-full mt-3 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isCompleted
                        ? 'bg-[#5A5A40]'
                        : book.testament === 'AT'
                        ? 'bg-[#8E8E68]'
                        : 'bg-[#6B8065]'
                    }`}
                    style={{ width: `${bookPercent}%` }}
                  />
                </div>

                {/* Book Notes snippet if present */}
                {book.notes && (
                  <div className="mt-3 text-xs text-[#3A3A30] bg-[#F9F9F4] p-2.5 rounded-xl border border-[#E6E6DA] flex items-start gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[#5A5A40] shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{book.notes}</span>
                  </div>
                )}
              </div>

              {/* Expandable Chapter Selection Grid */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="border-t border-[#F2F2EB] p-4 bg-[#FDFCF8] rounded-b-2xl space-y-3"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#707050]">
                        Clique no número do capítulo para marcar:
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => markAllBookChapters(book.id, true)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3D6638] hover:text-[#2E4F2A] bg-[#F0F5EE] hover:bg-[#E3EFE0] px-2.5 py-1 rounded-md transition-colors border border-[#A8CFA3]"
                        >
                          <CheckCheck className="w-3 h-3" />
                          Marcar Todos
                        </button>
                        <button
                          onClick={() => markAllBookChapters(book.id, false)}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#707050] hover:text-[#2C2C24] bg-[#F2F2EB] hover:bg-[#E6E6DA] px-2.5 py-1 rounded-md transition-colors"
                        >
                          <RotateCcw className="w-3 h-3" />
                          Limpar
                        </button>
                      </div>
                    </div>

                    {/* Chapter Buttons Grid */}
                    <div className="grid grid-cols-8 sm:grid-cols-10 gap-1.5 max-h-60 overflow-y-auto p-1 scrollbar-thin">
                      {Array.from({ length: book.totalChapters }, (_, i) => i + 1).map((chNum) => {
                        const isRead = book.completedChapters.includes(chNum);
                        return (
                          <button
                            key={chNum}
                            onClick={() => toggleBibleChapter(book.id, chNum)}
                            className={`h-8 rounded-lg text-xs font-semibold transition-all flex items-center justify-center ${
                              isRead
                                ? 'bg-[#5A5A40] text-white shadow-xs scale-100'
                                : 'bg-white hover:bg-[#F2F2EB] text-[#3A3A30] border border-[#E6E6DA]'
                            }`}
                            title={`Capítulo ${chNum} - ${isRead ? 'Lido (clique para desmarcar)' : 'Pendente (clique para marcar)'}`}
                          >
                            {chNum}
                          </button>
                        );
                      })}
                    </div>

                    {book.lastReadDate && (
                      <p className="text-[11px] text-[#8C8C70] text-right flex items-center justify-end gap-1">
                        <Calendar className="w-3 h-3" />
                        Última leitura: {new Date(book.lastReadDate + 'T00:00:00').toLocaleDateString('pt-BR')}
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Book Notes & Insights Modal */}
      <AnimatePresence>
        {selectedBookForNotes && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C2C24]/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-xl border border-[#E6E6DA] w-full max-w-lg p-5"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#F2F2EB]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-[#F2F2EB] text-[#5A5A40] flex items-center justify-center">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-serif italic font-bold text-[#2C2C24] text-lg">
                      Anotações em {selectedBookForNotes.name}
                    </h3>
                    <p className="text-xs text-[#707050]">
                      {selectedBookForNotes.category} • {selectedBookForNotes.totalChapters} capítulos
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedBookForNotes(null)}
                  className="text-[#8C8C70] hover:text-[#2C2C24] font-semibold p-1"
                >
                  ✕
                </button>
              </div>

              <div className="mt-4 space-y-3">
                <label className="block text-xs font-semibold text-[#2C2C24]">
                  Insights, Mensagem Central e Versículos Marcantes do Livro:
                </label>
                <textarea
                  rows={6}
                  value={bookNotesDraft}
                  onChange={(e) => setBookNotesDraft(e.target.value)}
                  placeholder="Ex: Tema principal da carta aos Romanos é a justificação pela fé e a graça soberana de Deus..."
                  className="w-full text-xs sm:text-sm p-3 rounded-xl border border-[#E6E6DA] focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] leading-relaxed bg-[#FDFCF8]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 mt-5 pt-3 border-t border-[#F2F2EB]">
                <button
                  onClick={() => setSelectedBookForNotes(null)}
                  className="px-4 py-2 text-xs font-semibold text-[#707050] bg-[#F2F2EB] hover:bg-[#E6E6DA] rounded-full transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSaveNotes}
                  className="px-5 py-2 text-xs font-semibold text-white bg-[#5A5A40] hover:bg-[#4A4A35] rounded-full shadow-xs transition-colors"
                >
                  Salvar Anotações
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
