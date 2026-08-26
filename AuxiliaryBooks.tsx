import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Library,
  BookOpen,
  CheckCircle2,
  Star,
  PlusCircle,
  Clock,
  Calendar,
  Quote,
  Trash2,
  Edit3,
  Search,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AuxiliaryBook, BookStatus } from '../types';

export const AuxiliaryBooks: React.FC = () => {
  const { auxiliaryBooks, addAuxiliaryBook, updateAuxiliaryBook, deleteAuxiliaryBook, stats } = useApp();

  const [activeTab, setActiveTab] = useState<BookStatus>('lendo');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddBookModalOpen, setIsAddBookModalOpen] = useState(false);
  const [selectedBookForEdit, setSelectedBookForEdit] = useState<AuxiliaryBook | null>(null);

  // Form State
  const [formData, setFormData] = useState<{
    title: string;
    author: string;
    status: BookStatus;
    totalPages: number;
    currentPage: number;
    category: string;
    rating: number;
    startDate: string;
    finishDate: string;
    summary: string;
    quoteInput: string;
    quotes: string[];
    coverColor: string;
  }>({
    title: '',
    author: '',
    status: 'lendo',
    totalPages: 200,
    currentPage: 0,
    category: 'Vida Cristã & Teologia',
    rating: 5,
    startDate: new Date().toISOString().split('T')[0],
    finishDate: '',
    summary: '',
    quoteInput: '',
    quotes: [],
    coverColor: 'amber',
  });

  const handleOpenAddModal = () => {
    setSelectedBookForEdit(null);
    setFormData({
      title: '',
      author: '',
      status: activeTab,
      totalPages: 250,
      currentPage: activeTab === 'concluido' ? 250 : 0,
      category: 'Teologia & Doutrina',
      rating: 5,
      startDate: new Date().toISOString().split('T')[0],
      finishDate: activeTab === 'concluido' ? new Date().toISOString().split('T')[0] : '',
      summary: '',
      quoteInput: '',
      quotes: [],
      coverColor: 'amber',
    });
    setIsAddBookModalOpen(true);
  };

  const handleOpenEditModal = (book: AuxiliaryBook) => {
    setSelectedBookForEdit(book);
    setFormData({
      title: book.title,
      author: book.author,
      status: book.status,
      totalPages: book.totalPages,
      currentPage: book.currentPage,
      category: book.category || 'Teologia & Doutrina',
      rating: book.rating || 5,
      startDate: book.startDate || '',
      finishDate: book.finishDate || '',
      summary: book.summary || '',
      quoteInput: '',
      quotes: book.quotes || [],
      coverColor: book.coverColor || 'amber',
    });
    setIsAddBookModalOpen(true);
  };

  const handleSaveBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.author.trim()) return;

    if (selectedBookForEdit) {
      updateAuxiliaryBook(selectedBookForEdit.id, {
        title: formData.title,
        author: formData.author,
        status: formData.status,
        totalPages: Number(formData.totalPages),
        currentPage: Number(formData.currentPage),
        category: formData.category,
        rating: formData.rating,
        startDate: formData.startDate,
        finishDate: formData.finishDate,
        summary: formData.summary,
        quotes: formData.quotes,
        coverColor: formData.coverColor,
      });
    } else {
      addAuxiliaryBook({
        title: formData.title,
        author: formData.author,
        status: formData.status,
        totalPages: Number(formData.totalPages),
        currentPage: Number(formData.currentPage),
        category: formData.category,
        rating: formData.rating,
        startDate: formData.startDate,
        finishDate: formData.finishDate,
        summary: formData.summary,
        quotes: formData.quotes,
        coverColor: formData.coverColor,
      });
    }

    setIsAddBookModalOpen(false);
  };

  const handleAddQuoteToForm = () => {
    if (!formData.quoteInput.trim()) return;
    setFormData((prev) => ({
      ...prev,
      quotes: [...prev.quotes, prev.quoteInput.trim()],
      quoteInput: '',
    }));
  };

  const handleRemoveQuote = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      quotes: prev.quotes.filter((_, i) => i !== index),
    }));
  };

  const handleQuickPageIncrement = (book: AuxiliaryBook, increment: number) => {
    const newPage = Math.min(Math.max(book.currentPage + increment, 0), book.totalPages);
    const isNowFinished = newPage === book.totalPages;
    updateAuxiliaryBook(book.id, {
      currentPage: newPage,
      status: isNowFinished ? 'concluido' : book.status,
      finishDate: isNowFinished ? new Date().toISOString().split('T')[0] : book.finishDate,
    });
  };

  const filteredBooks = auxiliaryBooks.filter((book) => {
    const matchesTab = book.status === activeTab;
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (book.category && book.category.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTab && matchesSearch;
  });

  const getCoverGradient = (color?: string) => {
    switch (color) {
      case 'amber':
        return 'from-[#8E8E68] to-[#5A5A40] text-[#FDFCF8]';
      case 'blue':
        return 'from-[#4A6B82] to-[#2E4553] text-[#FDFCF8]';
      case 'emerald':
        return 'from-[#557A50] to-[#3B5437] text-[#FDFCF8]';
      case 'purple':
        return 'from-[#6E5478] to-[#483450] text-[#FDFCF8]';
      case 'rose':
        return 'from-[#8B5656] to-[#593333] text-[#FDFCF8]';
      default:
        return 'from-[#5A5A40] to-[#3A3A28] text-[#FDFCF8]';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header & Overview Card */}
      <div className="bg-[#4A4A35] text-[#F5F5F0] rounded-2xl p-6 sm:p-7 shadow-md border border-[#3A3A28]">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#8E8E68]/30 text-[#F5F5F0] border border-[#8E8E68]/50 rounded-full text-xs font-semibold">
              <Library className="w-3.5 h-3.5 text-[#E6D488]" />
              <span>Biblioteca & Leituras de Apoio</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif italic font-bold text-[#FDFCF8]">
              Livros Auxiliares e Teológicos
            </h2>
            <p className="text-xs sm:text-sm text-[#D8D8C8] max-w-xl">
              Organize seus comentários bíblicos, biografias, manuais doutrinários e clássicos da fé cristã.
            </p>
          </div>

          {/* Stats Bar */}
          <div className="flex items-center gap-6 bg-[#3A3A28]/90 p-4 rounded-xl border border-[#5A5A40]/70 w-full lg:w-auto justify-around">
            <div className="text-center">
              <span className="text-3xl sm:text-4xl font-extrabold text-[#E6D488] font-serif">
                {stats.booksReadingCount}
              </span>
              <span className="block text-[11px] uppercase tracking-wider text-[#C8C8B8] font-semibold mt-0.5">
                Em Leitura
              </span>
            </div>
            <div className="h-10 w-px bg-[#5A5A40]" />
            <div className="text-center">
              <span className="text-2xl sm:text-3xl font-bold text-white">
                {stats.booksFinishedCount}
              </span>
              <span className="block text-[11px] uppercase tracking-wider text-[#C8C8B8] font-semibold mt-0.5">
                Concluídos
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs & Search Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-[#E6E6DA] shadow-xs">
        {/* Status Tabs */}
        <div className="flex items-center gap-1 bg-[#F2F2EB] p-1 rounded-xl self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('lendo')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'lendo'
                ? 'bg-white text-[#2C2C24] shadow-xs'
                : 'text-[#707050] hover:text-[#2C2C24]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-[#5A5A40]" />
            <span>Lendo Atualmente ({stats.booksReadingCount})</span>
          </button>
          <button
            onClick={() => setActiveTab('concluido')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'concluido'
                ? 'bg-white text-[#2C2C24] shadow-xs'
                : 'text-[#707050] hover:text-[#2C2C24]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[#5A5A40]" />
            <span>Lidos / Concluídos ({stats.booksFinishedCount})</span>
          </button>
        </div>

        {/* Search & Add Book Button */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 text-[#8C8C70] absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Buscar título ou autor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="text-xs py-2 pl-9 pr-3 rounded-xl border border-[#E6E6DA] focus:outline-none focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] w-48 sm:w-60 bg-[#FDFCF8]"
            />
          </div>

          <button
            onClick={handleOpenAddModal}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#5A5A40] hover:bg-[#4A4A35] text-white text-xs font-semibold rounded-full shadow-xs transition-colors"
          >
            <PlusCircle className="w-4 h-4 text-[#E6D488]" />
            <span>Adicionar Livro</span>
          </button>
        </div>
      </div>

      {/* Books List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredBooks.length === 0 ? (
          <div className="col-span-full text-center py-12 px-4 border border-dashed border-[#E6E6DA] rounded-2xl bg-white">
            <Library className="w-12 h-12 text-[#8C8C70]/40 mx-auto mb-3" />
            <h4 className="text-sm font-semibold text-[#2C2C24]">Nenhum livro nesta categoria</h4>
            <p className="text-xs text-[#707050] mt-1">
              Adicione os livros que você está lendo ou planeja ler para acompanhar seu desenvolvimento.
            </p>
            <button
              onClick={handleOpenAddModal}
              className="mt-4 px-4 py-2 bg-[#5A5A40] text-white text-xs font-medium rounded-full hover:bg-[#4A4A35] transition-colors"
            >
              Cadastrar Novo Livro
            </button>
          </div>
        ) : (
          filteredBooks.map((book) => {
            const percent =
              book.totalPages > 0
                ? Math.round((book.currentPage / book.totalPages) * 100)
                : 0;

            return (
              <motion.div
                key={book.id}
                layout
                className="bg-white rounded-2xl border border-[#E6E6DA] p-5 shadow-xs hover:border-[#8E8E68] transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Top Book Header */}
                  <div className="flex items-start gap-4">
                    {/* Simulated Book Spine Cover */}
                    <div
                      className={`w-14 h-20 rounded-lg shadow-xs bg-gradient-to-br ${getCoverGradient(
                        book.coverColor
                      )} flex flex-col justify-between p-2 shrink-0 border border-black/10`}
                    >
                      <BookOpen className="w-4 h-4 opacity-80" />
                      <span className="text-[9px] font-bold uppercase tracking-wider line-clamp-2 leading-tight">
                        {book.abbrev || book.title.slice(0, 10)}
                      </span>
                    </div>

                    <div className="flex-1 space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          {book.category && (
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#5A5A40] bg-[#F2F2EB] px-2 py-0.5 rounded-md border border-[#8E8E68]/30">
                              {book.category}
                            </span>
                          )}
                          <h4 className="text-base font-serif font-bold text-[#2C2C24] mt-1">
                            {book.title}
                          </h4>
                          <p className="text-xs text-[#707050] font-medium">
                            por {book.author}
                          </p>
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleOpenEditModal(book)}
                            className="p-1.5 text-[#8C8C70] hover:text-[#2C2C24] hover:bg-[#F2F2EB] rounded-lg transition-colors"
                            title="Editar livro"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => deleteAuxiliaryBook(book.id)}
                            className="p-1.5 text-[#8C8C70] hover:text-[#A34343] hover:bg-[#FAF0F0] rounded-lg transition-colors"
                            title="Excluir livro"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Star Rating if available */}
                      {book.rating && book.rating > 0 && (
                        <div className="flex items-center gap-0.5 pt-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${
                                i < (book.rating || 0)
                                  ? 'text-[#C9A227] fill-[#C9A227]'
                                  : 'text-[#E6E6DA]'
                              }`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Reading Progress Controls (for 'lendo' & 'concluido') */}
                  {book.status !== 'desejado' && (
                    <div className="mt-4 pt-3 border-t border-[#F2F2EB] space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#707050]">
                          Página <strong className="text-[#2C2C24]">{book.currentPage}</strong> de{' '}
                          {book.totalPages}
                        </span>
                        <span className="font-bold text-[#5A5A40]">{percent}% lido</span>
                      </div>

                      <div className="w-full bg-[#F2F2EB] h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-[#5A5A40] h-full rounded-full transition-all duration-300"
                          style={{ width: `${percent}%` }}
                        />
                      </div>

                      {/* Fast page increment buttons for books in progress */}
                      {book.status === 'lendo' && (
                        <div className="flex items-center justify-between pt-1 text-xs">
                          <span className="text-[11px] text-[#8C8C70]">Avançar leitura:</span>
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => handleQuickPageIncrement(book, 5)}
                              className="px-2 py-0.5 bg-[#F2F2EB] hover:bg-[#E6E6DA] rounded-md text-[#2C2C24] font-semibold text-[11px]"
                            >
                              +5 pág
                            </button>
                            <button
                              onClick={() => handleQuickPageIncrement(book, 15)}
                              className="px-2 py-0.5 bg-[#F2F2EB] hover:bg-[#E6E6DA] rounded-md text-[#2C2C24] font-semibold text-[11px]"
                            >
                              +15 pág
                            </button>
                            <button
                              onClick={() => handleQuickPageIncrement(book, 30)}
                              className="px-2 py-0.5 bg-[#F0F5EE] hover:bg-[#E3EFE0] text-[#3D6638] rounded-md font-semibold text-[11px] border border-[#A8CFA3]"
                            >
                              +30 pág
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Summary / Notes */}
                  {book.summary && (
                    <div className="mt-3 text-xs text-[#3A3A30] bg-[#F9F9F4] p-3 rounded-xl border border-[#E6E6DA] leading-relaxed">
                      <span className="font-semibold text-[#2C2C24] block text-[11px] mb-1">
                        Resumo / Temas Centrais:
                      </span>
                      {book.summary}
                    </div>
                  )}

                  {/* Quotes */}
                  {book.quotes && book.quotes.length > 0 && (
                    <div className="mt-2.5 space-y-1.5">
                      {book.quotes.map((q, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-1.5 text-xs italic text-[#3A3A30] bg-[#F9F9F4] p-2 rounded-lg border-l-2 border-[#8E8E68]"
                        >
                          <Quote className="w-3 h-3 text-[#8E8E68] shrink-0 mt-0.5" />
                          <span>&ldquo;{q}&rdquo;</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer status / Date details */}
                <div className="mt-4 pt-3 border-t border-[#F2F2EB] flex items-center justify-between text-[11px] text-[#8C8C70]">
                  {book.startDate && (
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Início: {new Date(book.startDate + 'T00:00:00').toLocaleDateString('pt-BR')}
                    </span>
                  )}
                  {book.finishDate && (
                    <span className="text-[#3D6638] font-medium">
                      Concluído em: {new Date(book.finishDate + 'T00:00:00').toLocaleDateString('pt-BR')}
                    </span>
                  )}
                  {book.status === 'desejado' && (
                    <button
                      onClick={() => updateAuxiliaryBook(book.id, { status: 'lendo', startDate: new Date().toISOString().split('T')[0] })}
                      className="inline-flex items-center gap-1 text-[#5A5A40] font-semibold hover:text-[#4A4A35]"
                    >
                      <span>Iniciar Leitura</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Add / Edit Book Modal */}
      <AnimatePresence>
        {isAddBookModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C2C24]/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-xl border border-[#E6E6DA] w-full max-w-xl max-h-[90vh] overflow-y-auto p-5"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#F2F2EB]">
                <h3 className="font-serif italic font-bold text-[#2C2C24] text-lg">
                  {selectedBookForEdit ? 'Editar Livro' : 'Cadastrar Novo Livro Auxiliar'}
                </h3>
                <button onClick={() => setIsAddBookModalOpen(false)} className="text-[#8C8C70] hover:text-[#2C2C24] p-1">
                  ✕
                </button>
              </div>

              <form onSubmit={handleSaveBook} className="mt-4 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                      Título da Obra <span className="text-[#A34343]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: O Peregrino"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] bg-[#FDFCF8]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                      Autor <span className="text-[#A34343]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: John Bunyan"
                      value={formData.author}
                      onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                      className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] bg-[#FDFCF8]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                      Status de Leitura
                    </label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as BookStatus })}
                      className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] bg-[#FDFCF8]"
                    >
                      <option value="lendo">📖 Lendo Atualmente</option>
                      <option value="concluido">✅ Concluído / Lido</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                      Total de Páginas
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={formData.totalPages}
                      onChange={(e) => setFormData({ ...formData, totalPages: Number(e.target.value) })}
                      className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] bg-[#FDFCF8]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                      Página Atual
                    </label>
                    <input
                      type="number"
                      min="0"
                      max={formData.totalPages}
                      value={formData.currentPage}
                      onChange={(e) => setFormData({ ...formData, currentPage: Number(e.target.value) })}
                      className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] bg-[#FDFCF8]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                      Gênero / Categoria
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Teologia Sistemática, Vida Cristã"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] bg-[#FDFCF8]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                      Avaliação (1 a 5 Estrelas)
                    </label>
                    <div className="flex items-center gap-1 pt-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setFormData({ ...formData, rating: star })}
                          className="p-1 text-[#E6E6DA] hover:text-[#C9A227] focus:outline-none"
                        >
                          <Star
                            className={`w-5 h-5 ${
                              star <= formData.rating
                                ? 'text-[#C9A227] fill-[#C9A227]'
                                : 'text-[#E6E6DA]'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                    Resumo / Anotações da Leitura
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Principais lições e síntese do livro..."
                    value={formData.summary}
                    onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                    className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] bg-[#FDFCF8]"
                  />
                </div>

                {/* Quotes Section */}
                <div className="space-y-2 pt-1 border-t border-[#F2F2EB]">
                  <label className="block text-xs font-semibold text-[#2C2C24]">
                    Citações e Trechos Memoráveis
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Adicione uma frase marcante do livro..."
                      value={formData.quoteInput}
                      onChange={(e) => setFormData({ ...formData, quoteInput: e.target.value })}
                      className="flex-1 text-xs p-2 rounded-xl border border-[#E6E6DA] focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] bg-[#FDFCF8]"
                    />
                    <button
                      type="button"
                      onClick={handleAddQuoteToForm}
                      className="px-3 py-2 bg-[#F2F2EB] hover:bg-[#E6E6DA] text-[#2C2C24] text-xs font-semibold rounded-xl"
                    >
                      Adicionar
                    </button>
                  </div>

                  {formData.quotes.length > 0 && (
                    <div className="space-y-1.5 max-h-32 overflow-y-auto">
                      {formData.quotes.map((q, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between text-xs bg-[#F9F9F4] p-2 rounded-xl border border-[#E6E6DA] text-[#3A3A30]"
                        >
                          <span className="italic">&ldquo;{q}&rdquo;</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveQuote(index)}
                            className="text-[#A34343] hover:text-[#7A2828] text-xs ml-2"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-end gap-2 pt-4 border-t border-[#F2F2EB]">
                  <button
                    type="button"
                    onClick={() => setIsAddBookModalOpen(false)}
                    className="px-4 py-2 text-xs font-semibold text-[#707050] bg-[#F2F2EB] hover:bg-[#E6E6DA] rounded-full"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-semibold text-white bg-[#5A5A40] hover:bg-[#4A4A35] rounded-full shadow-xs"
                  >
                    {selectedBookForEdit ? 'Atualizar Livro' : 'Salvar Livro'}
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
