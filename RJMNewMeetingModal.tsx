import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Users,
  X,
  Calendar,
  Layers,
  User,
  Music,
  Trash2,
  BookOpen,
  Scroll,
  Check,
  UserCheck,
  UserX,
  Sparkles,
  Plus,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RJMAttendee, RJMGender, RJMMusician, RJMRecord } from '../types';

export interface NewMeetingParticipantForm {
  id: string;
  rosterId?: string;
  name: string;
  gender: RJMGender;
  present: boolean;
  recitedGroup: boolean;
  recitedIndividual: boolean;
  isMusician: boolean;
  instrument?: string;
  recitativeThemeOrText: string;
}

interface RJMNewMeetingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (newRecord: Omit<RJMRecord, 'id'>) => void;
}

export const RJMNewMeetingModal: React.FC<RJMNewMeetingModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const { rjmRoster, addRJMRosterMember } = useApp();

  const [formState, setFormState] = useState({
    date: new Date().toISOString().split('T')[0],
    congregation: 'Congregação Central',
    leaderOrCooperator: 'Irmão Cooperador',
    hymnsSung: 'Hinos 15, 234, 400',
    wordOfTheDay: '',
    subjectOfTheDay: '',
    notesAndAnnouncements: '',
  });

  const [participants, setParticipants] = useState<NewMeetingParticipantForm[]>([]);

  // Input states for adding new / extra participant directly in the modal
  const [newName, setNewName] = useState('');
  const [newGender, setNewGender] = useState<RJMGender>('menino');
  const [newRecitedGroup, setNewRecitedGroup] = useState(true);
  const [newRecitedIndividual, setNewRecitedIndividual] = useState(false);
  const [newIsMusician, setNewIsMusician] = useState(false);
  const [newInstrument, setNewInstrument] = useState('');
  const [newRecitativeTheme, setNewRecitativeTheme] = useState('');
  const [saveToRosterAlso, setSaveToRosterAlso] = useState(true);

  // When modal opens, initialize participants automatically from rjmRoster
  useEffect(() => {
    if (isOpen) {
      if (rjmRoster && rjmRoster.length > 0) {
        const imported = rjmRoster.map((m) => ({
          id: 'mp-' + m.id + '-' + Math.random().toString(36).substring(2, 6),
          rosterId: m.id,
          name: m.name,
          gender: m.gender,
          present: true, // Imported pre-filled and ready for 1-click toggling
          recitedGroup: m.defaultRecitedGroup,
          recitedIndividual: m.defaultRecitedIndividual,
          isMusician: m.isMusician,
          instrument: m.instrument || (m.isMusician ? (m.gender === 'menina' ? 'Órgão Eletrônico' : 'Violino') : undefined),
          recitativeThemeOrText: m.defaultThemeOrVerse || '',
        }));
        setParticipants(imported);
      } else {
        setParticipants([]);
      }
    }
  }, [isOpen, rjmRoster]);

  if (!isOpen) return null;

  // Toggle Single Presence
  const handleTogglePresence = (id: string) => {
    setParticipants((prev) =>
      prev.map((p) => (p.id === id ? { ...p, present: !p.present } : p))
    );
  };

  // Bulk Actions
  const handleMarkAllPresent = () => {
    setParticipants((prev) => prev.map((p) => ({ ...p, present: true })));
  };

  const handleMarkAllAbsent = () => {
    setParticipants((prev) => prev.map((p) => ({ ...p, present: false })));
  };

  const handleToggleGroup = (id: string) => {
    setParticipants((prev) =>
      prev.map((p) => (p.id === id ? { ...p, recitedGroup: !p.recitedGroup } : p))
    );
  };

  const handleToggleIndividual = (id: string) => {
    setParticipants((prev) =>
      prev.map((p) => (p.id === id ? { ...p, recitedIndividual: !p.recitedIndividual } : p))
    );
  };

  const handleToggleMusician = (id: string) => {
    setParticipants((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isMusician: !p.isMusician } : p))
    );
  };

  const handleDeleteParticipant = (id: string) => {
    setParticipants((prev) => prev.filter((p) => p.id !== id));
  };

  const handleAddExtraParticipant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const trimmedName = newName.trim();
    const finalInstrument = newIsMusician
      ? newInstrument.trim() || (newGender === 'menina' ? 'Órgão Eletrônico' : 'Violino')
      : undefined;

    const newPart: NewMeetingParticipantForm = {
      id: 'mp-' + Date.now() + '-' + Math.random().toString(36).substring(2, 5),
      name: trimmedName,
      gender: newGender,
      present: true,
      recitedGroup: newRecitedGroup,
      recitedIndividual: newRecitedIndividual,
      isMusician: newIsMusician,
      instrument: finalInstrument,
      recitativeThemeOrText: newRecitativeTheme.trim(),
    };

    setParticipants((prev) => [...prev, newPart]);

    // If checked, also register to persistent roster
    if (saveToRosterAlso) {
      addRJMRosterMember({
        name: trimmedName,
        gender: newGender,
        defaultRecitedGroup: newRecitedGroup,
        defaultRecitedIndividual: newRecitedIndividual,
        isMusician: newIsMusician,
        musicianRole: newIsMusician ? (newGender === 'menina' ? 'organista' : 'musico') : undefined,
        instrument: finalInstrument,
        defaultThemeOrVerse: newRecitativeTheme.trim(),
        category: newGender === 'menino' ? 'menino' : 'menina',
        active: true,
      });
    }

    // Reset inputs
    setNewName('');
    setNewRecitativeTheme('');
    setNewInstrument('');
    setNewRecitedGroup(true);
    setNewRecitedIndividual(false);
    setNewIsMusician(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Map participants to RJMAttendee[]
    const attendees: RJMAttendee[] = participants.map((p) => ({
      id: 'att-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
      name: p.name,
      gender: p.gender,
      category: p.gender === 'menino' ? 'menino' : 'menina',
      present: p.present,
      recitedGroup: p.present ? p.recitedGroup : false,
      recitedIndividual: p.present ? p.recitedIndividual : false,
      recited: p.present && (p.recitedGroup || p.recitedIndividual),
      recitativeType:
        !p.present
          ? 'nenhum'
          : p.recitedGroup && p.recitedIndividual
          ? 'conjunto'
          : p.recitedGroup
          ? 'conjunto'
          : p.recitedIndividual
          ? 'individual'
          : 'nenhum',
      isMusician: p.isMusician,
      musicianRole: p.isMusician ? (p.gender === 'menina' ? 'organista' : 'musico') : undefined,
      instrument: p.isMusician ? (p.instrument || (p.gender === 'menina' ? 'Órgão Eletrônico' : 'Violino')) : undefined,
      recitativeThemeOrText: p.recitativeThemeOrText,
    }));

    // Auto generate musicians from participants flagged as musicians who are present
    const musicians: RJMMusician[] = participants
      .filter((p) => p.isMusician)
      .map((p) => ({
        id: 'mus-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
        name: p.name,
        role: p.gender === 'menina' ? 'organista' : 'musico',
        instrument: p.instrument || (p.gender === 'menina' ? 'Órgão Eletrônico' : 'Violino'),
        present: p.present,
      }));

    // Calculate totals based ONLY on PRESENT attendees
    const presentParticipants = participants.filter((p) => p.present);
    const groupBoysCount = presentParticipants.filter((p) => p.gender === 'menino' && p.recitedGroup).length;
    const groupGirlsCount = presentParticipants.filter((p) => p.gender === 'menina' && p.recitedGroup).length;
    const indivBoysCount = presentParticipants.filter((p) => p.gender === 'menino' && p.recitedIndividual).length;
    const indivGirlsCount = presentParticipants.filter((p) => p.gender === 'menina' && p.recitedIndividual).length;

    const totalRecitatives = groupBoysCount + groupGirlsCount + indivBoysCount + indivGirlsCount;

    onSubmit({
      date: formState.date,
      congregation: formState.congregation,
      leaderOrCooperator: formState.leaderOrCooperator,
      wordOfTheDay: formState.wordOfTheDay,
      subjectOfTheDay: formState.subjectOfTheDay,
      notesAndAnnouncements: formState.notesAndAnnouncements,
      hymnsSung: formState.hymnsSung,
      recitativesCount: totalRecitatives,
      customRecitatives: {
        groupBoys: groupBoysCount,
        groupGirls: groupGirlsCount,
        individualBoys: indivBoysCount,
        individualGirls: indivGirlsCount,
      },
      attendees,
      musicians,
    });

    onClose();
  };

  // Live modal counts
  const presentCount = participants.filter((p) => p.present).length;
  const liveGroupBoys = participants.filter((p) => p.present && p.gender === 'menino' && p.recitedGroup).length;
  const liveGroupGirls = participants.filter((p) => p.present && p.gender === 'menina' && p.recitedGroup).length;
  const liveIndivBoys = participants.filter((p) => p.present && p.gender === 'menino' && p.recitedIndividual).length;
  const liveIndivGirls = participants.filter((p) => p.present && p.gender === 'menina' && p.recitedIndividual).length;
  const liveTotalRecitatives = liveGroupBoys + liveGroupGirls + liveIndivBoys + liveIndivGirls;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#2C2C24]/60 backdrop-blur-xs">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-3xl shadow-2xl border border-[#E6E6DA] w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#F2F2EB] bg-[#FDFCF8]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#F5F5EC] text-[#5A5A40] flex items-center justify-center border border-[#E6E6DA] shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif italic font-bold text-[#2C2C24] text-lg sm:text-xl">
                Iniciar Nova Reunião RJM
              </h3>
              <p className="text-xs text-[#707050]">
                Todos os participantes fixos foram pré-importados abaixo. Marque apenas a presença e ajuste os recitativos do dia.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#8C8C70] hover:text-[#2C2C24] rounded-xl hover:bg-[#F2F2EB] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-6 overflow-y-auto flex-1">
          {/* 1. Basic Meeting Information */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#5A5A40] flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              1. Dados Gerais da Reunião
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                  Data da Reunião *
                </label>
                <input
                  type="date"
                  required
                  value={formState.date}
                  onChange={(e) => setFormState({ ...formState, date: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] bg-[#FDFCF8] outline-none focus:ring-1 focus:ring-[#5A5A40]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                  Congregação *
                </label>
                <input
                  type="text"
                  required
                  value={formState.congregation}
                  onChange={(e) => setFormState({ ...formState, congregation: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] bg-[#FDFCF8] outline-none focus:ring-1 focus:ring-[#5A5A40]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                  Irmão Cooperador *
                </label>
                <input
                  type="text"
                  required
                  value={formState.leaderOrCooperator}
                  onChange={(e) => setFormState({ ...formState, leaderOrCooperator: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] bg-[#FDFCF8] outline-none focus:ring-1 focus:ring-[#5A5A40]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                  Hinos Cantados
                </label>
                <input
                  type="text"
                  placeholder="Ex: Hinos 15, 234, 400"
                  value={formState.hymnsSung}
                  onChange={(e) => setFormState({ ...formState, hymnsSung: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] bg-[#FDFCF8] outline-none focus:ring-1 focus:ring-[#5A5A40]"
                />
              </div>
            </div>
          </div>

          {/* 2. Palavra do Dia & Assunto do Dia */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#5A5A40] flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              2. Palavra Bíblica & Assunto do Dia
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                  Palavra do Dia (Texto Bíblico Lido)
                </label>
                <input
                  type="text"
                  placeholder="Ex: 1 Samuel 3:1-10 ou Salmo 119:9"
                  value={formState.wordOfTheDay}
                  onChange={(e) => setFormState({ ...formState, wordOfTheDay: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] bg-[#FDFCF8] outline-none focus:ring-1 focus:ring-[#5A5A40]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                  Assunto do Dia (Tema da Exortação)
                </label>
                <input
                  type="text"
                  placeholder="Ex: A obediência à voz do Senhor na juventude"
                  value={formState.subjectOfTheDay}
                  onChange={(e) => setFormState({ ...formState, subjectOfTheDay: e.target.value })}
                  className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] bg-[#FDFCF8] outline-none focus:ring-1 focus:ring-[#5A5A40]"
                />
              </div>
            </div>
          </div>

          {/* 3. Participantes Importados & Chamada de Presença */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#F2F2EB] pb-2">
              <div className="flex items-center gap-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#5A5A40] flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  3. Participantes Importados & Chamada de Presença
                </h4>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EBF3F8] text-[#1E5270] border border-[#BCD8E8]">
                  <Sparkles className="w-2.5 h-2.5 text-[#D4AF37]" />
                  {participants.length} pré-carregados
                </span>
              </div>

              {/* Bulk presence buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleMarkAllPresent}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-[#E8F5E9] text-[#2E7D32] hover:bg-[#C8E6C9] rounded-lg border border-[#A5D6A7] transition-colors"
                >
                  <Check className="w-3 h-3" />
                  <span>Todos Presentes</span>
                </button>
                <button
                  type="button"
                  onClick={handleMarkAllAbsent}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-[#F5F5EC] text-[#707050] hover:bg-[#EBEBE0] rounded-lg border border-[#E0E0D0] transition-colors"
                >
                  <X className="w-3 h-3" />
                  <span>Todos Ausentes</span>
                </button>
              </div>
            </div>

            {/* List of Pre-filled Participants with Instant Presence Toggle */}
            {participants.length === 0 ? (
              <div className="text-center py-6 bg-[#FAF9F5] rounded-2xl border border-[#E6E6DA] text-xs text-[#707050]">
                Nenhum participante no cadastro. Você pode cadastrar na aba de participantes ou adicionar abaixo.
              </div>
            ) : (
              <div className="border border-[#E6E6DA] rounded-2xl overflow-hidden shadow-2xs max-h-72 overflow-y-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F9F9F4] border-b border-[#E6E6DA] text-[#5A5A40] font-semibold sticky top-0 z-10">
                    <tr>
                      <th className="py-2.5 px-3">Presença</th>
                      <th className="py-2.5 px-3">Nome do Participante</th>
                      <th className="py-2.5 px-3">Gênero</th>
                      <th className="py-2.5 px-3">Recitativo do Dia</th>
                      <th className="py-2.5 px-3">Música</th>
                      <th className="py-2.5 px-3">Tema / Versículo</th>
                      <th className="py-2.5 px-3 text-right">Ação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F2F2EB]">
                    {participants.map((p) => {
                      const isBoy = p.gender === 'menino';
                      return (
                        <tr
                          key={p.id}
                          className={`transition-colors ${
                            p.present
                              ? 'bg-white hover:bg-[#FAF9F5]'
                              : 'bg-[#F9F9F5]/70 opacity-60 hover:opacity-100 hover:bg-[#F2F2EB]'
                          }`}
                        >
                          {/* Presence Button */}
                          <td className="py-2 px-3 whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => handleTogglePresence(p.id)}
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all shadow-2xs ${
                                p.present
                                  ? 'bg-[#2E7D32] hover:bg-[#1B5E20] text-white'
                                  : 'bg-[#E0E0D0] hover:bg-[#D0D0C0] text-[#5A5A40]'
                              }`}
                            >
                              {p.present ? (
                                <>
                                  <UserCheck className="w-3.5 h-3.5" />
                                  <span>Presente</span>
                                </>
                              ) : (
                                <>
                                  <UserX className="w-3.5 h-3.5" />
                                  <span>Ausente</span>
                                </>
                              )}
                            </button>
                          </td>

                          {/* Name */}
                          <td className="py-2 px-3 font-semibold text-[#2C2C24] whitespace-nowrap">
                            {p.name}
                          </td>

                          {/* Gender */}
                          <td className="py-2 px-3 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                                isBoy
                                  ? 'bg-[#EBF2FA] text-[#2C5282] border-[#CBDDF0]'
                                  : 'bg-[#FAEDF2] text-[#8C3A5A] border-[#F2D0DF]'
                              }`}
                            >
                              {isBoy ? '👦 Menino' : '👧 Menina'}
                            </span>
                          </td>

                          {/* Recitativos */}
                          <td className="py-2 px-3 whitespace-nowrap">
                            <div className="inline-flex items-center gap-1 p-0.5 bg-[#FAF9F5] border border-[#E6E6DA] rounded-lg">
                              <button
                                type="button"
                                disabled={!p.present}
                                onClick={() => handleToggleGroup(p.id)}
                                className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-all ${
                                  p.recitedGroup && p.present
                                    ? 'bg-[#5A5A40] text-white shadow-2xs'
                                    : 'text-[#8C8C70] hover:text-[#2C2C24]'
                                }`}
                              >
                                👥 Conjunto {p.recitedGroup && p.present ? '✓' : ''}
                              </button>
                              <button
                                type="button"
                                disabled={!p.present}
                                onClick={() => handleToggleIndividual(p.id)}
                                className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-all ${
                                  p.recitedIndividual && p.present
                                    ? 'bg-[#3A3A28] text-[#E6D488] shadow-2xs'
                                    : 'text-[#8C8C70] hover:text-[#2C2C24]'
                                }`}
                              >
                                👤 Indiv. {p.recitedIndividual && p.present ? '✓' : ''}
                              </button>
                            </div>
                          </td>

                          {/* Musician Status */}
                          <td className="py-2 px-3 whitespace-nowrap">
                            <button
                              type="button"
                              disabled={!p.present}
                              onClick={() => handleToggleMusician(p.id)}
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border transition-colors ${
                                p.isMusician
                                  ? isBoy
                                    ? 'bg-[#FAF0DA] text-[#7A622A] border-[#ECD9A8]'
                                    : 'bg-[#FCEAEF] text-[#912D45] border-[#F2C5D1]'
                                  : 'bg-[#F5F5EC] text-[#8C8C70] border-[#E6E6DA]'
                              }`}
                            >
                              <Music className="w-3 h-3" />
                              <span>
                                {p.isMusician
                                  ? isBoy
                                    ? `Músico (${p.instrument || 'Violino'})`
                                    : `Organista (${p.instrument || 'Órgão'})`
                                  : 'Não'}
                              </span>
                            </button>
                          </td>

                          {/* Verse / Theme */}
                          <td className="py-2 px-3">
                            <input
                              type="text"
                              value={p.recitativeThemeOrText}
                              disabled={!p.present}
                              placeholder="Texto do dia..."
                              onChange={(e) => {
                                const val = e.target.value;
                                setParticipants((prev) =>
                                  prev.map((item) =>
                                    item.id === p.id ? { ...item, recitativeThemeOrText: val } : item
                                  )
                                );
                              }}
                              className="w-32 sm:w-44 text-[11px] px-2 py-0.5 bg-white border border-[#E0E0D0] rounded-md outline-none"
                            />
                          </td>

                          {/* Delete from this meeting */}
                          <td className="py-2 px-3 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => handleDeleteParticipant(p.id)}
                              className="text-[#8C8C70] hover:text-[#A34343] p-1"
                              title="Remover apenas desta reunião"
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
            )}

            {/* Quick Add Extra / Visitor Box */}
            <div className="bg-[#FAF9F5] p-3.5 rounded-2xl border border-[#E6E6DA] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#5A5A40] flex items-center gap-1">
                  <Plus className="w-3.5 h-3.5" />
                  Adicionar Convidado / Participante Extra nesta reunião
                </span>
                <label className="flex items-center gap-1.5 text-[11px] text-[#707050] font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={saveToRosterAlso}
                    onChange={(e) => setSaveToRosterAlso(e.target.checked)}
                    className="rounded text-[#5A5A40]"
                  />
                  <span>Salvar também no Cadastro Geral Permanente</span>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                <div className="sm:col-span-4">
                  <input
                    type="text"
                    placeholder="Nome do convidado / participante..."
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full text-xs p-2 rounded-xl border border-[#E6E6DA] bg-white outline-none"
                  />
                </div>

                {/* Gender */}
                <div className="sm:col-span-3 flex items-center bg-white p-1 rounded-xl border border-[#E6E6DA]">
                  <button
                    type="button"
                    onClick={() => setNewGender('menino')}
                    className={`flex-1 py-1 px-1.5 rounded-lg text-xs font-medium transition-colors ${
                      newGender === 'menino'
                        ? 'bg-[#5A5A40] text-white font-semibold'
                        : 'text-[#707050]'
                    }`}
                  >
                    👦 Menino
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setNewGender('menina');
                      setNewIsMusician(false);
                    }}
                    className={`flex-1 py-1 px-1.5 rounded-lg text-xs font-medium transition-colors ${
                      newGender === 'menina'
                        ? 'bg-[#7A3F33] text-white font-semibold'
                        : 'text-[#707050]'
                    }`}
                  >
                    👧 Menina
                  </button>
                </div>

                {/* Recitative toggles */}
                <div className="sm:col-span-3 flex items-center gap-1 bg-white p-1 rounded-xl border border-[#E6E6DA]">
                  <button
                    type="button"
                    onClick={() => setNewRecitedGroup(!newRecitedGroup)}
                    className={`flex-1 py-1 px-1 rounded-lg text-[11px] font-medium transition-all ${
                      newRecitedGroup
                        ? 'bg-[#5A5A40] text-white font-semibold'
                        : 'bg-[#F5F5EC] text-[#707050]'
                    }`}
                  >
                    👥 Conjunto
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewRecitedIndividual(!newRecitedIndividual)}
                    className={`flex-1 py-1 px-1 rounded-lg text-[11px] font-medium transition-all ${
                      newRecitedIndividual
                        ? 'bg-[#3A3A28] text-[#E6D488] font-semibold'
                        : 'bg-[#F5F5EC] text-[#707050]'
                    }`}
                  >
                    👤 Indiv.
                  </button>
                </div>

                <div className="sm:col-span-2">
                  <button
                    type="button"
                    onClick={handleAddExtraParticipant}
                    className="w-full py-2 px-2.5 bg-[#5A5A40] hover:bg-[#4A4A35] text-white text-xs font-semibold rounded-xl"
                  >
                    + Adicionar
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 4. Notes & Announcements */}
          <div>
            <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
              Avisos da Reunião e Observações
            </label>
            <textarea
              rows={2}
              placeholder="Próximos ensaios, pedidos de oração e comunicados..."
              value={formState.notesAndAnnouncements}
              onChange={(e) => setFormState({ ...formState, notesAndAnnouncements: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-[#E6E6DA] bg-[#FDFCF8] outline-none focus:ring-1 focus:ring-[#5A5A40]"
            />
          </div>

          {/* Live Summary Bar */}
          <div className="bg-[#FAF9F5] p-3.5 rounded-2xl border border-[#E6E6DA] flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-[#2C2C24]">
                👥 Presentes: <strong className="text-[#2E7D32]">{presentCount}</strong> / {participants.length}
              </span>
              <span className="text-[#8C8C70]">|</span>
              <span className="font-semibold text-[#2C2C24]">
                📖 Recitativos: <strong className="text-[#5A5A40]">{liveTotalRecitatives}</strong>
              </span>
              <span className="text-[#707050] text-[11px] hidden sm:inline">
                (👥 Conjunto: {liveGroupBoys}m, {liveGroupGirls}f | 👤 Individual: {liveIndivBoys}m, {liveIndivGirls}f)
              </span>
            </div>

            <div className="text-[11px] text-[#707050]">
              * Os recitativos são calculados apenas para os presentes.
            </div>
          </div>

          {/* Modal Footer */}
          <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#F2F2EB]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-[#707050] hover:text-[#2C2C24] bg-[#F2F2EB] rounded-xl transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 text-xs font-semibold text-white bg-[#5A5A40] hover:bg-[#4A4A35] rounded-xl shadow-md transition-all flex items-center gap-1.5"
            >
              <Check className="w-4 h-4 text-[#E6D488]" />
              <span>Salvar e Iniciar Reunião</span>
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
