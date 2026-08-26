import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users,
  UserPlus,
  Search,
  Music,
  Trash2,
  Edit2,
  Check,
  X,
  Sparkles,
  BookOpen,
  Filter,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Award,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RJMRosterMember, RJMGender, RJMMusicianRole } from '../types';

export const RJMRosterManager: React.FC = () => {
  const { rjmRoster, addRJMRosterMember, updateRJMRosterMember, deleteRJMRosterMember } = useApp();

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [filterGender, setFilterGender] = useState<'all' | 'menino' | 'menina' | 'musico'>('all');

  // Form state for creating a new member (simple: Name, Gender, isMusician)
  const [name, setName] = useState('');
  const [gender, setGender] = useState<RJMGender>('menino');
  const [isMusician, setIsMusician] = useState(false);

  // Editing state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editGender, setEditGender] = useState<RJMGender>('menino');
  const [editIsMusician, setEditIsMusician] = useState(false);

  // Stats calculation
  const totalRegistered = rjmRoster.length;
  const totalBoys = rjmRoster.filter((m) => m.gender === 'menino').length;
  const totalGirls = rjmRoster.filter((m) => m.gender === 'menina').length;
  const totalMusicians = rjmRoster.filter((m) => m.isMusician && m.gender === 'menino').length;
  const totalOrganists = rjmRoster.filter((m) => m.isMusician && m.gender === 'menina').length;

  // Filtered List
  const filteredRoster = useMemo(() => {
    return rjmRoster.filter((member) => {
      const q = searchQuery.toLowerCase();
      const matchSearch = member.name.toLowerCase().includes(q);

      if (!matchSearch) return false;

      // Filter
      if (filterGender === 'menino') return member.gender === 'menino';
      if (filterGender === 'menina') return member.gender === 'menina';
      if (filterGender === 'musico') return member.isMusician;

      return true;
    });
  }, [rjmRoster, searchQuery, filterGender]);

  // Handle Add Submit
  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const musicianRole: RJMMusicianRole | undefined = isMusician
      ? gender === 'menina'
        ? 'organista'
        : 'musico'
      : undefined;

    addRJMRosterMember({
      name: name.trim(),
      gender,
      defaultRecitedGroup: true,
      defaultRecitedIndividual: false,
      isMusician,
      musicianRole,
      category: gender === 'menino' ? 'menino' : 'menina',
      active: true,
    });

    // Reset Form
    setName('');
    setIsMusician(false);
  };

  // Start Editing
  const startEdit = (member: RJMRosterMember) => {
    setEditingId(member.id);
    setEditName(member.name);
    setEditGender(member.gender);
    setEditIsMusician(member.isMusician);
  };

  // Save Edit
  const saveEdit = (id: string) => {
    if (!editName.trim()) return;

    const musicianRole: RJMMusicianRole | undefined = editIsMusician
      ? editGender === 'menina'
        ? 'organista'
        : 'musico'
      : undefined;

    updateRJMRosterMember(id, {
      name: editName.trim(),
      gender: editGender,
      isMusician: editIsMusician,
      musicianRole,
      category: editGender === 'menino' ? 'menino' : 'menina',
    });

    setEditingId(null);
  };

  return (
    <div id="rjm-roster-manager" className="space-y-6">
      {/* Header & Explanation Card */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-xs border border-[#E6E6DA]">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-[#F2F2EB] pb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#F5F5EC] text-[#5A5A40] flex items-center justify-center border border-[#E6E6DA] shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif italic font-bold text-[#2C2C24] text-lg sm:text-xl">
                Cadastro Geral de Participantes da RJM
              </h3>
              <p className="text-xs text-[#707050]">
                Cadastre aqui a lista fixa de crianças, jovens, músicos e organistas. Ao criar qualquer Nova Reunião, todos os participantes serão automaticamente importados pré-preenchidos para você apenas selecionar se estão presentes ou não.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-[#FAF9F5] px-3.5 py-2 rounded-2xl border border-[#EBEBE0] text-xs font-semibold text-[#5A5A40]">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>Importação Automática Ativa</span>
          </div>
        </div>

        {/* Quick Metric Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
          <div className="bg-[#FAF9F5] p-3.5 rounded-2xl border border-[#EBEBE0]">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8C8C70] block">
              Total Cadastrados
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-bold font-serif text-[#2C2C24]">{totalRegistered}</span>
              <span className="text-xs text-[#707050]">crianças e jovens</span>
            </div>
          </div>

          <div className="bg-[#FAF9F5] p-3.5 rounded-2xl border border-[#EBEBE0]">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#3B6E8C] block">
              👦 Meninos Cadastrados
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-bold font-serif text-[#2C2C24]">{totalBoys}</span>
              <span className="text-xs text-[#707050]">
                {totalMusicians > 0 ? `(${totalMusicians} músicos)` : ''}
              </span>
            </div>
          </div>

          <div className="bg-[#FAF9F5] p-3.5 rounded-2xl border border-[#EBEBE0]">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A45065] block">
              👧 Meninas Cadastradas
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-bold font-serif text-[#2C2C24]">{totalGirls}</span>
              <span className="text-xs text-[#707050]">
                {totalOrganists > 0 ? `(${totalOrganists} organistas)` : ''}
              </span>
            </div>
          </div>

          <div className="bg-[#FAF9F5] p-3.5 rounded-2xl border border-[#EBEBE0]">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7A622A] block">
              🎵 Músicos & Organistas
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-bold font-serif text-[#2C2C24]">{totalMusicians + totalOrganists}</span>
              <span className="text-xs text-[#707050]">
                {totalOrganists} org / {totalMusicians} mús
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Cadastro Form */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-xs border border-[#E6E6DA]">
        <div className="flex items-center gap-2 mb-4">
          <UserPlus className="w-4 h-4 text-[#5A5A40]" />
          <h4 className="text-sm font-serif font-bold text-[#2C2C24]">
            Adicionar Novo Participante ao Cadastro
          </h4>
        </div>

        <form onSubmit={handleAddSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-end">
            {/* Nome */}
            <div className="md:col-span-5">
              <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                Nome do Participante *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Gabriel Santos, Sofia Lima..."
                required
                className="w-full text-xs px-3 py-2 bg-[#FAF9F5] border border-[#E0E0D0] rounded-xl focus:ring-1 focus:ring-[#5A5A40] focus:border-[#5A5A40] outline-none"
              />
            </div>

            {/* Gênero */}
            <div className="md:col-span-3">
              <label className="block text-xs font-semibold text-[#2C2C24] mb-1">
                Gênero *
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setGender('menino')}
                  className={`py-2 px-2.5 rounded-xl text-xs font-medium border flex items-center justify-center gap-1.5 transition-all ${
                    gender === 'menino'
                      ? 'bg-[#EBF3F8] text-[#1E5270] border-[#BCD8E8] font-bold shadow-xs'
                      : 'bg-[#FAF9F5] text-[#707050] border-[#E0E0D0] hover:bg-[#F2F2EB]'
                  }`}
                >
                  <span>👦 Menino</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGender('menina')}
                  className={`py-2 px-2.5 rounded-xl text-xs font-medium border flex items-center justify-center gap-1.5 transition-all ${
                    gender === 'menina'
                      ? 'bg-[#FDF0F3] text-[#912D45] border-[#F2C5D1] font-bold shadow-xs'
                      : 'bg-[#FAF9F5] text-[#707050] border-[#E0E0D0] hover:bg-[#F2F2EB]'
                  }`}
                >
                  <span>👧 Menina</span>
                </button>
              </div>
            </div>

            {/* Opção Músico / Organista */}
            <div className="md:col-span-4 flex items-center gap-2">
              <div className="flex-1 bg-[#FAF9F5] p-2 rounded-xl border border-[#E0E0D0] flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-[#2C2C24] select-none">
                  <input
                    type="checkbox"
                    checked={isMusician}
                    onChange={(e) => setIsMusician(e.target.checked)}
                    className="w-4 h-4 rounded text-[#5A5A40] focus:ring-[#5A5A40]"
                  />
                  <span>
                    {gender === 'menina' ? (
                      <span className="text-[#912D45] font-semibold flex items-center gap-1">
                        🎹 É Organista
                      </span>
                    ) : (
                      <span className="text-[#1E5270] font-semibold flex items-center gap-1">
                        🎵 É Músico
                      </span>
                    )}
                  </span>
                </label>
              </div>

              {/* Botão de Enviar */}
              <button
                type="submit"
                className="py-2 px-4 bg-[#5A5A40] hover:bg-[#4A4A35] text-white text-xs font-semibold rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 shrink-0"
              >
                <UserPlus className="w-4 h-4 text-[#E6D488]" />
                <span>Salvar</span>
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Lista de Participantes Cadastrados */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-xs border border-[#E6E6DA] space-y-4">
        {/* Barra de Filtros & Busca */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-b border-[#F2F2EB] pb-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-3.5 h-3.5 text-[#8C8C70] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar participante por nome..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#FAF9F5] border border-[#E0E0D0] rounded-xl focus:ring-1 focus:ring-[#5A5A40] outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            <button
              onClick={() => setFilterGender('all')}
              className={`px-3 py-1.5 text-xs rounded-xl font-medium transition-all ${
                filterGender === 'all'
                  ? 'bg-[#5A5A40] text-white font-semibold'
                  : 'bg-[#FAF9F5] text-[#707050] hover:bg-[#F2F2EB]'
              }`}
            >
              Todos ({totalRegistered})
            </button>
            <button
              onClick={() => setFilterGender('menino')}
              className={`px-3 py-1.5 text-xs rounded-xl font-medium transition-all ${
                filterGender === 'menino'
                  ? 'bg-[#EBF3F8] text-[#1E5270] font-bold border border-[#BCD8E8]'
                  : 'bg-[#FAF9F5] text-[#707050] hover:bg-[#F2F2EB]'
              }`}
            >
              👦 Meninos ({totalBoys})
            </button>
            <button
              onClick={() => setFilterGender('menina')}
              className={`px-3 py-1.5 text-xs rounded-xl font-medium transition-all ${
                filterGender === 'menina'
                  ? 'bg-[#FDF0F3] text-[#912D45] font-bold border border-[#F2C5D1]'
                  : 'bg-[#FAF9F5] text-[#707050] hover:bg-[#F2F2EB]'
              }`}
            >
              👧 Meninas ({totalGirls})
            </button>
            <button
              onClick={() => setFilterGender('musico')}
              className={`px-3 py-1.5 text-xs rounded-xl font-medium transition-all ${
                filterGender === 'musico'
                  ? 'bg-[#FAF2DE] text-[#7A622A] font-bold border border-[#ECD9A8]'
                  : 'bg-[#FAF9F5] text-[#707050] hover:bg-[#F2F2EB]'
              }`}
            >
              🎵 Músicos ({totalMusicians + totalOrganists})
            </button>
          </div>
        </div>

        {/* Roster Items List */}
        {filteredRoster.length === 0 ? (
          <div className="text-center py-12 text-[#8C8C70] space-y-2">
            <Users className="w-10 h-10 mx-auto text-[#8C8C70]/40" />
            <p className="text-xs font-medium">Nenhum participante encontrado com os filtros selecionados.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredRoster.map((member) => {
              const isEditing = editingId === member.id;

              if (isEditing) {
                return (
                  <div
                    key={member.id}
                    className="p-4 rounded-2xl border-2 border-[#5A5A40] bg-[#FAF9F5] space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#5A5A40]">Editar Participante</span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => saveEdit(member.id)}
                          className="p-1.5 bg-[#5A5A40] text-white rounded-lg hover:bg-[#4A4A35]"
                          title="Salvar"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="p-1.5 bg-[#E6E6DA] text-[#5A5A40] rounded-lg hover:bg-[#D8D8C8]"
                          title="Cancelar"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-semibold text-[#5A5A40] block mb-0.5">Nome</label>
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full text-xs px-2.5 py-1.5 bg-white border border-[#D8D8C8] rounded-lg outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[10px] font-semibold text-[#5A5A40] block mb-0.5">Gênero</label>
                        <select
                          value={editGender}
                          onChange={(e) => setEditGender(e.target.value as RJMGender)}
                          className="w-full text-xs px-2 py-1.5 bg-white border border-[#D8D8C8] rounded-lg outline-none"
                        >
                          <option value="menino">👦 Menino</option>
                          <option value="menina">👧 Menina</option>
                        </select>
                      </div>

                      <div className="flex items-center pt-3">
                        <label className="flex items-center gap-2 text-xs font-semibold text-[#2C2C24] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={editIsMusician}
                            onChange={(e) => setEditIsMusician(e.target.checked)}
                            className="rounded text-[#5A5A40]"
                          />
                          <span>{editGender === 'menina' ? '🎹 Organista' : '🎵 Músico'}</span>
                        </label>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={member.id}
                  className={`p-3.5 rounded-2xl border transition-all hover:shadow-xs flex flex-col justify-between ${
                    member.gender === 'menina'
                      ? 'bg-[#FDFCFB] border-[#F2E0E6]'
                      : 'bg-[#FBFDFE] border-[#DEEBF2]'
                  }`}
                >
                  <div className="space-y-2">
                    {/* Top Row: Name and Actions */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${
                            member.gender === 'menina'
                              ? 'bg-[#FCEAEF] text-[#912D45]'
                              : 'bg-[#E5F1F8] text-[#1E5270]'
                          }`}
                        >
                          {member.gender === 'menina' ? '👧' : '👦'}
                        </div>
                        <div>
                          <h5 className="text-xs font-bold text-[#2C2C24] leading-tight">
                            {member.name}
                          </h5>
                          <span
                            className={`text-[10px] font-semibold uppercase tracking-wider ${
                              member.gender === 'menina' ? 'text-[#912D45]' : 'text-[#1E5270]'
                            }`}
                          >
                            {member.gender === 'menina' ? 'Menina' : 'Menino'}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 opacity-80 hover:opacity-100">
                        <button
                          onClick={() => startEdit(member)}
                          className="p-1 text-[#707050] hover:text-[#2C2C24] rounded-lg hover:bg-[#EBEBE0] transition-colors"
                          title="Editar"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Remover "${member.name}" do cadastro geral?`)) {
                              deleteRJMRosterMember(member.id);
                            }
                          }}
                          className="p-1 text-[#B05050] hover:text-[#903030] rounded-lg hover:bg-[#FBE8E8] transition-colors"
                          title="Excluir"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Musician Badge only if isMusician */}
                    {member.isMusician && (
                      <div className="pt-1">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            member.gender === 'menina'
                              ? 'bg-[#FCEAEF] text-[#912D45] border border-[#F2C5D1]'
                              : 'bg-[#FAF0DA] text-[#7A622A] border border-[#ECD9A8]'
                          }`}
                        >
                          <Music className="w-2.5 h-2.5" />
                          <span>
                            {member.gender === 'menina' ? '🎹 Organista' : '🎵 Músico'}
                          </span>
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
