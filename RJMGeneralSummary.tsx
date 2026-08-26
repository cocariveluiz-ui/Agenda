import React from 'react';
import {
  BarChart3,
  Sparkles,
  Users,
  Music,
  Calendar,
  Layers,
  User,
  BookOpen,
  Scroll,
  TrendingUp,
} from 'lucide-react';
import { RJMRecord, RJMRecitativesBreakdown } from '../types';

interface GeneralSummaryData {
  totalMeetings: number;
  totalRecitatives: number;
  totalGroupBoys: number;
  totalGroupGirls: number;
  totalGroup: number;
  totalIndivBoys: number;
  totalIndivGirls: number;
  totalIndiv: number;
  totalBoysRecitatives: number;
  totalGirlsRecitatives: number;
  totalPresentAttendees: number;
  totalPresentMusicians: number;
  totalOrganists: number;
  avgRecitativesPerMeeting: string;
  avgAttendeesPerMeeting: string;
}

interface RJMGeneralSummaryProps {
  records: RJMRecord[];
  summary: GeneralSummaryData;
  computeBreakdown: (record: RJMRecord) => RJMRecitativesBreakdown;
  onSelectMeeting: (id: string) => void;
}

export const RJMGeneralSummary: React.FC<RJMGeneralSummaryProps> = ({
  records,
  summary,
  computeBreakdown,
  onSelectMeeting,
}) => {
  return (
    <section className="bg-white border border-[#E6E6DA] rounded-3xl p-6 sm:p-8 shadow-sm space-y-7">
      {/* Section Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#F2F2EB]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#F5F5EC] border border-[#E6E6DA] text-[#5A5A40] flex items-center justify-center shadow-xs">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif italic font-bold text-xl sm:text-2xl text-[#2C2C24]">
              Resumo Geral de Todo o Histórico
            </h3>
            <p className="text-xs sm:text-sm text-[#707050]">
              Consolidação e estatísticas acumuladas de todas as Reuniões de Jovens e Menores realizadas.
            </p>
          </div>
        </div>

        <span className="self-start sm:self-auto text-xs font-bold text-[#5A5A40] bg-[#F2F2EB] px-3 py-1.5 rounded-full border border-[#E6E6DA]">
          {summary.totalMeetings} reuniões computadas
        </span>
      </div>

      {/* Row 1: Key Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        <div className="bg-[#FAF9F5] border border-[#E6E6DA] p-4 rounded-2xl">
          <span className="text-[11px] font-bold text-[#707050] uppercase tracking-wider block flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-[#5A5A40]" />
            Total de Reuniões
          </span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-3xl font-bold font-serif text-[#2C2C24]">
              {summary.totalMeetings}
            </span>
            <span className="text-xs text-[#707050]">cultos RJM</span>
          </div>
        </div>

        <div className="bg-[#3A3A28] border border-[#2C2C1E] text-white p-4 rounded-2xl shadow-xs">
          <span className="text-[11px] font-bold text-[#E6D488] uppercase tracking-wider block flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-[#E6D488]" />
            Recitativos Totais
          </span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-3xl font-bold font-serif text-[#FDFCF8]">
              {summary.totalRecitatives}
            </span>
            <span className="text-xs text-[#D8D8C8]">partes</span>
          </div>
        </div>

        <div className="bg-[#FAF9F5] border border-[#E6E6DA] p-4 rounded-2xl">
          <span className="text-[11px] font-bold text-[#707050] uppercase tracking-wider block flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-[#5A5A40]" />
            Média de Recitativos
          </span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-3xl font-bold font-serif text-[#2C2C24]">
              {summary.avgRecitativesPerMeeting}
            </span>
            <span className="text-xs text-[#707050]">por reunião</span>
          </div>
        </div>

        <div className="bg-[#FAF9F5] border border-[#E6E6DA] p-4 rounded-2xl">
          <span className="text-[11px] font-bold text-[#707050] uppercase tracking-wider block flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-[#5A5A40]" />
            Presenças Acumuladas
          </span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-3xl font-bold font-serif text-[#2C2C24]">
              {summary.totalPresentAttendees}
            </span>
            <span className="text-xs text-[#707050]">crianças/jovens</span>
          </div>
        </div>

        <div className="bg-[#FAF9F5] border border-[#E6E6DA] p-4 rounded-2xl col-span-2 sm:col-span-1">
          <span className="text-[11px] font-bold text-[#707050] uppercase tracking-wider block flex items-center gap-1">
            <Music className="w-3.5 h-3.5 text-[#5A5A40]" />
            Músicos & Organistas
          </span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-3xl font-bold font-serif text-[#2C2C24]">
              {summary.totalPresentMusicians + summary.totalOrganists}
            </span>
            <span className="text-xs text-[#707050]">({summary.totalOrganists} órgãos)</span>
          </div>
        </div>
      </div>

      {/* Row 2: Comprehensive Recitatives Breakdown Panels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Panel A: Conjunto */}
        <div className="bg-[#FAF9F5] border border-[#E6E6DA] p-5 rounded-2xl space-y-3 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#4A4A35] flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#5A5A40]" />
              Recitativos em Conjunto
            </span>
            <span className="text-xs font-bold text-[#5A5A40]">Acumulado</span>
          </div>
          <div className="space-y-1.5 text-xs text-[#5A5A40] pt-1">
            <div className="flex justify-between py-1 border-b border-[#F2F2EB]">
              <span>👦 Meninos:</span>
              <strong className="text-[#2C2C24] font-sans text-sm">{summary.totalGroupBoys}</strong>
            </div>
            <div className="flex justify-between py-1 border-b border-[#F2F2EB]">
              <span>👧 Meninas:</span>
              <strong className="text-[#2C2C24] font-sans text-sm">{summary.totalGroupGirls}</strong>
            </div>
            <div className="flex justify-between pt-1.5 font-bold text-sm text-[#2C2C24]">
              <span>Total em Conjunto:</span>
              <span className="text-base text-[#5A5A40] font-serif">{summary.totalGroup}</span>
            </div>
          </div>
        </div>

        {/* Panel B: Individual */}
        <div className="bg-[#FAF9F5] border border-[#E6E6DA] p-5 rounded-2xl space-y-3 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#4A4A35] flex items-center gap-1.5">
              <User className="w-4 h-4 text-[#5A5A40]" />
              Recitativos Individuais
            </span>
            <span className="text-xs font-bold text-[#5A5A40]">Acumulado</span>
          </div>
          <div className="space-y-1.5 text-xs text-[#5A5A40] pt-1">
            <div className="flex justify-between py-1 border-b border-[#F2F2EB]">
              <span>👦 Meninos:</span>
              <strong className="text-[#2C2C24] font-sans text-sm">{summary.totalIndivBoys}</strong>
            </div>
            <div className="flex justify-between py-1 border-b border-[#F2F2EB]">
              <span>👧 Meninas:</span>
              <strong className="text-[#2C2C24] font-sans text-sm">{summary.totalIndivGirls}</strong>
            </div>
            <div className="flex justify-between pt-1.5 font-bold text-sm text-[#2C2C24]">
              <span>Total Individual:</span>
              <span className="text-base text-[#5A5A40] font-serif">{summary.totalIndiv}</span>
            </div>
          </div>
        </div>

        {/* Panel C: Total por Gênero */}
        <div className="bg-[#3A3A28] text-white border border-[#2C2C1E] p-5 rounded-2xl space-y-3 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E6D488] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#E6D488]" />
              Totalização por Gênero
            </span>
            <span className="text-[11px] text-[#D8D8C8]">Geral</span>
          </div>
          <div className="space-y-1.5 text-xs text-[#D8D8C8] pt-1">
            <div className="flex justify-between py-1 border-b border-white/10">
              <span>👦 Meninos (Conj + Ind):</span>
              <strong className="text-white font-sans text-sm">{summary.totalBoysRecitatives}</strong>
            </div>
            <div className="flex justify-between py-1 border-b border-white/10">
              <span>👧 Meninas (Conj + Ind):</span>
              <strong className="text-white font-sans text-sm">{summary.totalGirlsRecitatives}</strong>
            </div>
            <div className="flex justify-between pt-1.5 font-bold text-sm text-[#FDFCF8]">
              <span className="text-[#E6D488]">Soma Geral Acumulada:</span>
              <span className="text-xl text-[#FDFCF8] font-serif">{summary.totalRecitatives}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Palavras Bíblicas e Assuntos do Dia Registrados no Histórico */}
      <div className="space-y-3">
        <h4 className="text-sm font-serif italic font-bold text-[#2C2C24] flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#5A5A40]" />
          Palavras Bíblicas e Assuntos Ministrados no Histórico
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {records.map((rec) => {
            const formattedDate = new Date(rec.date + 'T00:00:00').toLocaleDateString('pt-BR', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
            });

            return (
              <div
                key={rec.id}
                onClick={() => onSelectMeeting(rec.id)}
                className="p-4 rounded-2xl bg-[#FDFCF8] border border-[#E6E6DA] hover:border-[#8E8E68] cursor-pointer transition-all hover:shadow-xs"
              >
                <div className="flex items-center justify-between text-xs text-[#707050] mb-1.5">
                  <span className="font-bold text-[#4A4A35] capitalize">{formattedDate}</span>
                  <span className="text-[11px] font-medium">{rec.congregation}</span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs text-[#2C2C24] font-semibold">
                    <BookOpen className="w-3.5 h-3.5 text-[#5A5A40] shrink-0" />
                    <span>{rec.wordOfTheDay || 'Palavra não cadastrada'}</span>
                  </div>

                  {rec.subjectOfTheDay && (
                    <div className="flex items-start gap-1.5 text-xs text-[#5A5A40]">
                      <Scroll className="w-3.5 h-3.5 text-[#8E8E68] shrink-0 mt-0.5" />
                      <span className="italic">Assunto: {rec.subjectOfTheDay}</span>
                    </div>
                  )}

                  <div className="text-[11px] text-[#707050] pt-1">
                    Cooperador: <strong>{rec.leaderOrCooperator}</strong>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Row 4: Tabela Comparativa de Todas as Reuniões */}
      <div className="space-y-3 pt-2">
        <h4 className="text-sm font-serif italic font-bold text-[#2C2C24] flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#5A5A40]" />
          Tabela Comparativa Consolidada do Histórico
        </h4>

        <div className="border border-[#E6E6DA] rounded-2xl overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F9F9F4] border-b border-[#E6E6DA] text-[#5A5A40] font-semibold">
                <tr>
                  <th className="py-3 px-3.5">Data</th>
                  <th className="py-3 px-3.5">Congregação</th>
                  <th className="py-3 px-3.5">Cooperador</th>
                  <th className="py-3 px-3.5">Palavra do Dia</th>
                  <th className="py-3 px-3.5">Recit. Conjunto</th>
                  <th className="py-3 px-3.5">Recit. Individual</th>
                  <th className="py-3 px-3.5">Total Recitativos</th>
                  <th className="py-3 px-3.5">Presenças</th>
                  <th className="py-3 px-3.5 text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2F2EB]">
                {records.map((rec) => {
                  const b = computeBreakdown(rec);
                  const formattedDate = new Date(rec.date + 'T00:00:00').toLocaleDateString('pt-BR', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                  });

                  return (
                    <tr key={rec.id} className="hover:bg-[#F9F9F4] transition-colors">
                      <td className="py-2.5 px-3.5 font-bold text-[#4A4A35] whitespace-nowrap">
                        {formattedDate}
                      </td>
                      <td className="py-2.5 px-3.5 font-semibold text-[#2C2C24]">
                        {rec.congregation}
                      </td>
                      <td className="py-2.5 px-3.5 text-[#707050]">
                        {rec.leaderOrCooperator}
                      </td>
                      <td className="py-2.5 px-3.5 text-[#5A5A40] font-medium">
                        {rec.wordOfTheDay || '-'}
                      </td>
                      <td className="py-2.5 px-3.5">
                        <span className="text-[#2C2C24] font-semibold">{b.groupTotal}</span>
                        <span className="text-[10px] text-[#707050] ml-1">(M:{b.groupBoys}|F:{b.groupGirls})</span>
                      </td>
                      <td className="py-2.5 px-3.5">
                        <span className="text-[#2C2C24] font-semibold">{b.individualTotal}</span>
                        <span className="text-[10px] text-[#707050] ml-1">(M:{b.individualBoys}|F:{b.individualGirls})</span>
                      </td>
                      <td className="py-2.5 px-3.5 font-bold text-[#2C2C24] font-serif text-sm">
                        {b.totalRecitatives}
                      </td>
                      <td className="py-2.5 px-3.5 text-[#5A5A40]">
                        {rec.attendees.filter((a) => a.present).length} participantes
                      </td>
                      <td className="py-2.5 px-3.5 text-right">
                        <button
                          onClick={() => onSelectMeeting(rec.id)}
                          className="px-2.5 py-1 text-[11px] font-semibold text-[#5A5A40] hover:text-white bg-[#F2F2EB] hover:bg-[#5A5A40] rounded-lg transition-colors"
                        >
                          Abrir →
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
