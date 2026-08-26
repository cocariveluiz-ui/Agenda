import { BibleBook } from '../types';

export const INITIAL_BIBLE_BOOKS: BibleBook[] = [
  // ANTIGO TESTAMENTO (39 Livros, 929 Capítulos)
  // Pentateuco (5)
  { id: 'gen', name: 'Gênesis', abbrev: 'Gn', testament: 'AT', category: 'Pentateuco', totalChapters: 50, completedChapters: [1, 2, 3, 4, 5] },
  { id: 'exo', name: 'Êxodo', abbrev: 'Êx', testament: 'AT', category: 'Pentateuco', totalChapters: 40, completedChapters: [] },
  { id: 'lev', name: 'Levítico', abbrev: 'Lv', testament: 'AT', category: 'Pentateuco', totalChapters: 27, completedChapters: [] },
  { id: 'num', name: 'Números', abbrev: 'Nm', testament: 'AT', category: 'Pentateuco', totalChapters: 36, completedChapters: [] },
  { id: 'deu', name: 'Deuteronômio', abbrev: 'Dt', testament: 'AT', category: 'Pentateuco', totalChapters: 34, completedChapters: [] },
  
  // Históricos (12)
  { id: 'jos', name: 'Josué', abbrev: 'Js', testament: 'AT', category: 'Históricos', totalChapters: 24, completedChapters: [] },
  { id: 'jdg', name: 'Juízes', abbrev: 'Jz', testament: 'AT', category: 'Históricos', totalChapters: 21, completedChapters: [] },
  { id: 'rut', name: 'Rute', abbrev: 'Rt', testament: 'AT', category: 'Históricos', totalChapters: 4, completedChapters: [1, 2, 3, 4] },
  { id: '1sa', name: '1 Samuel', abbrev: '1Sm', testament: 'AT', category: 'Históricos', totalChapters: 31, completedChapters: [] },
  { id: '2sa', name: '2 Samuel', abbrev: '2Sm', testament: 'AT', category: 'Históricos', totalChapters: 24, completedChapters: [] },
  { id: '1ki', name: '1 Reis', abbrev: '1Rs', testament: 'AT', category: 'Históricos', totalChapters: 22, completedChapters: [] },
  { id: '2ki', name: '2 Reis', abbrev: '2Rs', testament: 'AT', category: 'Históricos', totalChapters: 25, completedChapters: [] },
  { id: '1ch', name: '1 Crônicas', abbrev: '1Cr', testament: 'AT', category: 'Históricos', totalChapters: 29, completedChapters: [] },
  { id: '2ch', name: '2 Crônicas', abbrev: '2Cr', testament: 'AT', category: 'Históricos', totalChapters: 36, completedChapters: [] },
  { id: 'ezr', name: 'Esdras', abbrev: 'Ed', testament: 'AT', category: 'Históricos', totalChapters: 10, completedChapters: [] },
  { id: 'neh', name: 'Neemias', abbrev: 'Ne', testament: 'AT', category: 'Históricos', totalChapters: 13, completedChapters: [] },
  { id: 'est', name: 'Ester', abbrev: 'Et', testament: 'AT', category: 'Históricos', totalChapters: 10, completedChapters: [] },

  // Poéticos e Sapienciais (5)
  { id: 'job', name: 'Jó', abbrev: 'Jó', testament: 'AT', category: 'Poéticos', totalChapters: 42, completedChapters: [] },
  { id: 'psa', name: 'Salmos', abbrev: 'Sl', testament: 'AT', category: 'Poéticos', totalChapters: 150, completedChapters: [1, 2, 23, 91, 100, 119, 121, 133] },
  { id: 'pro', name: 'Provérbios', abbrev: 'Pv', testament: 'AT', category: 'Poéticos', totalChapters: 31, completedChapters: [1, 2, 3] },
  { id: 'ecc', name: 'Eclesiastes', abbrev: 'Ec', testament: 'AT', category: 'Poéticos', totalChapters: 12, completedChapters: [] },
  { id: 'sng', name: 'Cânticos de Salomão', abbrev: 'Ct', testament: 'AT', category: 'Poéticos', totalChapters: 8, completedChapters: [] },

  // Profetas Maiores (5)
  { id: 'isa', name: 'Isaías', abbrev: 'Is', testament: 'AT', category: 'Profetas Maiores', totalChapters: 66, completedChapters: [53, 55] },
  { id: 'jer', name: 'Jeremias', abbrev: 'Jr', testament: 'AT', category: 'Profetas Maiores', totalChapters: 52, completedChapters: [] },
  { id: 'lam', name: 'Lamentações', abbrev: 'Lm', testament: 'AT', category: 'Profetas Maiores', totalChapters: 5, completedChapters: [] },
  { id: 'ezk', name: 'Ezequiel', abbrev: 'Ez', testament: 'AT', category: 'Profetas Maiores', totalChapters: 48, completedChapters: [] },
  { id: 'dan', name: 'Daniel', abbrev: 'Dn', testament: 'AT', category: 'Profetas Maiores', totalChapters: 12, completedChapters: [1, 2, 3, 6] },

  // Profetas Menores (12)
  { id: 'hos', name: 'Oseias', abbrev: 'Os', testament: 'AT', category: 'Profetas Menores', totalChapters: 14, completedChapters: [] },
  { id: 'jol', name: 'Joel', abbrev: 'Jl', testament: 'AT', category: 'Profetas Menores', totalChapters: 3, completedChapters: [] },
  { id: 'amo', name: 'Amós', abbrev: 'Am', testament: 'AT', category: 'Profetas Menores', totalChapters: 9, completedChapters: [] },
  { id: 'oba', name: 'Obadias', abbrev: 'Ob', testament: 'AT', category: 'Profetas Menores', totalChapters: 1, completedChapters: [] },
  { id: 'jon', name: 'Jonas', abbrev: 'Jn', testament: 'AT', category: 'Profetas Menores', totalChapters: 4, completedChapters: [1, 2, 3, 4] },
  { id: 'mic', name: 'Miqueias', abbrev: 'Mq', testament: 'AT', category: 'Profetas Menores', totalChapters: 7, completedChapters: [] },
  { id: 'nam', name: 'Naum', abbrev: 'Na', testament: 'AT', category: 'Profetas Menores', totalChapters: 3, completedChapters: [] },
  { id: 'hab', name: 'Habacuque', abbrev: 'Hc', testament: 'AT', category: 'Profetas Menores', totalChapters: 3, completedChapters: [1, 2, 3] },
  { id: 'zep', name: 'Sofonias', abbrev: 'Sf', testament: 'AT', category: 'Profetas Menores', totalChapters: 3, completedChapters: [] },
  { id: 'hag', name: 'Ageu', abbrev: 'Ag', testament: 'AT', category: 'Profetas Menores', totalChapters: 2, completedChapters: [] },
  { id: 'zec', name: 'Zacarias', abbrev: 'Zc', testament: 'AT', category: 'Profetas Menores', totalChapters: 14, completedChapters: [] },
  { id: 'mal', name: 'Malaquias', abbrev: 'Ml', testament: 'AT', category: 'Profetas Menores', totalChapters: 4, completedChapters: [] },

  // NOVO TESTAMENTO (27 Livros, 260 Capítulos)
  // Evangelhos (4)
  { id: 'mat', name: 'Mateus', abbrev: 'Mt', testament: 'NT', category: 'Evangelhos', totalChapters: 28, completedChapters: [1, 2, 3, 4, 5, 6, 7] },
  { id: 'mrk', name: 'Marcos', abbrev: 'Mc', testament: 'NT', category: 'Evangelhos', totalChapters: 16, completedChapters: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16] },
  { id: 'luk', name: 'Lucas', abbrev: 'Lc', testament: 'NT', category: 'Evangelhos', totalChapters: 24, completedChapters: [] },
  { id: 'jhn', name: 'João', abbrev: 'Jo', testament: 'NT', category: 'Evangelhos', totalChapters: 21, completedChapters: [1, 2, 3, 4, 14, 15, 17] },

  // Histórico NT (1)
  { id: 'act', name: 'Atos dos Apóstolos', abbrev: 'At', testament: 'NT', category: 'Histórico NT', totalChapters: 28, completedChapters: [1, 2, 3, 4, 5] },

  // Epístolas Paulinas (13)
  { id: 'rom', name: 'Romanos', abbrev: 'Rm', testament: 'NT', category: 'Epístolas Paulinas', totalChapters: 16, completedChapters: [1, 2, 3, 4, 5, 6, 7, 8, 12] },
  { id: '1co', name: '1 Coríntios', abbrev: '1Co', testament: 'NT', category: 'Epístolas Paulinas', totalChapters: 16, completedChapters: [13, 15] },
  { id: '2co', name: '2 Coríntios', abbrev: '2Co', testament: 'NT', category: 'Epístolas Paulinas', totalChapters: 13, completedChapters: [] },
  { id: 'gal', name: 'Gálatas', abbrev: 'Gl', testament: 'NT', category: 'Epístolas Paulinas', totalChapters: 6, completedChapters: [1, 2, 3, 4, 5, 6] },
  { id: 'eph', name: 'Efésios', abbrev: 'Ef', testament: 'NT', category: 'Epístolas Paulinas', totalChapters: 6, completedChapters: [1, 2, 3, 4, 5, 6] },
  { id: 'php', name: 'Filipenses', abbrev: 'Fp', testament: 'NT', category: 'Epístolas Paulinas', totalChapters: 4, completedChapters: [1, 2, 3, 4] },
  { id: 'col', name: 'Colossenses', abbrev: 'Cl', testament: 'NT', category: 'Epístolas Paulinas', totalChapters: 4, completedChapters: [1, 2, 3, 4] },
  { id: '1th', name: '1 Tessalonicenses', abbrev: '1Ts', testament: 'NT', category: 'Epístolas Paulinas', totalChapters: 5, completedChapters: [] },
  { id: '2th', name: '2 Tessalonicenses', abbrev: '2Ts', testament: 'NT', category: 'Epístolas Paulinas', totalChapters: 3, completedChapters: [] },
  { id: '1ti', name: '1 Timóteo', abbrev: '1Tm', testament: 'NT', category: 'Epístolas Paulinas', totalChapters: 6, completedChapters: [] },
  { id: '2ti', name: '2 Timóteo', abbrev: '2Tm', testament: 'NT', category: 'Epístolas Paulinas', totalChapters: 4, completedChapters: [] },
  { id: 'tit', name: 'Tito', abbrev: 'Tt', testament: 'NT', category: 'Epístolas Paulinas', totalChapters: 3, completedChapters: [] },
  { id: 'phm', name: 'Filemom', abbrev: 'Fm', testament: 'NT', category: 'Epístolas Paulinas', totalChapters: 1, completedChapters: [1] },

  // Epístolas Gerais (8)
  { id: 'heb', name: 'Hebreus', abbrev: 'Hb', testament: 'NT', category: 'Epístolas Gerais', totalChapters: 13, completedChapters: [11, 12] },
  { id: 'jas', name: 'Tiago', abbrev: 'Tg', testament: 'NT', category: 'Epístolas Gerais', totalChapters: 5, completedChapters: [1, 2, 3, 4, 5] },
  { id: '1pe', name: '1 Pedro', abbrev: '1Pe', testament: 'NT', category: 'Epístolas Gerais', totalChapters: 5, completedChapters: [] },
  { id: '2pe', name: '2 Pedro', abbrev: '2Pe', testament: 'NT', category: 'Epístolas Gerais', totalChapters: 3, completedChapters: [] },
  { id: '1jn', name: '1 João', abbrev: '1Jo', testament: 'NT', category: 'Epístolas Gerais', totalChapters: 5, completedChapters: [1, 2, 3, 4, 5] },
  { id: '2jn', name: '2 João', abbrev: '2Jo', testament: 'NT', category: 'Epístolas Gerais', totalChapters: 1, completedChapters: [1] },
  { id: '3jn', name: '3 João', abbrev: '3Jo', testament: 'NT', category: 'Epístolas Gerais', totalChapters: 1, completedChapters: [1] },
  { id: 'jud', name: 'Judas', abbrev: 'Jd', testament: 'NT', category: 'Epístolas Gerais', totalChapters: 1, completedChapters: [1] },

  // Profético NT (1)
  { id: 'rev', name: 'Apocalipse', abbrev: 'Ap', testament: 'NT', category: 'Profético NT', totalChapters: 22, completedChapters: [1, 2, 3] },
];

