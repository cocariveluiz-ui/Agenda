import React, { useState } from 'react';
import {
  Users,
  Sparkles,
  UserCheck,
  Music,
  MessageSquare,
  Search,
  CheckCircle2,
  Circle,
  PlusCircle,
  UserPlus,
  Trash2,
  Check,
  Layers,
  User,
  SlidersHorizontal,
  BookOpen,
  Scroll,
  Edit3,
  ArrowLeft,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Printer,
  Copy,
  FileText,
  BookmarkCheck,
} from 'lucide-react';
import {
  RJMAttendee,
  RJMGender,
  RJMMusician,
  RJMMusicianRole,
  RJMRecord,
  RJMRecitativesBreakdown,
} from '../types';

interface RJMDetailViewProps {
  currentRecord: RJMRecord;
  allRecords: RJMRecord[];
  onSelectMeeting: (id: string) => void;
  onBackToHistory: () => void;
  onUpdateRecord: (id: string, updates: Partial<RJMRecord>) => void;
  onDeleteRecord: (id: string) => void;
  computeBreakdown: (record: RJMRecord) => RJMRecitativesBreakdown;
}

export const RJMDetailView: React.FC<RJMDetailViewProps> = ({
  currentRecord,
  allRecords,
  onSelectMeeting,
  onBackToHistory,
  onUpdateRecord,
  onDeleteRecord,
  computeBreakdown,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'recitativos_presenca' | 'orquestra' | 'avisos' | 'ata_resumo'>('recitativos_presenca');
  const [attendeeFilter, setAttendeeFilter] = useState<'todos' | 'meninos' | 'meninas' | 'musicos'>('todos');
  const [searchAttendee, setSearchAttendee] = useState('');
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Editable Word, Subject and Hymns
  const [isEditingWordAndSubject, setIsEditingWordAndSubject] = useState(false);
  const [editWordOfTheDay, setEditWordOfTheDay] = useState(currentRecord.wordOfTheDay || '');
  const [editSubjectOfTheDay, setEditSubjectOfTheDay] = useState(currentRecord.subjectOfTheDay || '');
  const [editHymnsSung, setEditHymnsSung] = useState(currentRecord.hymnsSung || '');

  // Recitative breakdown and custom editor
  const breakdown = computeBreakdown(currentRecord);
  const [isEditingRecitativeCounts, setIsEditingRecitativeCounts] = useState(false);
  const [editGroupBoys, setEditGroupBoys] = useState<number>(breakdown.groupBoys);
  const [editGroupGirls, setEditGroupGirls] = useState<number>(breakdown.groupGirls);
  const [editIndivBoys, setEditIndivBoys] = useState<number>(breakdown.individualBoys);
  const [editIndivGirls, setEditIndivGirls] = useState<number>(breakdown.individualGirls);

  // State for quickly adding an attendee
  const [newAttName, setNewAttName] = useState('');
  const [newAttGender, setNewAttGender] = useState<RJMGender>('menino');
  const [newAttRecitedGroup, setNewAttRecitedGroup] = useState(true);
  const [newAttRecitedIndividual, setNewAttRecitedIndividual] = useState(false);
  const [newAttIsMusician, setNewAttIsMusician] = useState(false);
  const [newAttRecitativeTheme, setNewAttRecitativeTheme] = useState('');

  // State for quickly adding a musician
  const [newMusName, setNewMusName] = useState('');
  const [newMusRole, setNewMusRole] = useState<RJMMusicianRole>('musico');
  const [newMusInstrument, setNewMusInstrument] = useState('Violino');

  // Meeting navigation indices
  const currentMeetingIndex = allRecords.findIndex((r) => r.id === currentRecord.id);
  const prevMeeting = currentMeetingIndex > 0 ? allRecords[currentMeetingIndex - 1] : null;
  const nextMeeting = currentMeetingIndex < allRecords.length - 1 ? allRecords[currentMeetingIndex + 1] : null;

  // Synchronize edit inputs when currentRecord changes
  React.useEffect(() => {
    const b = computeBreakdown(currentRecord);
    setEditGroupBoys(b.groupBoys);
    setEditGroupGirls(b.groupGirls);
    setEditIndivBoys(b.individualBoys);
    setEditIndivGirls(b.individualGirls);
    setIsEditingRecitativeCounts(false);
    setEditWordOfTheDay(currentRecord.wordOfTheDay || '');
    setEditSubjectOfTheDay(currentRecord.subjectOfTheDay || '');
    setEditHymnsSung(currentRecord.hymnsSung || '');
    setIsEditingWordAndSubject(false);
  }, [currentRecord.id]);

  const handleSaveWordAndSubject = () => {
    onUpdateRecord(currentRecord.id, {
      wordOfTheDay: editWordOfTheDay.trim(),
      subjectOfTheDay: editSubjectOfTheDay.trim(),
      hymnsSung: editHymnsSung.trim(),
    });
    setIsEditingWordAndSubject(false);
  };

  const handleSaveCustomRecitatives = () => {
    const total = editGroupBoys + editGroupGirls + editIndivBoys + editIndivGirls;
    onUpdateRecord(currentRecord.id, {
      recitativesCount: total,
      customRecitatives: {
        groupBoys: editGroupBoys,
        groupGirls: editGroupGirls,
        individualBoys: editIndivBoys,
        individualGirls: editIndivGirls,
      },
    });
    setIsEditingRecitativeCounts(false);
  };

  const handleTogglePresence = (attendeeId: string) => {
    const updatedAttendees = currentRecord.attendees.map((att) =>
      att.id === attendeeId ? { ...att, present: !att.present } : att
    );
    onUpdateRecord(currentRecord.id, { attendees: updatedAttendees });
  };

  const handleSetAllPresence = (present: boolean) => {
    const updatedAttendees = currentRecord.attendees.map((att) => ({
      ...att,
      present,
    }));
    onUpdateRecord(currentRecord.id, { attendees: updatedAttendees });
  };

  const handleToggleAttendeeGroup = (attendeeId: string) => {
    const updatedAttendees = currentRecord.attendees.map((att) => {
      if (att.id === attendeeId) {
        const isGroup =
          att.recitedGroup !== undefined
            ? att.recitedGroup
            : att.recitativeType === 'conjunto' ||
              (!att.recitativeType && att.recited && (att.gender === 'menino' || att.category === 'menino' || att.gender === 'menina' || att.category === 'menina'));
        return {
          ...att,
          recitedGroup: !isGroup,
        };
      }
      return att;
    });
    onUpdateRecord(currentRecord.id, { attendees: updatedAttendees });
  };

  const handleToggleAttendeeIndividual = (attendeeId: string) => {
    const updatedAttendees = currentRecord.attendees.map((att) => {
      if (att.id === attendeeId) {
        const isIndiv =
          att.recitedIndividual !== undefined
            ? att.recitedIndividual
            : att.recitativeType === 'individual' ||
              (!att.recitativeType && att.recited && (att.category === 'jovem_rapaz' || att.category === 'jovem_moca'));
        return {
          ...att,
          recitedIndividual: !isIndiv,
        };
      }
      return att;
    });
    onUpdateRecord(currentRecord.id, { attendees: updatedAttendees });
  };

  const handleToggleAttendeeMusician = (attendeeId: string) => {
    const attendee = currentRecord.attendees.find((a) => a.id === attendeeId);
    if (!attendee) return;

    const newMusicianStatus = !attendee.isMusician;
    const isGirl = attendee.gender === 'menina' || attendee.category === 'menina' || attendee.category === 'jovem_moca';

    const updatedAttendees = currentRecord.attendees.map((att) =>
      att.id === attendeeId
        ? {
            ...att,
            isMusician: newMusicianStatus,
            musicianRole: newMusicianStatus ? (isGirl ? 'organista' : 'musico') : undefined,
            instrument: newMusicianStatus ? (isGirl ? 'Órgão Eletrônico' : att.instrument || 'Instrumento') : undefined,
          }
        : att
    );

    let updatedMusicians = [...currentRecord.musicians];
    if (newMusicianStatus) {
      const exists = updatedMusicians.some((m) => m.name.toLowerCase() === attendee.name.toLowerCase());
      if (!exists) {
        updatedMusicians.push({
          id: 'mus-' + Date.now(),
          name: attendee.name,
          role: isGirl ? 'organista' : 'musico',
          instrument: isGirl ? 'Órgão Eletrônico' : 'Violino',
          present: attendee.present,
        });
      }
    } else {
      updatedMusicians = updatedMusicians.filter((m) => m.name.toLowerCase() !== attendee.name.toLowerCase());
    }

    onUpdateRecord(currentRecord.id, {
      attendees: updatedAttendees,
      musicians: updatedMusicians,
    });
  };

  const handleDeleteAttendee = (attendeeId: string) => {
    const attendee = currentRecord.attendees.find((a) => a.id === attendeeId);
    const updatedAttendees = currentRecord.attendees.filter((a) => a.id !== attendeeId);
    const updatedMusicians = attendee
      ? currentRecord.musicians.filter((m) => m.name.toLowerCase() !== attendee.name.toLowerCase())
      : currentRecord.musicians;

    onUpdateRecord(currentRecord.id, {
      attendees: updatedAttendees,
      musicians: updatedMusicians,
    });
  };

  const handleAddAttendee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAttName.trim()) return;

    const newId = 'att-' + Date.now();
    const isGirl = newAttGender === 'menina';

    const newAttendeeItem: RJMAttendee = {
      id: newId,
      name: newAttName.trim(),
      gender: newAttGender,
      category: isGirl ? 'menina' : 'menino',
      present: true,
      recitedGroup: newAttRecitedGroup,
      recitedIndividual: newAttRecitedIndividual,
      recited: newAttRecitedGroup || newAttRecitedIndividual,
      recitativeType:
        newAttRecitedGroup && newAttRecitedIndividual
          ? 'conjunto'
          : newAttRecitedGroup
          ? 'conjunto'
          : newAttRecitedIndividual
          ? 'individual'
          : 'nenhum',
      isMusician: newAttIsMusician,
      musicianRole: newAttIsMusician ? (isGirl ? 'organista' : 'musico') : undefined,
      instrument: newAttIsMusician ? (isGirl ? 'Órgão Eletrônico' : 'Instrumento') : undefined,
      recitativeThemeOrText: newAttRecitativeTheme.trim(),
    };

    let updatedMusicians = [...currentRecord.musicians];
    if (newAttIsMusician) {
      updatedMusicians.push({
        id: 'mus-' + Date.now(),
        name: newAttName.trim(),
        role: isGirl ? 'organista' : 'musico',
        instrument: isGirl ? 'Órgão Eletrônico' : 'Violino',
        present: true,
      });
    }

    onUpdateRecord(currentRecord.id, {
      attendees: [...currentRecord.attendees, newAttendeeItem],
      musicians: updatedMusicians,
    });

    setNewAttName('');
    setNewAttRecitativeTheme('');
    setNewAttRecitedGroup(true);
    setNewAttRecitedIndividual(false);
    setNewAttIsMusician(false);
  };

  const handleAddMusician = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMusName.trim()) return;

    const newMus: RJMMusician = {
      id: 'mus-' + Date.now(),
      name: newMusName.trim(),
      role: newMusRole,
      instrument: newMusInstrument.trim(),
      present: true,
    };

    onUpdateRecord(currentRecord.id, {
      musicians: [...currentRecord.musicians, newMus],
    });

    setNewMusName('');
  };

  const handleToggleMusicianPresence = (musicianId: string) => {
    const updatedMusicians = currentRecord.musicians.map((m) =>
      m.id === musicianId ? { ...m, present: !m.present } : m
    );
    onUpdateRecord(currentRecord.id, { musicians: updatedMusicians });
  };

  const handleDeleteMusician = (musicianId: string) => {
    const updatedMusicians = currentRecord.musicians.filter((m) => m.id !== musicianId);
    onUpdateRecord(currentRecord.id, { musicians: updatedMusicians });
  };

  // Filter attendees list
  const filteredAttendees = currentRecord.attendees.filter((att) => {
    const matchesSearch = att.name.toLowerCase().includes(searchAttendee.toLowerCase());
    if (!matchesSearch) return false;

    const isBoy = att.gender === 'menino' || att.category === 'menino' || att.category === 'jovem_rapaz';
    const isGirl = att.gender === 'menina' || att.category === 'menina' || att.category === 'jovem_moca';

    if (attendeeFilter === 'meninos') return isBoy;
    if (attendeeFilter === 'meninas') return isGirl;
    if (attendeeFilter === 'musicos') return att.isMusician;
    return true;
  });

  const totalAttendees = currentRecord.attendees.length;
  const presentAttendees = currentRecord.attendees.filter((a) => a.present).length;
  const presentMusicians = currentRecord.musicians.filter((m) => m.present && m.role !== 'organista').length;
  const organistsCount = currentRecord.musicians.filter((m) => m.present && m.role === 'organista').length;

  return (
    <div className="space-y-6">
      {/* Top Return Bar & Meeting Selector */}
      <div className="bg-white border border-[#E6E6DA] rounded-2xl p-3.5 sm:p-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          onClick={onBackToHistory}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#F2F2EB] hover:bg-[#5A5A40] text-[#2C2C24] hover:text-white rounded-xl text-xs font-bold transition-all shadow-2xs self-start"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>← Voltar ao Histórico</span>
        </button>

        {/* Meeting Navigation (Prev / Selector / Next) */}
        <div className="flex items-center gap-1.5 self-stretch sm:self-auto justify-between sm:justify-end">
          <button
            disabled={!prevMeeting}
            onClick={() => prevMeeting && onSelectMeeting(prevMeeting.id)}
            className={`p-1.5 rounded-xl border border-[#E6E6DA] text-xs flex items-center gap-1 transition-all ${
              prevMeeting
                ? 'bg-white hover:bg-[#FAF9F5] text-[#2C2C24]'
                : 'opacity-40 cursor-not-allowed text-[#A8A89A]'
            }`}
            title={prevMeeting ? `Reunião anterior (${prevMeeting.date})` : 'Sem reunião anterior'}
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden md:inline text-[11px]">Anterior</span>
          </button>

          <select
            value={currentRecord.id}
            onChange={(e) => onSelectMeeting(e.target.value)}
            className="text-xs py-1.5 px-2.5 rounded-xl border border-[#E6E6DA] bg-[#FDFCF8] font-semibold text-[#2C2C24] max-w-[220px] sm:max-w-xs truncate"
          >
            {allRecords.map((rec) => {
              const d = new Date(rec.date + 'T00:00:00').toLocaleDateString('pt-BR', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
              });
              return (
                <option key={rec.id} value={rec.id}>
                  {d} - {rec.congregation} ({rec.leaderOrCooperator})
                </option>
              );
            })}
          </select>

          <button
            disabled={!nextMeeting}
            onClick={() => nextMeeting && onSelectMeeting(nextMeeting.id)}
            className={`p-1.5 rounded-xl border border-[#E6E6DA] text-xs flex items-center gap-1 transition-all ${
              nextMeeting
                ? 'bg-white hover:bg-[#FAF9F5] text-[#2C2C24]'
                : 'opacity-40 cursor-not-allowed text-[#A8A89A]'
            }`}
            title={nextMeeting ? `Próxima reunião (${nextMeeting.date})` : 'Sem próxima reunião'}
          >
            <span className="hidden md:inline text-[11px]">Próxima</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Detail Container */}
      <div className="bg-white rounded-3xl border border-[#E6E6DA] p-6 sm:p-8 shadow-sm space-y-6">
        {/* Header: Date, Congregation, Cooperador */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#F2F2EB]">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold uppercase tracking-wider bg-[#3A3A28] text-[#E6D488] px-2.5 py-0.5 rounded-md">
                {new Date(currentRecord.date + 'T00:00:00').toLocaleDateString('pt-BR', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </span>
              <span className="text-xs font-semibold text-[#707050]">
                {currentRecord.congregation}
              </span>
            </div>

            <h3 className="text-2xl font-serif font-bold text-[#2C2C24]">
              Acompanhamento da Reunião de Jovens e Menores
            </h3>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#707050] pt-1">
              <span>
                <strong className="text-[#2C2C24]">Presidência / Cooperador:</strong> {currentRecord.leaderOrCooperator}
              </span>
              {currentRecord.hymnsSung && (
                <span>
                  <strong className="text-[#2C2C24]">Hinos Cantados:</strong> {currentRecord.hymnsSung}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-start">
            <button
              onClick={() => setActiveSubTab('ata_resumo')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF9F5] hover:bg-[#F2F2EB] text-[#5A5A40] text-xs font-semibold rounded-xl border border-[#E6E6DA] transition-colors"
              title="Visualizar Ata Resumo"
            >
              <FileText className="w-3.5 h-3.5 text-[#5A5A40]" />
              <span>Ver Ata Resumo</span>
            </button>

            <button
              onClick={() => {
                if (window.confirm('Tem certeza que deseja excluir esta reunião?')) {
                  onDeleteRecord(currentRecord.id);
                  onBackToHistory();
                }
              }}
              className="p-2 text-[#8C8C70] hover:text-[#A34343] hover:bg-[#FAF0F0] rounded-xl transition-colors text-xs font-medium border border-[#E6E6DA]"
              title="Excluir reunião"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Palavra do Dia, Assunto & Hinos */}
        <div className="bg-[#FAF9F5] border border-[#E6E6DA] rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#5A5A40]" />
              <h4 className="font-serif italic font-bold text-base text-[#2C2C24]">
                Palavra, Assunto e Hinos
              </h4>
            </div>
            <button
              onClick={() => setIsEditingWordAndSubject(!isEditingWordAndSubject)}
              className="inline-flex items-center gap-1 text-xs text-[#5A5A40] hover:text-[#2C2C24] font-medium bg-white px-2.5 py-1 rounded-lg border border-[#E6E6DA]"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{isEditingWordAndSubject ? 'Cancelar' : 'Editar Informações'}</span>
            </button>
          </div>

          {isEditingWordAndSubject ? (
            <div className="bg-white p-4 rounded-xl border border-[#8E8E68] space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                    Palavra do Dia (Texto Bíblico)
                  </label>
                  <input
                    type="text"
                    value={editWordOfTheDay}
                    onChange={(e) => setEditWordOfTheDay(e.target.value)}
                    placeholder="Ex: 1 Samuel 3:1-10"
                    className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] bg-[#FDFCF8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                    Assunto do Dia (Tema da Exortação)
                  </label>
                  <input
                    type="text"
                    value={editSubjectOfTheDay}
                    onChange={(e) => setEditSubjectOfTheDay(e.target.value)}
                    placeholder="Ex: A obediência à voz do Senhor"
                    className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] bg-[#FDFCF8]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                    Hinos Cantados
                  </label>
                  <input
                    type="text"
                    value={editHymnsSung}
                    onChange={(e) => setEditHymnsSung(e.target.value)}
                    placeholder="Ex: Hinos 15, 230, 412"
                    className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] bg-[#FDFCF8]"
                  />
                </div>
              </div>
              <div className="flex justify-end pt-1">
                <button
                  onClick={handleSaveWordAndSubject}
                  className="px-4 py-2 bg-[#5A5A40] text-white text-xs font-semibold rounded-lg flex items-center gap-1 hover:bg-[#4A4A35]"
                >
                  <Check className="w-3.5 h-3.5 text-[#E6D488]" />
                  Salvar Informações
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-white rounded-xl border border-[#E6E6DA]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#5A5A40] flex items-center gap-1 mb-1">
                  <BookOpen className="w-3 h-3 text-[#8E8E68]" />
                  Palavra do Dia
                </span>
                <p className="text-sm font-semibold text-[#2C2C24]">
                  {currentRecord.wordOfTheDay || (
                    <span className="text-[#8C8C70] font-normal italic">
                      Não informada
                    </span>
                  )}
                </p>
              </div>

              <div className="p-3.5 bg-white rounded-xl border border-[#E6E6DA]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#5A5A40] flex items-center gap-1 mb-1">
                  <Scroll className="w-3 h-3 text-[#8E8E68]" />
                  Assunto do Dia
                </span>
                <p className="text-sm font-semibold text-[#2C2C24]">
                  {currentRecord.subjectOfTheDay || (
                    <span className="text-[#8C8C70] font-normal italic">
                      Não informado
                    </span>
                  )}
                </p>
              </div>

              <div className="p-3.5 bg-white rounded-xl border border-[#E6E6DA]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#5A5A40] flex items-center gap-1 mb-1">
                  <Music className="w-3 h-3 text-[#8E8E68]" />
                  Hinos Cantados
                </span>
                <p className="text-sm font-semibold text-[#2C2C24]">
                  {currentRecord.hymnsSung || (
                    <span className="text-[#8C8C70] font-normal italic">
                      Não informados
                    </span>
                  )}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Recitativos Breakdown */}
        <div className="bg-[#FAF9F5] border border-[#E6E6DA] rounded-2xl p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#8E8E68]" />
              <h4 className="font-serif italic font-bold text-base text-[#2C2C24]">
                Recitativos do Dia
              </h4>
            </div>
            <button
              onClick={() => setIsEditingRecitativeCounts(!isEditingRecitativeCounts)}
              className="inline-flex items-center gap-1 text-xs text-[#5A5A40] hover:text-[#2C2C24] font-medium bg-white px-2.5 py-1 rounded-lg border border-[#E6E6DA]"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{isEditingRecitativeCounts ? 'Cancelar Ajuste' : 'Ajustar Valores'}</span>
            </button>
          </div>

          {isEditingRecitativeCounts ? (
            <div className="bg-white p-4 rounded-xl border border-[#8E8E68] space-y-4">
              <p className="text-xs text-[#707050]">
                Ajuste manualmente os números de recitativos caso queira lançar totais avulsos:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#FDFCF8] p-3 rounded-xl border border-[#E6E6DA] space-y-2">
                  <span className="text-xs font-bold text-[#5A5A40] uppercase tracking-wider block">
                    👥 Recitativos em Conjunto
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] text-[#707050]">Meninos:</label>
                      <input
                        type="number"
                        min={0}
                        value={editGroupBoys}
                        onChange={(e) => setEditGroupBoys(parseInt(e.target.value) || 0)}
                        className="w-full text-xs p-1.5 rounded-lg border border-[#E6E6DA] font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#707050]">Meninas:</label>
                      <input
                        type="number"
                        min={0}
                        value={editGroupGirls}
                        onChange={(e) => setEditGroupGirls(parseInt(e.target.value) || 0)}
                        className="w-full text-xs p-1.5 rounded-lg border border-[#E6E6DA] font-bold"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-[#FDFCF8] p-3 rounded-xl border border-[#E6E6DA] space-y-2">
                  <span className="text-xs font-bold text-[#5A5A40] uppercase tracking-wider block">
                    👤 Recitativos Individuais
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] text-[#707050]">Meninos:</label>
                      <input
                        type="number"
                        min={0}
                        value={editIndivBoys}
                        onChange={(e) => setEditIndivBoys(parseInt(e.target.value) || 0)}
                        className="w-full text-xs p-1.5 rounded-lg border border-[#E6E6DA] font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#707050]">Meninas:</label>
                      <input
                        type="number"
                        min={0}
                        value={editIndivGirls}
                        onChange={(e) => setEditIndivGirls(parseInt(e.target.value) || 0)}
                        className="w-full text-xs p-1.5 rounded-lg border border-[#E6E6DA] font-bold"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-[#F2F2EB]">
                <button
                  onClick={() => setIsEditingRecitativeCounts(false)}
                  className="px-3 py-1.5 text-xs text-[#707050] bg-[#F2F2EB] rounded-lg"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSaveCustomRecitatives}
                  className="px-4 py-1.5 text-xs font-semibold text-white bg-[#5A5A40] hover:bg-[#4A4A35] rounded-lg flex items-center gap-1.5"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Salvar Ajustes</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Conjunto */}
              <div className="bg-white p-4 rounded-2xl border border-[#E6E6DA] shadow-2xs space-y-2">
                <span className="text-[11px] font-bold text-[#4A4A35] uppercase tracking-wider flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#8E8E68]" />
                  Recitativos em Conjunto
                </span>
                <div className="flex items-baseline justify-between pt-1">
                  <div className="space-y-0.5 text-xs text-[#5A5A40]">
                    <div>meninos = <strong className="text-[#2C2C24] font-sans">{breakdown.groupBoys}</strong></div>
                    <div>meninas = <strong className="text-[#2C2C24] font-sans">{breakdown.groupGirls}</strong></div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-[#707050] font-semibold uppercase block">
                      total conjunto
                    </span>
                    <span className="text-2xl font-bold font-serif text-[#2C2C24]">
                      {breakdown.groupTotal}
                    </span>
                  </div>
                </div>
              </div>

              {/* Individual */}
              <div className="bg-white p-4 rounded-2xl border border-[#E6E6DA] shadow-2xs space-y-2">
                <span className="text-[11px] font-bold text-[#4A4A35] uppercase tracking-wider flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#8E8E68]" />
                  Recitativos Individuais
                </span>
                <div className="flex items-baseline justify-between pt-1">
                  <div className="space-y-0.5 text-xs text-[#5A5A40]">
                    <div>meninos = <strong className="text-[#2C2C24] font-sans">{breakdown.individualBoys}</strong></div>
                    <div>meninas = <strong className="text-[#2C2C24] font-sans">{breakdown.individualGirls}</strong></div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-[#707050] font-semibold uppercase block">
                      total individual
                    </span>
                    <span className="text-2xl font-bold font-serif text-[#2C2C24]">
                      {breakdown.individualTotal}
                    </span>
                  </div>
                </div>
              </div>

              {/* Total */}
              <div className="bg-[#3A3A28] text-white p-4 rounded-2xl border border-[#2C2C1E] shadow-2xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#E6D488] uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#E6D488]" />
                    Recitativos Totais
                  </span>
                  <span className="text-[10px] text-[#D8D8C8]">(Geral)</span>
                </div>
                <div className="flex items-baseline justify-between pt-1">
                  <div className="text-[11px] text-[#D8D8C8] space-y-0.5">
                    <div>Meninos = <strong>{breakdown.groupBoys + breakdown.individualBoys}</strong></div>
                    <div>Meninas = <strong>{breakdown.groupGirls + breakdown.individualGirls}</strong></div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-[#A8C490] font-semibold uppercase block">
                      soma total
                    </span>
                    <span className="text-3xl font-bold font-serif text-[#FDFCF8]">
                      {breakdown.totalRecitatives}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Attendance & Orchestra Summary Counters */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="bg-[#F2F4F7] border border-[#D6DEE7] p-3.5 rounded-2xl">
            <span className="text-[11px] font-bold text-[#334A5E] uppercase tracking-wider block">
              Jovens & Crianças
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-bold text-[#1E2D3A] font-serif">
                {presentAttendees}
              </span>
              <span className="text-xs text-[#526D82]">de {totalAttendees} na lista</span>
            </div>
          </div>

          <div className="bg-[#F0F5EE] border border-[#D1E2CD] p-3.5 rounded-2xl">
            <span className="text-[11px] font-bold text-[#2E542B] uppercase tracking-wider block">
              Músicos Presentes
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-bold text-[#1C361A] font-serif">
                {presentMusicians}
              </span>
              <span className="text-xs text-[#4A7347]">músicos</span>
            </div>
          </div>

          <div className="bg-[#F7F2F8] border border-[#E5DAE8] p-3.5 rounded-2xl col-span-2 sm:col-span-1">
            <span className="text-[11px] font-bold text-[#55385E] uppercase tracking-wider block">
              Organistas
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-bold text-[#351E3D] font-serif">
                {organistsCount}
              </span>
              <span className="text-xs text-[#6F4E7A]">no órgão</span>
            </div>
          </div>
        </div>

        {/* Sub-Navigation Tabs */}
        <div className="flex items-center gap-1 border-b border-[#E6E6DA] overflow-x-auto">
          <button
            onClick={() => setActiveSubTab('recitativos_presenca')}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold border-b-2 whitespace-nowrap transition-all ${
              activeSubTab === 'recitativos_presenca'
                ? 'border-[#5A5A40] text-[#2C2C24] bg-[#F2F2EB]'
                : 'border-transparent text-[#707050] hover:text-[#2C2C24]'
            }`}
          >
            <UserCheck className="w-4 h-4 text-[#5A5A40]" />
            <span>Presença & Recitativos ({presentAttendees})</span>
          </button>
          <button
            onClick={() => setActiveSubTab('orquestra')}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold border-b-2 whitespace-nowrap transition-all ${
              activeSubTab === 'orquestra'
                ? 'border-[#5A5A40] text-[#2C2C24] bg-[#F2F2EB]'
                : 'border-transparent text-[#707050] hover:text-[#2C2C24]'
            }`}
          >
            <Music className="w-4 h-4 text-[#5A5A40]" />
            <span>Músicos & Organistas ({presentMusicians + organistsCount})</span>
          </button>
          <button
            onClick={() => setActiveSubTab('avisos')}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold border-b-2 whitespace-nowrap transition-all ${
              activeSubTab === 'avisos'
                ? 'border-[#5A5A40] text-[#2C2C24] bg-[#F2F2EB]'
                : 'border-transparent text-[#707050] hover:text-[#2C2C24]'
            }`}
          >
            <MessageSquare className="w-4 h-4 text-[#5A5A40]" />
            <span>Avisos & Hinos</span>
          </button>
          <button
            onClick={() => setActiveSubTab('ata_resumo')}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold border-b-2 whitespace-nowrap transition-all ${
              activeSubTab === 'ata_resumo'
                ? 'border-[#5A5A40] text-[#2C2C24] bg-[#F2F2EB]'
                : 'border-transparent text-[#707050] hover:text-[#2C2C24]'
            }`}
          >
            <FileText className="w-4 h-4 text-[#5A5A40]" />
            <span>Ata & Resumo Oficial</span>
          </button>
        </div>

        {/* SubTab 1: Recitativos & Chamada de Presença */}
        {activeSubTab === 'recitativos_presenca' && (
          <div className="space-y-4">
            {/* Quick Add Attendee Form */}
            <form
              onSubmit={handleAddAttendee}
              className="bg-[#FDFCF8] p-4 rounded-2xl border border-[#E6E6DA] space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#2C2C24] uppercase tracking-wider flex items-center gap-1.5">
                  <UserPlus className="w-3.5 h-3.5 text-[#5A5A40]" />
                  Adicionar Participante nesta Reunião
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
                <div className="sm:col-span-4">
                  <input
                    type="text"
                    required
                    placeholder="Nome do participante..."
                    value={newAttName}
                    onChange={(e) => setNewAttName(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] bg-white"
                  />
                </div>

                {/* Gender Selector: Menino ou Menina */}
                <div className="sm:col-span-3 flex items-center bg-white p-1 rounded-xl border border-[#E6E6DA]">
                  <button
                    type="button"
                    onClick={() => setNewAttGender('menino')}
                    className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-1 ${
                      newAttGender === 'menino'
                        ? 'bg-[#5A5A40] text-white font-semibold shadow-xs'
                        : 'text-[#707050]'
                    }`}
                  >
                    <span>👦 Menino</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setNewAttGender('menina');
                      setNewAttIsMusician(false);
                    }}
                    className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-1 ${
                      newAttGender === 'menina'
                        ? 'bg-[#7A3F33] text-white font-semibold shadow-xs'
                        : 'text-[#707050]'
                    }`}
                  >
                    <span>👧 Menina</span>
                  </button>
                </div>

                {/* Recitativos Selector: Conjunto and/or Individual */}
                <div className="sm:col-span-3 flex items-center gap-1.5 bg-white p-1 rounded-xl border border-[#E6E6DA]">
                  <button
                    type="button"
                    onClick={() => setNewAttRecitedGroup(!newAttRecitedGroup)}
                    className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-medium transition-all flex items-center justify-center gap-1 ${
                      newAttRecitedGroup
                        ? 'bg-[#5A5A40] text-white font-semibold shadow-2xs'
                        : 'bg-[#F5F5EC] text-[#707050]'
                    }`}
                  >
                    <span>👥 Conjunto</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setNewAttRecitedIndividual(!newAttRecitedIndividual)}
                    className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-medium transition-all flex items-center justify-center gap-1 ${
                      newAttRecitedIndividual
                        ? 'bg-[#3A3A28] text-[#E6D488] font-semibold shadow-2xs'
                        : 'bg-[#F5F5EC] text-[#707050]'
                    }`}
                  >
                    <span>👤 Individual</span>
                  </button>
                </div>

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="w-full py-2.5 px-3 bg-[#5A5A40] hover:bg-[#4A4A35] text-white text-xs font-semibold rounded-xl transition-colors shadow-xs"
                  >
                    + Inserir
                  </button>
                </div>
              </div>

              {/* Musician Option (Músico for boys, Organista for girls) & Theme */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 items-center">
                {newAttGender === 'menino' ? (
                  <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-xl border border-[#E6E6DA]">
                    <label className="inline-flex items-center gap-2 text-xs font-medium text-[#2C2C24] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newAttIsMusician}
                        onChange={(e) => setNewAttIsMusician(e.target.checked)}
                        className="rounded border-[#8E8E68] text-[#5A5A40] w-4 h-4"
                      />
                      <Music className="w-3.5 h-3.5 text-[#5A5A40]" />
                      <span>É Músico da congregação?</span>
                    </label>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-xl border border-[#E6E6DA]">
                    <label className="inline-flex items-center gap-2 text-xs font-medium text-[#2C2C24] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newAttIsMusician}
                        onChange={(e) => setNewAttIsMusician(e.target.checked)}
                        className="rounded border-[#8E8E68] text-[#5A5A40] w-4 h-4"
                      />
                      <Music className="w-3.5 h-3.5 text-[#7A3F33]" />
                      <span>É Músico (Organista)?</span>
                    </label>
                  </div>
                )}

                <input
                  type="text"
                  placeholder="Tema / Versículo do Recitativo (opcional)..."
                  value={newAttRecitativeTheme}
                  onChange={(e) => setNewAttRecitativeTheme(e.target.value)}
                  className="w-full text-xs p-2 rounded-xl border border-[#E6E6DA] bg-white"
                />
              </div>
            </form>

            {/* Filter & Search Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex items-center gap-1 bg-[#F2F2EB] p-1 rounded-xl overflow-x-auto">
                <button
                  onClick={() => setAttendeeFilter('todos')}
                  className={`text-xs px-2.5 py-1 rounded-lg font-medium whitespace-nowrap ${
                    attendeeFilter === 'todos' ? 'bg-white shadow-xs text-[#2C2C24] font-semibold' : 'text-[#707050]'
                  }`}
                >
                  Todos ({totalAttendees})
                </button>
                <button
                  onClick={() => setAttendeeFilter('meninos')}
                  className={`text-xs px-2.5 py-1 rounded-lg font-medium whitespace-nowrap ${
                    attendeeFilter === 'meninos' ? 'bg-white shadow-xs text-[#2C2C24] font-semibold' : 'text-[#707050]'
                  }`}
                >
                  👦 Meninos
                </button>
                <button
                  onClick={() => setAttendeeFilter('meninas')}
                  className={`text-xs px-2.5 py-1 rounded-lg font-medium whitespace-nowrap ${
                    attendeeFilter === 'meninas' ? 'bg-white shadow-xs text-[#2C2C24] font-semibold' : 'text-[#707050]'
                  }`}
                >
                  👧 Meninas
                </button>
                <button
                  onClick={() => setAttendeeFilter('musicos')}
                  className={`text-xs px-2.5 py-1 rounded-lg font-medium whitespace-nowrap ${
                    attendeeFilter === 'musicos' ? 'bg-white shadow-xs text-[#2C2C24] font-semibold' : 'text-[#707050]'
                  }`}
                >
                  🎵 Músicos & Org.
                </button>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleSetAllPresence(true)}
                    className="text-[11px] px-2.5 py-1 bg-white hover:bg-[#F2F2EB] text-[#3D6638] font-semibold rounded-lg border border-[#E6E6DA] whitespace-nowrap shadow-2xs"
                    title="Marcar todos como presentes"
                  >
                    ✓ Todos Presentes
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSetAllPresence(false)}
                    className="text-[11px] px-2.5 py-1 bg-white hover:bg-[#F2F2EB] text-[#8C8C70] font-medium rounded-lg border border-[#E6E6DA] whitespace-nowrap shadow-2xs"
                    title="Desmarcar todas as presenças"
                  >
                    Desmarcar Todos
                  </button>
                </div>

                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[#8C8C70] absolute left-2.5 top-2.5" />
                  <input
                    type="text"
                    placeholder="Buscar..."
                    value={searchAttendee}
                    onChange={(e) => setSearchAttendee(e.target.value)}
                    className="text-xs py-1.5 pl-8 pr-2.5 rounded-xl border border-[#E6E6DA] w-full sm:w-36 bg-[#FDFCF8]"
                  />
                </div>
              </div>
            </div>

            {/* Interactive Table of Attendees */}
            <div className="border border-[#E6E6DA] rounded-2xl overflow-hidden shadow-2xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F9F9F4] border-b border-[#E6E6DA] text-[#5A5A40] font-semibold">
                    <tr>
                      <th className="py-2.5 px-3">Presença</th>
                      <th className="py-2.5 px-3">Nome do Participante</th>
                      <th className="py-2.5 px-3">Gênero</th>
                      <th className="py-2.5 px-3">Recitativo (Conjunto / Individual)</th>
                      <th className="py-2.5 px-3">Músico?</th>
                      <th className="py-2.5 px-3">Tema / Versículo</th>
                      <th className="py-2.5 px-3 text-right">Ação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F2F2EB]">
                    {filteredAttendees.map((att) => {
                      const isBoy = att.gender === 'menino' || att.category === 'menino' || att.category === 'jovem_rapaz';
                      const isGroup =
                        att.recitedGroup !== undefined
                          ? att.recitedGroup
                          : att.recitativeType === 'conjunto' ||
                            (!att.recitativeType && att.recited && (att.gender === 'menino' || att.category === 'menino' || att.gender === 'menina' || att.category === 'menina'));

                      const isIndiv =
                        att.recitedIndividual !== undefined
                          ? att.recitedIndividual
                          : att.recitativeType === 'individual' ||
                            (!att.recitativeType && att.recited && (att.category === 'jovem_rapaz' || att.category === 'jovem_moca'));

                      return (
                        <tr
                          key={att.id}
                          className={`hover:bg-[#F9F9F4] transition-colors ${
                            att.present ? 'bg-white' : 'bg-[#FAFAF7] text-[#8C8C70]'
                          }`}
                        >
                          <td className="py-2.5 px-3">
                            <button
                              onClick={() => handleTogglePresence(att.id)}
                              className="text-[#8C8C70] hover:text-[#3D6638] transition-colors flex items-center gap-1.5"
                            >
                              {att.present ? (
                                <CheckCircle2 className="w-4 h-4 text-[#3D6638]" />
                              ) : (
                                <Circle className="w-4 h-4 text-[#C8C8B8]" />
                              )}
                              <span className="text-[11px] font-medium">
                                {att.present ? 'Presente' : 'Ausente'}
                              </span>
                            </button>
                          </td>

                          <td className="py-2.5 px-3 font-semibold text-[#2C2C24]">
                            {att.name}
                          </td>

                          <td className="py-2.5 px-3">
                            <span
                              className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                                isBoy
                                  ? 'bg-[#EBF2FA] text-[#2C5282] border-[#CBDDF0]'
                                  : 'bg-[#FAEDF2] text-[#8C3A5A] border-[#F2D0DF]'
                              }`}
                            >
                              <span>{isBoy ? '👦 Menino' : '👧 Menina'}</span>
                            </span>
                          </td>

                          {/* Recitative Selector */}
                          <td className="py-2.5 px-3">
                            <div className="inline-flex items-center gap-1 p-0.5 bg-[#FAF9F5] border border-[#E6E6DA] rounded-lg">
                              <button
                                type="button"
                                onClick={() => handleToggleAttendeeGroup(att.id)}
                                className={`px-2 py-0.5 rounded-md text-[10px] font-semibold transition-all ${
                                  isGroup
                                    ? 'bg-[#5A5A40] text-white shadow-2xs'
                                    : 'text-[#8C8C70] hover:text-[#2C2C24]'
                                }`}
                              >
                                👥 Conjunto {isGroup ? '✓' : ''}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleToggleAttendeeIndividual(att.id)}
                                className={`px-2 py-0.5 rounded-md text-[10px] font-semibold transition-all ${
                                  isIndiv
                                    ? 'bg-[#3A3A28] text-[#E6D488] shadow-2xs'
                                    : 'text-[#8C8C70] hover:text-[#2C2C24]'
                                }`}
                              >
                                👤 Individual {isIndiv ? '✓' : ''}
                              </button>
                            </div>
                          </td>

                          {/* Musician Toggle: Músico for boys, Organista for girls */}
                          <td className="py-2.5 px-3">
                            <button
                              onClick={() => handleToggleAttendeeMusician(att.id)}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold border transition-all ${
                                att.isMusician
                                  ? isBoy
                                    ? 'bg-[#F2EDF7] text-[#55385E] border-[#DCD0E6]'
                                    : 'bg-[#F7F2F8] text-[#55385E] border-[#E5DAE8]'
                                  : 'bg-[#F5F5EC] text-[#8C8C70] border-[#E6E6DA] hover:text-[#2C2C24]'
                              }`}
                            >
                              <Music className="w-3 h-3" />
                              <span>{att.isMusician ? (isBoy ? 'Sim (Músico)' : 'Sim (Organista)') : 'Não'}</span>
                            </button>
                          </td>

                          <td className="py-2.5 px-3 text-[#707050] italic">
                            {att.recitativeThemeOrText || '-'}
                          </td>

                          <td className="py-2.5 px-3 text-right">
                            <button
                              onClick={() => handleDeleteAttendee(att.id)}
                              className="text-[#8C8C70] hover:text-[#A34343] p-1 rounded-lg transition-colors"
                              title="Remover participante"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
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
        )}

        {/* SubTab 2: Músicos & Organistas */}
        {activeSubTab === 'orquestra' && (
          <div className="space-y-4">
            <form
              onSubmit={handleAddMusician}
              className="bg-[#FDFCF8] p-4 rounded-2xl border border-[#E6E6DA] space-y-3"
            >
              <span className="text-xs font-bold text-[#2C2C24] uppercase tracking-wider flex items-center gap-1.5">
                <Music className="w-3.5 h-3.5 text-[#5A5A40]" />
                Registrar Músico / Organista na Orquestra
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
                <div className="sm:col-span-4">
                  <input
                    type="text"
                    required
                    placeholder="Nome do irmão/irmã..."
                    value={newMusName}
                    onChange={(e) => setNewMusName(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] bg-white"
                  />
                </div>
                <div className="sm:col-span-3">
                  <select
                    value={newMusRole}
                    onChange={(e) => setNewMusRole(e.target.value as RJMMusicianRole)}
                    className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] bg-white"
                  >
                    <option value="musico">Músico</option>
                    <option value="organista">Organista</option>
                    <option value="encarregado">Encarregado</option>
                    <option value="instrutor">Instrutor</option>
                    <option value="examinadora">Examinadora</option>
                  </select>
                </div>
                <div className="sm:col-span-3">
                  <input
                    type="text"
                    placeholder="Instrumento (ex: Violino)..."
                    value={newMusInstrument}
                    onChange={(e) => setNewMusInstrument(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] bg-white"
                  />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="w-full py-2.5 px-3 bg-[#5A5A40] hover:bg-[#4A4A35] text-white text-xs font-semibold rounded-xl shadow-xs"
                  >
                    + Adicionar
                  </button>
                </div>
              </div>
            </form>

            {/* Musicians Table */}
            <div className="border border-[#E6E6DA] rounded-2xl overflow-hidden shadow-2xs">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F9F9F4] border-b border-[#E6E6DA] text-[#5A5A40] font-semibold">
                  <tr>
                    <th className="py-2.5 px-3">Presença</th>
                    <th className="py-2.5 px-3">Nome</th>
                    <th className="py-2.5 px-3">Cargo / Função</th>
                    <th className="py-2.5 px-3">Instrumento</th>
                    <th className="py-2.5 px-3 text-right">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2F2EB]">
                  {currentRecord.musicians.map((mus) => (
                    <tr
                      key={mus.id}
                      className={`hover:bg-[#F9F9F4] transition-colors ${
                        mus.present ? 'bg-white' : 'bg-[#FAFAF7] text-[#8C8C70]'
                      }`}
                    >
                      <td className="py-2.5 px-3">
                        <button
                          onClick={() => handleToggleMusicianPresence(mus.id)}
                          className="text-[#8C8C70] hover:text-[#3D6638] transition-colors flex items-center gap-1.5"
                        >
                          {mus.present ? (
                            <CheckCircle2 className="w-4 h-4 text-[#3D6638]" />
                          ) : (
                            <Circle className="w-4 h-4 text-[#C8C8B8]" />
                          )}
                          <span className="text-[11px] font-medium">
                            {mus.present ? 'Presente' : 'Faltou'}
                          </span>
                        </button>
                      </td>

                      <td className="py-2.5 px-3 font-semibold text-[#2C2C24]">
                        {mus.name}
                      </td>

                      <td className="py-2.5 px-3">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-md border capitalize ${
                            mus.role === 'organista'
                              ? 'bg-[#F9F0F4] text-[#6E354D] border-[#E8C8D6]'
                              : mus.role === 'encarregado'
                              ? 'bg-[#F8F5E6] text-[#63551E] border-[#E5DCA8]'
                              : 'bg-[#F7F2F8] text-[#55385E] border-[#E5DAE8]'
                          }`}
                        >
                          {mus.role}
                        </span>
                      </td>

                      <td className="py-2.5 px-3 text-[#707050]">
                        {mus.instrument}
                      </td>

                      <td className="py-2.5 px-3 text-right">
                        <button
                          onClick={() => handleDeleteMusician(mus.id)}
                          className="text-[#8C8C70] hover:text-[#A34343] p-1 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SubTab 3: Avisos e Observações */}
        {activeSubTab === 'avisos' && (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-[#2C2C24]">
                Observações, Ocorrências e Avisos da Reunião de Jovens e Menores:
              </label>
              <textarea
                rows={6}
                value={currentRecord.notesAndAnnouncements}
                onChange={(e) => onUpdateRecord(currentRecord.id, { notesAndAnnouncements: e.target.value })}
                placeholder="Registre os avisos dados à congregação, datas de próximos ensaios ou reuniões da mocidade, pedidos de oração..."
                className="w-full text-xs sm:text-sm p-3.5 rounded-2xl border border-[#E6E6DA] bg-[#FDFCF8] leading-relaxed font-sans"
              />
            </div>
          </div>
        )}

        {/* SubTab 4: Ata & Resumo Oficial CCB */}
        {activeSubTab === 'ata_resumo' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FDFCF8] p-4 rounded-2xl border border-[#E6E6DA]">
              <div>
                <h4 className="font-serif italic font-bold text-base text-[#2C2C24]">
                  Ficha Resumo & Ata da Reunião de Jovens e Menores
                </h4>
                <p className="text-xs text-[#707050]">
                  Documento consolidado pronto para arquivo, leitura ou envio ao ministério.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    const text = `CONGREGAÇÃO CRISTÃ NO BRASIL
REUNIÃO DE JOVENS E MENORES (RJM)
Data: ${currentRecord.date}
Congregação: ${currentRecord.congregation}
Presidência/Cooperador: ${currentRecord.leaderOrCooperator}
Hinos Cantados: ${currentRecord.hymnsSung || 'Não informados'}
Palavra do Dia: ${currentRecord.wordOfTheDay || 'Não informada'}
Assunto: ${currentRecord.subjectOfTheDay || 'Não informado'}

--- RECITATIVOS ---
• Conjunto Meninos: ${breakdown.groupBoys}
• Conjunto Meninas: ${breakdown.groupGirls}
• Subtotal Conjunto: ${breakdown.groupTotal}
• Individual Rapazes/Meninos: ${breakdown.individualBoys}
• Individual Moças/Meninas: ${breakdown.individualGirls}
• Subtotal Individual: ${breakdown.individualTotal}
>> TOTAL DE RECITATIVOS: ${breakdown.totalRecitatives}

--- PRESENÇAS E ORQUESTRA ---
• Crianças & Jovens Presentes: ${presentAttendees} de ${totalAttendees}
• Músicos na Orquestra: ${presentMusicians}
• Organistas: ${organistsCount}

--- AVISOS / OBSERVAÇÕES ---
${currentRecord.notesAndAnnouncements || 'Nenhuma observação registrada.'}`;
                    navigator.clipboard.writeText(text);
                    setCopiedSummary(true);
                    setTimeout(() => setCopiedSummary(false), 2500);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-[#FAF9F5] text-[#2C2C24] text-xs font-semibold rounded-xl border border-[#E6E6DA] transition-all shadow-2xs"
                >
                  {copiedSummary ? (
                    <>
                      <BookmarkCheck className="w-4 h-4 text-[#3D6638]" />
                      <span className="text-[#3D6638]">Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#5A5A40]" />
                      <span>Copiar Resumo</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#5A5A40] hover:bg-[#4A4A35] text-white text-xs font-semibold rounded-xl shadow-xs transition-colors"
                >
                  <Printer className="w-4 h-4 text-[#E6D488]" />
                  <span>Imprimir Ata</span>
                </button>
              </div>
            </div>

            {/* Printable Document Sheet Card */}
            <div className="bg-white border-2 border-[#D8D8C8] rounded-2xl p-6 sm:p-8 space-y-6 font-serif shadow-xs">
              <div className="text-center border-b border-[#E6E6DA] pb-4 space-y-1">
                <span className="text-xs uppercase tracking-widest font-sans font-bold text-[#5A5A40] block">
                  CONGREGAÇÃO CRISTÃ NO BRASIL
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#2C2C24] italic">
                  Ata da Reunião de Jovens e Menores
                </h3>
                <p className="text-xs font-sans text-[#707050]">
                  {currentRecord.congregation} — {new Date(currentRecord.date + 'T00:00:00').toLocaleDateString('pt-BR', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
              </div>

              {/* Grid of Formal Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-xs">
                <div className="p-3 bg-[#FAF9F5] rounded-xl border border-[#E6E6DA] space-y-1">
                  <span className="text-[10px] uppercase font-bold text-[#707050] block">Presidência / Cooperador</span>
                  <p className="font-semibold text-sm text-[#2C2C24]">{currentRecord.leaderOrCooperator}</p>
                </div>

                <div className="p-3 bg-[#FAF9F5] rounded-xl border border-[#E6E6DA] space-y-1">
                  <span className="text-[10px] uppercase font-bold text-[#707050] block">Hinos Cantados</span>
                  <p className="font-semibold text-sm text-[#2C2C24]">{currentRecord.hymnsSung || '-'}</p>
                </div>

                <div className="p-3 bg-[#FAF9F5] rounded-xl border border-[#E6E6DA] space-y-1">
                  <span className="text-[10px] uppercase font-bold text-[#707050] block">Palavra do Dia</span>
                  <p className="font-semibold text-sm text-[#2C2C24]">{currentRecord.wordOfTheDay || '-'}</p>
                </div>

                <div className="p-3 bg-[#FAF9F5] rounded-xl border border-[#E6E6DA] space-y-1">
                  <span className="text-[10px] uppercase font-bold text-[#707050] block">Assunto da Exortação</span>
                  <p className="font-semibold text-sm text-[#2C2C24]">{currentRecord.subjectOfTheDay || '-'}</p>
                </div>
              </div>

              {/* Table of Recitatives Official CCB Breakdown */}
              <div className="border border-[#D8D8C8] rounded-xl overflow-hidden font-sans">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#5A5A40] text-white font-semibold">
                    <tr>
                      <th className="py-2.5 px-4">Modalidade de Recitativo</th>
                      <th className="py-2.5 px-4 text-center">Meninos</th>
                      <th className="py-2.5 px-4 text-center">Meninas</th>
                      <th className="py-2.5 px-4 text-right">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6E6DA] bg-[#FDFCF8]">
                    <tr>
                      <td className="py-2.5 px-4 font-semibold text-[#2C2C24]">👥 Em Conjunto</td>
                      <td className="py-2.5 px-4 text-center">{breakdown.groupBoys}</td>
                      <td className="py-2.5 px-4 text-center">{breakdown.groupGirls}</td>
                      <td className="py-2.5 px-4 text-right font-bold text-[#2C2C24]">{breakdown.groupTotal}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-semibold text-[#2C2C24]">👤 Individual</td>
                      <td className="py-2.5 px-4 text-center">{breakdown.individualBoys}</td>
                      <td className="py-2.5 px-4 text-center">{breakdown.individualGirls}</td>
                      <td className="py-2.5 px-4 text-right font-bold text-[#2C2C24]">{breakdown.individualTotal}</td>
                    </tr>
                    <tr className="bg-[#F2F2EB] font-bold text-sm text-[#2C2C24]">
                      <td className="py-3 px-4">✨ TOTAL GERAL DE RECITATIVOS</td>
                      <td className="py-3 px-4 text-center">{breakdown.groupBoys + breakdown.individualBoys}</td>
                      <td className="py-3 px-4 text-center">{breakdown.groupGirls + breakdown.individualGirls}</td>
                      <td className="py-3 px-4 text-right text-base text-[#5A5A40]">{breakdown.totalRecitatives}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Attendance & Orchestra Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-sans text-xs">
                <div className="p-3 bg-[#FDFCF8] rounded-xl border border-[#E6E6DA] text-center">
                  <span className="text-[10px] uppercase font-bold text-[#707050] block">Crianças & Jovens Presentes</span>
                  <span className="text-xl font-bold text-[#2C2C24]">{presentAttendees}</span>
                  <span className="text-[11px] text-[#707050] block">de {totalAttendees} matriculados</span>
                </div>
                <div className="p-3 bg-[#FDFCF8] rounded-xl border border-[#E6E6DA] text-center">
                  <span className="text-[10px] uppercase font-bold text-[#707050] block">Orquestra (Músicos)</span>
                  <span className="text-xl font-bold text-[#2C2C24]">{presentMusicians}</span>
                  <span className="text-[11px] text-[#707050] block">irmãos tocando</span>
                </div>
                <div className="p-3 bg-[#FDFCF8] rounded-xl border border-[#E6E6DA] text-center">
                  <span className="text-[10px] uppercase font-bold text-[#707050] block">Organistas</span>
                  <span className="text-xl font-bold text-[#2C2C24]">{organistsCount}</span>
                  <span className="text-[11px] text-[#707050] block">irmãs no órgão</span>
                </div>
              </div>

              {/* Notes */}
              {currentRecord.notesAndAnnouncements && (
                <div className="p-4 bg-[#FAF9F5] rounded-xl border border-[#E6E6DA] font-sans space-y-1">
                  <span className="text-[11px] uppercase font-bold text-[#5A5A40] block">Observações e Avisos</span>
                  <p className="text-xs text-[#2C2C24] whitespace-pre-wrap leading-relaxed">
                    {currentRecord.notesAndAnnouncements}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
