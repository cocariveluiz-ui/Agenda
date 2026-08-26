import React, { useState, useMemo } from 'react';
import {
  Users,
  PlusCircle,
  Printer,
  Calendar,
  BookOpen,
  UserCheck,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RJMRecord, RJMRecitativesBreakdown } from '../types';
import { RJMHistoryList } from './RJMHistoryList';
import { RJMGeneralSummary } from './RJMGeneralSummary';
import { RJMDetailView } from './RJMDetailView';
import { RJMNewMeetingModal } from './RJMNewMeetingModal';
import { RJMRosterManager } from './RJMRosterManager';

// Helper function to calculate recitatives breakdown
export function computeRJMRecitatives(record: RJMRecord): RJMRecitativesBreakdown {
  if (record.customRecitatives) {
    const groupBoys = record.customRecitatives.groupBoys ?? 0;
    const groupGirls = record.customRecitatives.groupGirls ?? 0;
    const groupTotal = groupBoys + groupGirls;

    const individualBoys = record.customRecitatives.individualBoys ?? 0;
    const individualGirls = record.customRecitatives.individualGirls ?? 0;
    const individualTotal = individualBoys + individualGirls;

    const totalRecitatives = groupTotal + individualTotal;

    return {
      groupBoys,
      groupGirls,
      groupTotal,
      individualBoys,
      individualGirls,
      individualTotal,
      totalRecitatives,
    };
  }

  let groupBoys = 0;
  let groupGirls = 0;
  let individualBoys = 0;
  let individualGirls = 0;

  record.attendees.forEach((att) => {
    if (!att.present) return;

    const isBoy = att.gender === 'menino' || att.category === 'menino' || att.category === 'jovem_rapaz';
    const isGirl = att.gender === 'menina' || att.category === 'menina' || att.category === 'jovem_moca';

    const hasGroup =
      att.recitedGroup !== undefined
        ? att.recitedGroup
        : att.recitativeType === 'conjunto' ||
          (!att.recitativeType && att.recited && (att.gender === 'menino' || att.category === 'menino' || att.gender === 'menina' || att.category === 'menina'));

    const hasIndiv =
      att.recitedIndividual !== undefined
        ? att.recitedIndividual
        : att.recitativeType === 'individual' ||
          (!att.recitativeType && att.recited && (att.category === 'jovem_rapaz' || att.category === 'jovem_moca'));

    if (hasGroup) {
      if (isBoy) groupBoys++;
      else if (isGirl) groupGirls++;
    }

    if (hasIndiv) {
      if (isBoy) individualBoys++;
      else if (isGirl) individualGirls++;
    }
  });

  const groupTotal = groupBoys + groupGirls;
  const individualTotal = individualBoys + individualGirls;
  const totalRecitatives = groupTotal + individualTotal;

  return {
    groupBoys,
    groupGirls,
    groupTotal,
    individualBoys,
    individualGirls,
    individualTotal,
    totalRecitatives: totalRecitatives > 0 ? totalRecitatives : record.recitativesCount || 0,
  };
}