export const TOTAL_BIBLE_CHAPTERS = 1189;
export const TOTAL_AT_CHAPTERS = 929;
export const TOTAL_NT_CHAPTERS = 260;

export function calculateBibleStats(books: BibleBook[]) {
  let atRead = 0;
  let ntRead = 0;
  let booksCompleted = 0;

  for (const book of books) {
    const readInBook = book.completedChapters.length;
    if (book.testament === 'AT') {
      atRead += readInBook;
    } else {
      ntRead += readInBook;
    }
    if (readInBook === book.totalChapters && book.totalChapters > 0) {
      booksCompleted += 1;
    }
  }

  const totalRead = atRead + ntRead;
  const remaining = TOTAL_BIBLE_CHAPTERS - totalRead;
  const percentTotal = Math.round((totalRead / TOTAL_BIBLE_CHAPTERS) * 1000) / 10;
  const percentAT = Math.round((atRead / TOTAL_AT_CHAPTERS) * 1000) / 10;
  const percentNT = Math.round((ntRead / TOTAL_NT_CHAPTERS) * 1000) / 10;

  return {
    totalRead,
    remaining,
    percentTotal,
    atRead,
    ntRead,
    percentAT,
    percentNT,
    booksCompleted,
    totalBooks: books.length,
  };
}
