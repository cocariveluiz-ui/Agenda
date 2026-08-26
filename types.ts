export type ActiveTab = 'devocional' | 'biblia' | 'teologia' | 'livros' | 'rjm' | 'painel';

export type StudyCategory = 'biblia' | 'teologia' | 'livro' | 'devocional' | 'rjm_prep' | 'outro';

export interface DailyStudyLog {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  category: StudyCategory;
  reference?: string; // ex: "Romanos 8", "Módulo 2 - Cristologia", "Capítulo 3 - O Conhecimento de Deus"
  durationMinutes: number;
  summary: string;
  insights: string;
  keyVerseOrQuote?: string;
  createdAt: string;
}

export interface DailyDevotionalItem {
  id: string;
  dayOfYear?: number; // 1-366
  verseReference: string; // ex: "Salmos 119:105"
  verseText: string;
  theme: string;
  title: string;
  reflection: string;
  practicalApplication: string;
  prayerPoints: string[];
  suggestedReading: string;
  authorOrTradition?: string;
}

export type Testament = 'AT' | 'NT';

export type BibleBookCategory =
  | 'Pentateuco'
  | 'Históricos'
  | 'Poéticos'
  | 'Profetas Maiores'
  | 'Profetas Menores'
  | 'Evangelhos'
  | 'Histórico NT'
  | 'Epístolas Paulinas'
  | 'Epístolas Gerais'
  | 'Profético NT';

export interface BibleBook {
  id: string;
  name: string;
  abbrev: string;
  testament: Testament;
  category: BibleBookCategory;
  totalChapters: number;
  completedChapters: number[]; // Array of completed chapter numbers (1-indexed)
  notes?: string;
  lastReadDate?: string;
}

export interface TheologyLesson {
  id: string;
  moduleId: string;
  title: string;
  order: number;
  duration?: string;
  completed: boolean;
  completedDate?: string;
  notes: string;
  summary: string;
  keyThemes: string[];
}

export interface TheologyModule {
  id: string;
  title: string;
  description: string;
  instructor?: string;
  order: number;
  lessons: TheologyLesson[];
}

export type BookStatus = 'lendo' | 'concluido';

export interface AuxiliaryBook {
  id: string;
  title: string;
  author: string;
  status: BookStatus;
  totalPages: number;
  currentPage: number;
  category?: string;
  rating?: number; // 1-5
  startDate?: string;
  finishDate?: string;
  summary?: string;
  quotes?: string[];
  coverColor?: string;
}

export type RJMAttendeeCategory = 'jovem_rapaz' | 'jovem_moca' | 'menino' | 'menina' | 'visita';

export type RJMGender = 'menino' | 'menina';

export type RecitativeType = 'nenhum' | 'conjunto' | 'individual';

export interface RJMAttendee {
  id: string;
  name: string;
  category?: RJMAttendeeCategory;
  gender?: RJMGender;
  present: boolean;
  recited?: boolean;
  recitedGroup?: boolean;
  recitedIndividual?: boolean;
  recitativeType?: RecitativeType;
  isMusician?: boolean;
  musicianRole?: RJMMusicianRole;
  instrument?: string;
  recitativeThemeOrText?: string;
}

export type RJMMusicianRole = 'organista' | 'musico' | 'examinadora' | 'encarregado' | 'instrutor';

export interface RJMMusician {
  id: string;
  name: string;
  role: RJMMusicianRole;
  instrument: string; // ex: "Órgão", "Violino", "Clarinete", "Trompete", "Flauta"
  present: boolean;
}

export interface RJMRosterMember {
  id: string;
  name: string;
  gender: RJMGender; // 'menino' | 'menina'
  defaultRecitedGroup: boolean;
  defaultRecitedIndividual: boolean;
  isMusician: boolean;
  musicianRole?: RJMMusicianRole;
  instrument?: string;
  defaultThemeOrVerse?: string;
  category?: RJMAttendeeCategory;
  notes?: string;
  active?: boolean;
  createdAt?: string;
}

export interface RJMRecitativesBreakdown {
  groupBoys: number;
  groupGirls: number;
  groupTotal: number;
  individualBoys: number;
  individualGirls: number;
  individualTotal: number;
  totalRecitatives: number;
}

export interface RJMRecord {
  id: string;
  date: string; // YYYY-MM-DD
  congregation: string;
  leaderOrCooperator: string;
  elderOrMinister?: string;
  recitativesCount: number;
  customRecitatives?: {
    groupBoys?: number;
    groupGirls?: number;
    individualBoys?: number;
    individualGirls?: number;
  };
  hymnsSung?: string; // ex: "Hinos 15, 230, 412"
  attendees: RJMAttendee[];
  musicians: RJMMusician[];
  wordOfTheDay?: string; // Palavra do dia (ex: 1 Samuel 3:1-10)
  subjectOfTheDay?: string; // Assunto do dia (ex: A obediência à voz do Senhor)
  notesAndAnnouncements: string;
  attendanceTotals?: {
    youngMen: number;
    youngWomen: number;
    boys: number;
    girls: number;
    visitors: number;
    totalGeneral: number;
  };
}

export interface AppStatistics {
  totalBibleChapters: number;
  totalChaptersRead: number;
  percentBibleCompleted: number;
  chaptersRemaining: number;
  totalTheologyLessons: number;
  theologyLessonsCompleted: number;
  percentTheologyCompleted: number;
  booksReadingCount: number;
  booksFinishedCount: number;
  totalDailyLogs: number;
  totalRJMRecords: number;
  recentRJMRecitatives: number;
}
