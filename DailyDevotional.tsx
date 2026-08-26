import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  Sparkles,
  Heart,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  Share2,
  CheckCircle2,
  PlusCircle,
  Clock,
  Compass,
  Bookmark,
  Send,
  HelpCircle,
  Flame,
  Volume2,
  ArrowRight,
  ListChecks,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  DEVOTIONALS_CATALOG,
  DEVOTIONAL_THEMES,
  getDevotionalForDate,
} from '../data/devotionalData';
import { DailyDevotionalItem } from '../types';

export const DailyDevotional: React.FC = () => {
  const { addDailyLog, dailyLogs, setActiveTab } = useApp();

  // Current selected date (YYYY-MM-DD)
  const todayIso = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState<string>(todayIso);
  const [selectedThemeFilter, setSelectedThemeFilter] = useState<string>('Todos os Temas');
  const [currentDevotional, setCurrentDevotional] = useState<DailyDevotionalItem>(() =>
    getDevotionalForDate(todayIso)
  );

  // Interaction States
  const [copiedVerse, setCopiedVerse] = useState(false);
  const [isMarkedAsReadToday, setIsMarkedAsReadToday] = useState(false);
  const [checkedPrayerPoints, setCheckedPrayerPoints] = useState<number[]>([]);
  const [personalNotes, setPersonalNotes] = useState('');
  const [noteSavedFeedback, setNoteSavedFeedback] = useState(false);

  // Update devotional when date or custom selection changes
  useEffect(() => {
    const dev = getDevotionalForDate(selectedDate);
    setCurrentDevotional(dev);
    // Reset or load prayer checklist
    setCheckedPrayerPoints([]);
    // Check if user already logged devotional for this date
    const existingLog = dailyLogs.find(
      (l) => l.date === selectedDate && l.category === 'devocional'
    );
    if (existingLog) {
      setIsMarkedAsReadToday(true);
      setPersonalNotes(existingLog.insights || existingLog.summary || '');
    } else {
      setIsMarkedAsReadToday(false);
      setPersonalNotes('');
    }
  }, [selectedDate, dailyLogs]);

  // Date Navigation Handlers
  const handlePreviousDay = () => {
    const d = new Date(selectedDate + 'T00:00:00');
    d.setDate(d.getDate() - 1);
    setSelectedDate(d.toISOString().split('T')[0]);
  };

  const handleNextDay = () => {
    const d = new Date(selectedDate + 'T00:00:00');
    d.setDate(d.getDate() + 1);
    setSelectedDate(d.toISOString().split('T')[0]);
  };

  const handleGoToToday = () => {
    setSelectedDate(todayIso);
  };

  const handleSelectDevotional = (dev: DailyDevotionalItem) => {
    setCurrentDevotional(dev);
  };

  // Copy verse and meditation
  const handleCopyDevotional = () => {
    const textToCopy = `📖 VERSÍCULO DO DIA: ${currentDevotional.verseReference}\n\n"${currentDevotional.verseText}"\n\n🕊️ Reflexão: ${currentDevotional.title}\n${currentDevotional.reflection}\n\n💡 Aplicação Prática:\n${currentDevotional.practicalApplication}\n\n🙏 Oração:\n${currentDevotional.prayerPoints.map((p) => `• ${p}`).join('\n')}`;

    navigator.clipboard.writeText(textToCopy);
    setCopiedVerse(true);
    setTimeout(() => setCopiedVerse(false), 2500);
  };

  // Toggle prayer checkbox
  const togglePrayerPoint = (index: number) => {
    setCheckedPrayerPoints((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  // Save personal devotional note directly into Daily Study History
  const handleSaveToStudyLogs = () => {
    addDailyLog({
      date: selectedDate,
      title: `Devocional: ${currentDevotional.title}`,
      category: 'devocional',
      reference: currentDevotional.verseReference,
      durationMinutes: 15,
      summary: currentDevotional.reflection,
      insights: personalNotes || currentDevotional.practicalApplication,
      keyVerseOrQuote: `${currentDevotional.verseText} (${currentDevotional.verseReference})`,
    });

    setIsMarkedAsReadToday(true);
    setNoteSavedFeedback(true);
    setTimeout(() => setNoteSavedFeedback(false), 3000);
  };

  // Format full Portuguese date
  const formattedDate = new Date(selectedDate + 'T00:00:00').toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const isToday = selectedDate === todayIso;

  // Filtered devotionals list for drawer/catalog
  const filteredCatalog = DEVOTIONALS_CATALOG.filter(
    (item) => selectedThemeFilter === 'Todos os Temas' || item.theme === selectedThemeFilter
  );

  return (
    <div className="space-y-8">
      {/* Top Banner & Date Selector */}
      <div className="bg-[#4A4A35] text-[#F5F5F0] rounded-2xl p-6 sm:p-7 shadow-md border border-[#3A3A28]">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#8E8E68]/30 text-[#F5F5F0] border border-[#8E8E68]/50 rounded-full text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#E6D488]" />
              <span>Alimento Espiritual & Meditação Diária</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif italic font-bold text-[#FDFCF8]">
              Devocional Diário
            </h2>
            <p className="text-xs sm:text-sm text-[#D8D8C8] max-w-xl">
              Um versículo bíblico, reflexão e oração a cada amanhecer para nutrir a fé, a comunhão e a santidade.
            </p>
          </div>

          {/* Date Navigator Controls */}
          <div className="flex flex-col sm:flex-row items-center gap-3 bg-[#3A3A28]/95 p-3 rounded-2xl border border-[#5A5A40]/70 w-full lg:w-auto">
            <div className="flex items-center gap-2">
              <button
                onClick={handlePreviousDay}
                className="p-2 rounded-xl bg-[#4A4A35] hover:bg-[#5A5A40] text-[#E6E6DA] transition-colors border border-[#6A6A50]/50"
                title="Dia anterior"
                aria-label="Dia anterior"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="text-center px-2">
                <span className="block text-xs font-bold text-[#FDFCF8] capitalize">
                  {formattedDate}
                </span>
                <span className="block text-[10px] text-[#A8C490] font-medium">
                  {isToday ? '• Hoje' : 'Data Selecionada'}
                </span>
              </div>

              <button
                onClick={handleNextDay}
                className="p-2 rounded-xl bg-[#4A4A35] hover:bg-[#5A5A40] text-[#E6E6DA] transition-colors border border-[#6A6A50]/50"
                title="Próximo dia"
                aria-label="Próximo dia"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {!isToday && (
              <button
                onClick={handleGoToToday}
                className="px-3 py-1.5 bg-[#8E8E68] hover:bg-[#A2A27E] text-[#FDFCF8] text-xs font-semibold rounded-full transition-colors whitespace-nowrap shadow-xs"
              >
                Voltar para Hoje
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Verse Hero Card */}
      <div className="bg-white rounded-2xl border border-[#E6E6DA] p-6 sm:p-8 shadow-xs relative overflow-hidden">
        {/* Background Subtle Accent */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#F5F5EC] rounded-full blur-3xl -z-10 pointer-events-none" />

        {/* Verse Header Info */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#F2F2EB]">
          <div className="flex items-center gap-2.5">
            <span className="px-3 py-1 bg-[#F5F5EC] text-[#5A5A40] text-xs font-bold rounded-full border border-[#E6E6DA]">
              {currentDevotional.theme}
            </span>
            <span className="text-xs text-[#707050] font-medium">
              Palavra das Sagradas Escrituras
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyDevotional}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold bg-[#F5F5EC] hover:bg-[#EAEAE0] text-[#4A4A35] rounded-full border border-[#E6E6DA] transition-colors"
              title="Copiar versículo e devocional completo"
            >
              {copiedVerse ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#3D6638]" />
                  <span className="text-[#3D6638]">Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#5A5A40]" />
                  <span>Copiar</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Big Scriptural Quote */}
        <div className="my-7 space-y-4">
          <blockquote className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-[#2C2C24] leading-relaxed tracking-tight">
            &ldquo;{currentDevotional.verseText}&rdquo;
          </blockquote>

          <div className="flex items-center gap-3 pt-2">
            <div className="h-0.5 w-8 bg-[#8E8E68]" />
            <h3 className="text-base sm:text-lg font-bold font-sans text-[#5A5A40] tracking-wide">
              {currentDevotional.verseReference}
            </h3>
          </div>
        </div>

        {/* Reflection & Devotional Insights Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-6 border-t border-[#F2F2EB]">
          {/* Main Devotional Thought (2 Columns) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[#5A5A40]">
                <BookOpen className="w-4 h-4" />
                <h4 className="font-serif italic font-bold text-lg text-[#2C2C24]">
                  {currentDevotional.title}
                </h4>
              </div>
              <p className="text-sm sm:text-base text-[#4A4A35] leading-relaxed whitespace-pre-line font-sans">
                {currentDevotional.reflection}
              </p>
            </div>

            {/* Practical Application Card */}
            <div className="bg-[#FAF9F5] p-5 rounded-2xl border border-[#E8E8DA] space-y-2">
              <div className="flex items-center gap-2 text-[#5A5A40]">
                <Compass className="w-4 h-4 text-[#8E8E68]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#2C2C24]">
                  Aplicação Prática para Hoje
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#5A5A45] leading-relaxed">
                {currentDevotional.practicalApplication}
              </p>
            </div>

            {/* Suggested Bible Reading */}
            {currentDevotional.suggestedReading && (
              <div className="flex items-center justify-between p-4 bg-[#F2F2EB]/70 rounded-2xl border border-[#E6E6DA]">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-[#E6E6DA] text-[#5A5A40]">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-[#707050] block">
                      Leitura Bíblica Complementar Recomendada:
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[#2C2C24]">
                      {currentDevotional.suggestedReading}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab('biblia')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#5A5A40] hover:text-[#2C2C24] hover:underline"
                >
                  <span>Abrir Bíblia</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Side Column: Prayer Points & Personal Journal */}
          <div className="space-y-6">
            {/* Daily Prayer Points Checklist */}
            <div className="bg-[#FDFCF8] p-5 rounded-2xl border border-[#E6E6DA] shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2C2C24] flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-[#8E8E68]" />
                  Motivos de Oração
                </span>
                <span className="text-[11px] text-[#707050]">
                  {checkedPrayerPoints.length}/{currentDevotional.prayerPoints.length} orados
                </span>
              </div>

              <p className="text-[11px] text-[#707050]">
                Apresente a Deus estes propósitos em seu momento de comunhão:
              </p>

              <div className="space-y-2 pt-1">
                {currentDevotional.prayerPoints.map((point, index) => {
                  const isChecked = checkedPrayerPoints.includes(index);
                  return (
                    <div
                      key={index}
                      onClick={() => togglePrayerPoint(index)}
                      className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-xs cursor-pointer transition-all ${
                        isChecked
                          ? 'bg-[#F0F5EE] border-[#CDE0C8] text-[#2E542B]'
                          : 'bg-white border-[#E6E6DA] text-[#4A4A35] hover:border-[#8E8E68]'
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded-md border mt-0.5 flex items-center justify-center shrink-0 transition-colors ${
                          isChecked
                            ? 'bg-[#3D6638] border-[#3D6638] text-white'
                            : 'border-[#8C8C70] bg-white'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3" />}
                      </div>
                      <span className={`leading-snug ${isChecked ? 'line-through opacity-80' : ''}`}>
                        {point}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Spiritual Journal / Personal Notes */}
            <div className="bg-white p-5 rounded-2xl border border-[#E6E6DA] shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2C2C24] flex items-center gap-1.5">
                  <Bookmark className="w-3.5 h-3.5 text-[#5A5A40]" />
                  Diário Espiritual & Anotação
                </span>
                {isMarkedAsReadToday && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#3D6638] bg-[#F0F5EE] px-2 py-0.5 rounded-full border border-[#CDE0C8]">
                    <CheckCircle2 className="w-3 h-3" /> Registrado
                  </span>
                )}
              </div>

              <textarea
                rows={3}
                placeholder="O que Deus falou ao seu coração hoje? Escreva sua reflexão ou oração pessoal..."
                value={personalNotes}
                onChange={(e) => setPersonalNotes(e.target.value)}
                className="w-full text-xs p-3 rounded-xl border border-[#E6E6DA] focus:outline-none focus:ring-2 focus:ring-[#8E8E68]/30 focus:border-[#5A5A40] bg-[#FDFCF8] text-[#2C2C24]"
              />

              <button
                onClick={handleSaveToStudyLogs}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-[#5A5A40] hover:bg-[#4A4A35] text-white text-xs font-semibold rounded-full shadow-xs transition-colors"
              >
                <CheckCircle2 className="w-4 h-4 text-[#E6D488]" />
                <span>
                  {isMarkedAsReadToday
                    ? 'Atualizar Registro no Histórico'
                    : 'Marcar como Lido & Salvar no Histórico'}
                </span>
              </button>

              {noteSavedFeedback && (
                <p className="text-[11px] text-[#3D6638] text-center font-medium">
                  ✓ Devocional registrado com sucesso em sua agenda de estudos!
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Catalog & Theme Selector Section */}
      <div className="bg-white rounded-2xl border border-[#E6E6DA] p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#F2F2EB]">
          <div>
            <h3 className="font-serif italic font-bold text-lg text-[#2C2C24] flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#5A5A40]" />
              Explorar Versículos por Temas
            </h3>
            <p className="text-xs text-[#707050]">
              Consulte outros tópicos de meditação e edificação bíblica para o seu dia.
            </p>
          </div>

          {/* Theme Selector Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto py-1 scrollbar-thin">
            {DEVOTIONAL_THEMES.slice(0, 5).map((theme) => (
              <button
                key={theme}
                onClick={() => setSelectedThemeFilter(theme)}
                className={`text-xs px-3 py-1.5 rounded-full font-medium whitespace-nowrap transition-all ${
                  selectedThemeFilter === theme
                    ? 'bg-[#5A5A40] text-white font-semibold shadow-xs'
                    : 'bg-[#F5F5EC] text-[#707050] hover:text-[#2C2C24]'
                }`}
              >
                {theme}
              </button>
            ))}
          </div>
        </div>

        {/* Cards Grid of Devotionals */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCatalog.map((item) => {
            const isSelected = currentDevotional.id === item.id;
            return (
              <div
                key={item.id}
                onClick={() => handleSelectDevotional(item)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#F5F5EC] border-[#5A5A40] shadow-xs'
                    : 'bg-white border-[#E6E6DA] hover:border-[#8E8E68]'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#707050] bg-white px-2 py-0.5 rounded-full border border-[#E6E6DA]">
                      {item.theme}
                    </span>
                    {isSelected && (
                      <span className="text-[10px] font-bold text-[#5A5A40] flex items-center gap-1">
                        • Em exibição
                      </span>
                    )}
                  </div>
                  <h4 className="font-serif italic font-bold text-[#2C2C24] text-sm">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#5A5A40] font-sans font-semibold">
                    {item.verseReference}
                  </p>
                  <p className="text-xs text-[#707050] line-clamp-2 leading-relaxed">
                    &ldquo;{item.verseText}&rdquo;
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-[#F2F2EB] flex items-center justify-between text-[11px] text-[#5A5A40] font-semibold">
                  <span>Ver meditação</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
