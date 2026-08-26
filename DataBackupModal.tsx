import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Database,
  Download,
  Upload,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Code,
  Terminal,
  HelpCircle,
  Copy,
  Check,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface DataBackupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DataBackupModal: React.FC<DataBackupModalProps> = ({ isOpen, onClose }) => {
  const { exportDataJSON, importDataJSON, resetToDefaultData } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [activeTab, setActiveTab] = useState<'backup' | 'instrucoes'>('backup');
  const [importStatus, setImportStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [copiedCode, setCopiedCode] = useState(false);

  const handleDownloadJSON = () => {
    const jsonStr = exportDataJSON();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup_estudos_biblicos_rjm_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const success = importDataJSON(content);
      if (success) {
        setImportStatus('success');
        setTimeout(() => setImportStatus('idle'), 3000);
      } else {
        setImportStatus('error');
      }
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    if (window.confirm('Tem certeza que deseja restaurar os dados de exemplo padrão?')) {
      resetToDefaultData();
      onClose();
    }
  };

  const copyExecutionSteps = () => {
    const text = `# Como Executar o Projeto Localmente:
1. Clone ou extraia os arquivos do projeto.
2. Instale as dependências:
   npm install
3. Inicie o servidor de desenvolvimento:
   npm run dev
4. Acesse no navegador:
   http://localhost:3000`;
    navigator.clipboard.writeText(text);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C2C24]/60 backdrop-blur-xs">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-2xl shadow-2xl border border-[#E6E6DA] w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#F2F2EB]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#F5F5EC] text-[#5A5A40] flex items-center justify-center border border-[#E6E6DA]">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif italic font-bold text-[#2C2C24] text-lg">
                Gerenciamento de Dados & Instruções
              </h3>
              <p className="text-xs text-[#707050]">
                Backup, sincronização e guia de execução do sistema
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#8C8C70] hover:text-[#2C2C24] font-semibold p-1 rounded-lg"
          >
            ✕
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex border-b border-[#F2F2EB] px-5 pt-2">
          <button
            onClick={() => setActiveTab('backup')}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold border-b-2 transition-all ${
              activeTab === 'backup'
                ? 'border-[#5A5A40] text-[#2C2C24]'
                : 'border-transparent text-[#707050] hover:text-[#2C2C24]'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>Backup e Exportação</span>
          </button>
          <button
            onClick={() => setActiveTab('instrucoes')}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold border-b-2 transition-all ${
              activeTab === 'instrucoes'
                ? 'border-[#5A5A40] text-[#2C2C24]'
                : 'border-transparent text-[#707050] hover:text-[#2C2C24]'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Instruções de Execução</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-5">
          {activeTab === 'backup' ? (
            <div className="space-y-5">
              {/* Alert Status */}
              {importStatus === 'success' && (
                <div className="p-3 bg-[#F0F5EE] border border-[#D1E2CD] text-[#2E542B] rounded-xl text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#3D6638] shrink-0" />
                  <span>Backup importado com sucesso! Seus dados foram atualizados.</span>
                </div>
              )}
              {importStatus === 'error' && (
                <div className="p-3 bg-[#FAF0EE] border border-[#E8CDC8] text-[#7A3F33] rounded-xl text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#A34343] shrink-0" />
                  <span>Erro ao ler arquivo JSON. Verifique o formato e tente novamente.</span>
                </div>
              )}

              {/* Local Storage Info */}
              <div className="bg-[#FDFCF8] p-4 rounded-2xl border border-[#E6E6DA] text-xs text-[#707050] space-y-1.5">
                <span className="font-semibold text-[#2C2C24] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#3D6638]" />
                  Persistência Automática no Navegador (localStorage)
                </span>
                <p>
                  Todas as alterações em capítulos bíblicos, anotações de teologia, livros e presenças da RJM são salvas automaticamente de forma instantânea e segura no seu navegador.
                </p>
              </div>

              {/* Action Buttons: Export / Import */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="border border-[#E6E6DA] rounded-2xl p-4 space-y-2.5 bg-white">
                  <span className="text-xs font-bold text-[#2C2C24] block">
                    Exportar Cópia de Segurança
                  </span>
                  <p className="text-[11px] text-[#707050]">
                    Baixe um arquivo JSON com todas as suas anotações e contagens para guardar ou transferir para outro dispositivo.
                  </p>
                  <button
                    onClick={handleDownloadJSON}
                    className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-[#5A5A40] hover:bg-[#4A4A35] text-white font-semibold text-xs rounded-full transition-colors shadow-xs"
                  >
                    <Download className="w-4 h-4 text-[#E6D488]" />
                    <span>Baixar Backup (.json)</span>
                  </button>
                </div>

                <div className="border border-[#E6E6DA] rounded-2xl p-4 space-y-2.5 bg-white">
                  <span className="text-xs font-bold text-[#2C2C24] block">
                    Restaurar / Importar Backup
                  </span>
                  <p className="text-[11px] text-[#707050]">
                    Carregue um arquivo JSON de backup previamente exportado para restaurar seus dados.
                  </p>
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept=".json"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-[#2C2C24] hover:bg-[#1E1E18] text-[#FDFCF8] font-semibold text-xs rounded-full transition-colors shadow-xs"
                  >
                    <Upload className="w-4 h-4 text-[#E6D488]" />
                    <span>Importar Arquivo JSON</span>
                  </button>
                </div>
              </div>

              {/* Reset to defaults */}
              <div className="pt-3 border-t border-[#F2F2EB] flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[#2C2C24] block">
                    Restaurar Dados Padrão de Exemplo
                  </span>
                  <span className="text-[11px] text-[#707050]">
                    Recarrega os módulos, livros e registros iniciais do sistema.
                  </span>
                </div>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#8A3333] bg-[#FAF0EE] hover:bg-[#F5E2DE] border border-[#E8CDC8] rounded-full transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restaurar Padrão</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4 text-xs text-[#707050]">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#2C2C24] text-sm">
                  Passo a Passo de Instalação e Execução
                </span>
                <button
                  onClick={copyExecutionSteps}
                  className="inline-flex items-center gap-1 text-[11px] text-[#4A4A35] hover:text-[#2C2C24] bg-[#F5F5EC] px-2.5 py-1 rounded-full border border-[#E6E6DA]"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-[#3D6638]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? 'Copiado!' : 'Copiar Comandos'}</span>
                </button>
              </div>

              <div className="bg-[#2C2C24] text-[#FDFCF8] p-3.5 rounded-2xl font-mono text-[11px] space-y-1 overflow-x-auto border border-[#3A3A28]">
                <div className="text-[#8C8C70]"># 1. Instalar dependências</div>
                <div className="text-[#E6D488]">npm install</div>
                <div className="text-[#8C8C70] pt-2"># 2. Executar o servidor de desenvolvimento</div>
                <div className="text-[#E6D488]">npm run dev</div>
                <div className="text-[#8C8C70] pt-2"># 3. Gerar build de produção</div>
                <div className="text-[#E6D488]">npm run build</div>
              </div>

              <div className="space-y-2 pt-2">
                <h4 className="font-semibold text-[#2C2C24]">Tecnologias Utilizadas:</h4>
                <ul className="list-disc list-inside space-y-1 text-[#707050]">
                  <li><strong>React 19 & TypeScript:</strong> Tipagem estrita e componentes modulares.</li>
                  <li><strong>Tailwind CSS 4:</strong> Design limpo, responsivo e paleta Natural Tones refinada.</li>
                  <li><strong>Motion (Framer Motion):</strong> Animações fluidas de transição de abas e modais.</li>
                  <li><strong>Lucide React:</strong> Conjunto consistente de ícones vetoriais.</li>
                  <li><strong>HTML5 LocalStorage & JSON:</strong> Persistência offline-first sem necessidade de servidor complexo.</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#F9F9F4] border-t border-[#F2F2EB] rounded-b-2xl flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#5A5A40] hover:bg-[#4A4A35] text-white text-xs font-semibold rounded-full transition-colors shadow-xs"
          >
            Fechar
          </button>
        </div>
      </motion.div>
    </div>
  );
};
