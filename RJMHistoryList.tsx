import React from 'react';
import {
  Calendar,
  Sparkles,
  BookOpen,
  Scroll,
  Search,
  PlusCircle,
  ChevronRight,
  Trash2,
  Users,
  Music,
} from 'lucide-react';
import { RJMRecord, RJMRecitativesBreakdown } from '../types';

interface RJMHistoryListProps {
  records: RJMRecord[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectMeeting: (id: string) => void;
  onDeleteMeeting: (id: string) => void;
  onNewMeetingClick: () => void;
  computeBreakdown: (record: RJMRecord) => RJMRecitativesBreakdown;
}

export const RJMHistoryList: React.FC<RJMHistoryListProps> = ({
  records,
  searchQuery,
  onSearchChange,
  onSelectMeeting,
  onDeleteMeeting,
  onNewMeetingClick,
  computeBreakdown,
}) => {
  return (
    <section className="bg-white border border-[#E6E6DA] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
      {/* Header with Search and New Meeting CTA */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#F2F2EB]">
        <div>
          <h3 className="font-serif italic font-bold text-xl sm:text-2xl text-[#2C2C24] flex items-center gap-2">
            <Calendar className="w-6 h-6 text-[#5A5A40]" />
            Histórico de Reuniões de Jovens e Menores
          </h3>
          <p className="text-xs sm:text-sm text-[#707050] mt-0.5">
            Selecione uma reunião para visualizar o acompanhamento completo, lista de chamada e orquestra.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search Box */}
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-[#8C8C70] absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Buscar por data, palavra, assunto..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full text-xs py-2 pl-9 pr-3 rounded-xl border border-[#E6E6DA] bg-[#FDFCF8] focus:outline-none focus:border-[#5A5A40]"
            />
          </div>

          <button
            onClick={onNewMeetingClick}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#5A5A40] hover:bg-[#4A4A35] text-white text-xs font-semibold rounded-full shadow-xs transition-colors whitespace-nowrap"
          >
            <PlusCircle className="w-4 h-4 text-[#E6D488]" />
            <span>Nova Reunião</span>
          </button>
        </div>
      </div>

      {/* Grid of Meeting Cards */}
      {records.length === 0 ? (
        <div className="text-center py-12 bg-[#FAF9F5] rounded-2xl border border-dashed border-[#D8D8C8]">
          <Calendar className="w-10 h-10 text-[#8C8C70]/50 mx-auto mb-2" />
          <p className="text-sm font-semibold text-[#2C2C24]">Nenhuma reunião encontrada</p>
          <p className="text-xs text-[#707050] mt-0.5">
            {searchQuery ? 'Tente buscar por outro termo.' : 'Cadastre sua primeira reunião de jovens e menores.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {records.map((record) => {
            const breakdown = computeBreakdown(record);
            const formattedDate = new Date(record.date + 'T00:00:00').toLocaleDateString('pt-BR', {
              weekday: 'long',
              day: '2-digit',
              month: 'long',
              year: 'numeric',
            });

            const presentCount = record.attendees.filter((a) => a.present).length;
            const musiciansCount = record.musicians.filter((m) => m.present && m.role !== 'organista').length;
            const organistsCount = record.musicians.filter((m) => m.present && m.role === 'organista').length;

            return (
              <div
                key={record.id}
                className="bg-[#FDFCF8] hover:bg-[#FAF9F5] border border-[#E6E6DA] hover:border-[#8E8E68] rounded-2xl p-5 shadow-2xs hover:shadow-sm transition-all flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  {/* Date & Congregation */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#5A5A40] capitalize block">
                        {formattedDate}
                      </span>
                      <h4 className="text-base font-serif font-bold text-[#2C2C24] mt-0.5">
                        {record.congregation}
                      </h4>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteMeeting(record.id);
                      }}
                      className="p-1.5 text-[#8C8C70] hover:text-[#A34343] hover:bg-[#FAF0F0] rounded-lg transition-colors"
                      title="Excluir esta reunião do histórico"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Cooperador */}
                  <div className="text-xs text-[#707050]">
                    Cooperador: <strong className="text-[#2C2C24]">{record.leaderOrCooperator}</strong>
                  </div>

                  {/* Palavra & Assunto do Dia */}
                  {(record.wordOfTheDay || record.subjectOfTheDay) && (
                    <div className="bg-white p-3 rounded-xl border border-[#E6E6DA] space-y-1 text-xs">
                      {record.wordOfTheDay && (
                        <div className="flex items-center gap-1.5 text-[#2C2C24] font-medium">
                          <BookOpen className="w-3.5 h-3.5 text-[#5A5A40] shrink-0" />
                          <span className="truncate">{record.wordOfTheDay}</span>
                        </div>
                      )}
                      {record.subjectOfTheDay && (
                        <div className="flex items-start gap-1.5 text-[#707050] text-[11px]">
                          <Scroll className="w-3 h-3 text-[#8E8E68] shrink-0 mt-0.5" />
                          <span className="italic line-clamp-2">{record.subjectOfTheDay}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Recitativos Highlight Box */}
                  <div className="bg-[#FAF9F5] p-3 rounded-xl border border-[#E6E6DA] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#4A4A35] flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-[#5A5A40]" />
                        Recitativos
                      </span>
                      <span className="text-sm font-bold font-serif text-[#2C2C24]">
                        {breakdown.totalRecitatives} total
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 text-[11px] text-[#5A5A40]">
                      <div className="bg-white/80 p-1.5 rounded-lg border border-[#E6E6DA]/60">
                        <div>👥 <strong>Conjunto: {breakdown.groupTotal}</strong></div>
                        <div className="text-[10px] text-[#707050]">M: {breakdown.groupBoys} | F: {breakdown.groupGirls}</div>
                      </div>
                      <div className="bg-white/80 p-1.5 rounded-lg border border-[#E6E6DA]/60">
                        <div>👤 <strong>Individual: {breakdown.individualTotal}</strong></div>
                        <div className="text-[10px] text-[#707050]">M: {breakdown.individualBoys} | F: {breakdown.individualGirls}</div>
                      </div>
                    </div>
                  </div>

                  {/* Attendance micro counts */}
                  <div className="flex items-center justify-between text-[11px] text-[#707050] pt-1">
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3 text-[#5A5A40]" />
                      {presentCount} participantes
                    </span>
                    <span className="flex items-center gap-1">
                      <Music className="w-3 h-3 text-[#5A5A40]" />
                      {musiciansCount} mús. / {organistsCount} org.
                    </span>
                  </div>
                </div>

                {/* Open Meeting Button */}
                <div className="pt-4 mt-3 border-t border-[#F2F2EB]">
                  <button
                    onClick={() => onSelectMeeting(record.id)}
                    className="w-full py-2 px-3 bg-white group-hover:bg-[#5A5A40] text-[#2C2C24] group-hover:text-white border border-[#E6E6DA] group-hover:border-[#5A5A40] text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-2xs"
                  >
                    <span>Abrir Acompanhamento da Reunião</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