export const RJMTracker: React.FC = () => {
  const { rjmRecords, rjmRoster, addRJMRecord, updateRJMRecord, deleteRJMRecord } = useApp();

  const [viewMode, setViewMode] = useState<'historico' | 'detalhes' | 'participantes'>('historico');
  const [selectedRecordId, setSelectedRecordId] = useState<string | null>(
    rjmRecords[0]?.id || null
  );
  const [isNewRecordModalOpen, setIsNewRecordModalOpen] = useState(false);
  const [searchHistory, setSearchHistory] = useState('');

  // Selected Record
  const currentRecord = rjmRecords.find((r) => r.id === selectedRecordId) || rjmRecords[0];

  // History Filter logic
  const filteredHistoryRecords = useMemo(() => {
    if (!searchHistory.trim()) return rjmRecords;
    const query = searchHistory.toLowerCase();
    return rjmRecords.filter((rec) => {
      const dateStr = rec.date || '';
      const congStr = (rec.congregation || '').toLowerCase();
      const leaderStr = (rec.leaderOrCooperator || '').toLowerCase();
      const wordStr = (rec.wordOfTheDay || '').toLowerCase();
      const subjectStr = (rec.subjectOfTheDay || '').toLowerCase();
      const notesStr = (rec.notesAndAnnouncements || '').toLowerCase();

      return (
        dateStr.includes(query) ||
        congStr.includes(query) ||
        leaderStr.includes(query) ||
        wordStr.includes(query) ||
        subjectStr.includes(query) ||
        notesStr.includes(query)
      );
    });
  }, [rjmRecords, searchHistory]);

  // General Summary calculated across ALL rjmRecords
  const generalSummary = useMemo(() => {
    let totalRecitatives = 0;
    let totalGroupBoys = 0;
    let totalGroupGirls = 0;
    let totalGroup = 0;
    let totalIndivBoys = 0;
    let totalIndivGirls = 0;
    let totalIndiv = 0;
    let totalPresentAttendees = 0;
    let totalPresentMusicians = 0;
    let totalOrganists = 0;

    rjmRecords.forEach((record) => {
      const b = computeRJMRecitatives(record);
      totalRecitatives += b.totalRecitatives;
      totalGroupBoys += b.groupBoys;
      totalGroupGirls += b.groupGirls;
      totalGroup += b.groupTotal;
      totalIndivBoys += b.individualBoys;
      totalIndivGirls += b.individualGirls;
      totalIndiv += b.individualTotal;

      totalPresentAttendees += record.attendees.filter((a) => a.present).length;
      totalPresentMusicians += record.musicians.filter((m) => m.present && m.role !== 'organista').length;
      totalOrganists += record.musicians.filter((m) => m.present && m.role === 'organista').length;
    });

    const totalMeetings = rjmRecords.length;
    const avgRecitativesPerMeeting =
      totalMeetings > 0 ? (totalRecitatives / totalMeetings).toFixed(1) : '0';
    const avgAttendeesPerMeeting =
      totalMeetings > 0 ? (totalPresentAttendees / totalMeetings).toFixed(1) : '0';

    return {
      totalMeetings,
      totalRecitatives,
      totalGroupBoys,
      totalGroupGirls,
      totalGroup,
      totalIndivBoys,
      totalIndivGirls,
      totalIndiv,
      totalBoysRecitatives: totalGroupBoys + totalIndivBoys,
      totalGirlsRecitatives: totalGroupGirls + totalIndivGirls,
      totalPresentAttendees,
      totalPresentMusicians,
      totalOrganists,
      avgRecitativesPerMeeting,
      avgAttendeesPerMeeting,
    };
  }, [rjmRecords]);

  const handlePrintReport = () => {
    window.print();
  };

  const handleOpenMeetingDetail = (id: string) => {
    setSelectedRecordId(id);
    setViewMode('detalhes');
  };

  const handleCreateMeeting = (newRecordData: Omit<RJMRecord, 'id'>) => {
    const id = 'rjm-' + Date.now();
    addRJMRecord({
      id,
      ...newRecordData,
    });
    setSelectedRecordId(id);
    setViewMode('detalhes');
  };

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="bg-[#4A4A35] text-[#F5F5F0] rounded-3xl p-6 sm:p-7 shadow-md border border-[#3A3A28]">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#8E8E68]/30 text-[#F5F5F0] border border-[#8E8E68]/50 rounded-full text-xs font-semibold">
              <Users className="w-3.5 h-3.5 text-[#E6D488]" />
              <span>Acompanhamento Eclesiástico CCB</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif italic font-bold text-[#FDFCF8]">
              Reunião de Jovens e Menores (RJM)
            </h2>
            <p className="text-xs sm:text-sm text-[#D8D8C8] max-w-xl">
              Histórico consolidado, recitativos em conjunto e individuais (meninos e meninas), cadastro geral de participantes com auto-importação para novas reuniões.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handlePrintReport}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#3A3A28] hover:bg-[#2C2C1E] text-[#D8D8C8] text-xs font-medium rounded-full border border-[#5A5A40] transition-colors shadow-xs"
              title="Imprimir relatório da RJM"
            >
              <Printer className="w-4 h-4 text-[#C8C8B8]" />
              <span>Imprimir Relatório</span>
            </button>
            <button
              onClick={() => setIsNewRecordModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#5A5A40] hover:bg-[#4A4A35] text-white text-xs font-semibold rounded-full shadow-xs transition-colors"
            >
              <PlusCircle className="w-4 h-4 text-[#E6D488]" />
              <span>Nova Reunião RJM</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sub Navigation Bar for RJM Sections */}
      <div className="flex items-center justify-between flex-wrap gap-3 bg-white p-2 sm:p-2.5 rounded-2xl border border-[#E6E6DA] shadow-2xs">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
          <button
            onClick={() => setViewMode('detalhes')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              viewMode === 'detalhes'
                ? 'bg-[#5A5A40] text-white shadow-xs'
                : 'text-[#707050] hover:text-[#2C2C24] hover:bg-[#FAF9F5]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Diário da Reunião</span>
            {currentRecord && (
              <span className="text-[10px] px-2 py-0.5 rounded-md bg-black/20 text-white font-mono">
                {currentRecord.date}
              </span>
            )}
          </button>

          <button
            onClick={() => setViewMode('historico')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              viewMode === 'historico'
                ? 'bg-[#5A5A40] text-white shadow-xs'
                : 'text-[#707050] hover:text-[#2C2C24] hover:bg-[#FAF9F5]'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Histórico & Resumo Geral</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-black/20 text-white">
              {rjmRecords.length}
            </span>
          </button>

          <button
            onClick={() => setViewMode('participantes')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              viewMode === 'participantes'
                ? 'bg-[#5A5A40] text-white shadow-xs'
                : 'text-[#707050] hover:text-[#2C2C24] hover:bg-[#FAF9F5]'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>Cadastro Geral de Participantes</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#EBF3F8] text-[#1E5270] font-bold">
              {rjmRoster.length}
            </span>
          </button>
        </div>

        <div className="hidden lg:flex items-center gap-3 text-xs text-[#707050]">
          <span className="flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <strong>{generalSummary.totalRecitatives}</strong> recitativos totais
          </span>
          <span>•</span>
          <span>
            <strong>{rjmRoster.length}</strong> cadastrados
          </span>
        </div>
      </div>

      {/* Main Content Area */}
      {viewMode === 'detalhes' && (
        currentRecord ? (
          <RJMDetailView
            currentRecord={currentRecord}
            allRecords={rjmRecords}
            onSelectMeeting={(id) => setSelectedRecordId(id)}
            onBackToHistory={() => setViewMode('historico')}
            onUpdateRecord={updateRJMRecord}
            onDeleteRecord={deleteRJMRecord}
            computeBreakdown={computeRJMRecitatives}
          />
        ) : (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#E6E6DA] p-8 shadow-xs">
            <Calendar className="w-12 h-12 text-[#8C8C70]/40 mx-auto mb-3" />
            <h3 className="font-serif italic font-bold text-[#2C2C24] text-lg">Nenhuma reunião selecionada</h3>
            <p className="text-xs text-[#707050] mt-1">Selecione uma reunião no histórico ou cadastre uma nova.</p>
            <button
              onClick={() => setViewMode('historico')}
              className="mt-4 px-5 py-2 bg-[#5A5A40] text-white text-xs font-semibold rounded-full"
            >
              Ir para o Histórico
            </button>
          </div>
        )
      )}

      {viewMode === 'historico' && (
        <div className="space-y-8">
          {/* 1. Resumo Geral de Todo o Histórico */}
          <RJMGeneralSummary
            records={rjmRecords}
            summary={generalSummary}
            computeBreakdown={computeRJMRecitatives}
            onSelectMeeting={handleOpenMeetingDetail}
          />

          {/* 2. Histórico de Reuniões */}
          <RJMHistoryList
            records={filteredHistoryRecords}
            searchQuery={searchHistory}
            onSearchChange={setSearchHistory}
            onSelectMeeting={handleOpenMeetingDetail}
            onDeleteMeeting={deleteRJMRecord}
            onNewMeetingClick={() => setIsNewRecordModalOpen(true)}
            computeBreakdown={computeRJMRecitatives}
          />
        </div>
      )}

      {viewMode === 'participantes' && (
        <RJMRosterManager />
      )}

      {/* Modal: Iniciar Nova Reunião */}
      <RJMNewMeetingModal
        isOpen={isNewRecordModalOpen}
        onClose={() => setIsNewRecordModalOpen(false)}
        onSubmit={handleCreateMeeting}
      />
    </div>
  );
};
