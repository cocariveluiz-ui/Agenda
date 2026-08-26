import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  ActiveTab,
  BibleBook,
  DailyStudyLog,
  TheologyModule,
  AuxiliaryBook,
  RJMRecord,
  RJMRosterMember,
  AppStatistics,
} from '../types';
import { INITIAL_BIBLE_BOOKS, calculateBibleStats, TOTAL_BIBLE_CHAPTERS } from '../data/bibleData';
import {
  INITIAL_DAILY_LOGS,
  INITIAL_THEOLOGY_MODULES,
  INITIAL_AUXILIARY_BOOKS,
  INITIAL_RJM_RECORDS,
  INITIAL_RJM_ROSTER,
} from '../data/initialData';

interface AppContextType {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  bibleBooks: BibleBook[];
  toggleBibleChapter: (bookId: string, chapter: number) => void;
  markAllBookChapters: (bookId: string, markAsRead: boolean) => void;
  updateBookNotes: (bookId: string, notes: string) => void;
  dailyLogs: DailyStudyLog[];
  addDailyLog: (log: Omit<DailyStudyLog, 'id' | 'createdAt'>) => void;
  deleteDailyLog: (id: string) => void;
  theologyModules: TheologyModule[];
  toggleLessonCompleted: (lessonId: string) => void;
  updateLessonNotes: (lessonId: string, notes: string, summary?: string) => void;
  addTheologyLesson: (moduleId: string, lessonTitle: string, duration?: string) => void;
  addTheologyModule: (title: string, description: string, instructor?: string) => void;
  auxiliaryBooks: AuxiliaryBook[];
  addAuxiliaryBook: (book: Omit<AuxiliaryBook, 'id'>) => void;
  updateAuxiliaryBook: (id: string, updates: Partial<AuxiliaryBook>) => void;
  deleteAuxiliaryBook: (id: string) => void;
  rjmRecords: RJMRecord[];
  addRJMRecord: (record: Omit<RJMRecord, 'id'>) => void;
  updateRJMRecord: (id: string, updates: Partial<RJMRecord>) => void;
  deleteRJMRecord: (id: string) => void;
  rjmRoster: RJMRosterMember[];
  addRJMRosterMember: (member: Omit<RJMRosterMember, 'id'>) => void;
  updateRJMRosterMember: (id: string, updates: Partial<RJMRosterMember>) => void;
  deleteRJMRosterMember: (id: string) => void;
  stats: AppStatistics;
  resetToDefaultData: () => void;
  exportDataJSON: () => string;
  importDataJSON: (jsonStr: string) => boolean;
}

const STORAGE_KEYS = {
  BIBLE: 'biblia_rjm_bible_books_v1',
  LOGS: 'biblia_rjm_daily_logs_v1',
  THEOLOGY: 'biblia_rjm_theology_modules_v1',
  BOOKS: 'biblia_rjm_aux_books_v1',
  RJM: 'biblia_rjm_records_v1',
  ROSTER: 'biblia_rjm_roster_v1',
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('devocional');

  // Load Initial Bible State
  const [bibleBooks, setBibleBooks] = useState<BibleBook[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.BIBLE);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Erro ao carregar livros bíblicos:', e);
    }
    return INITIAL_BIBLE_BOOKS;
  });

  // Load Daily Logs
  const [dailyLogs, setDailyLogs] = useState<DailyStudyLog[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LOGS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Erro ao carregar registros diários:', e);
    }
    return INITIAL_DAILY_LOGS;
  });

  // Load Theology Modules
  const [theologyModules, setTheologyModules] = useState<TheologyModule[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEOLOGY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Erro ao carregar teologia:', e);
    }
    return INITIAL_THEOLOGY_MODULES;
  });

  // Load Auxiliary Books (normalizing any legacy 'desejado' to 'lendo')
  const [auxiliaryBooks, setAuxiliaryBooks] = useState<AuxiliaryBook[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.BOOKS);
      if (saved) {
        const parsed: AuxiliaryBook[] = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.map((b) => ({
            ...b,
            status: b.status === ('desejado' as any) ? 'lendo' : b.status,
          }));
        }
      }
    } catch (e) {
      console.warn('Erro ao carregar livros:', e);
    }
    return INITIAL_AUXILIARY_BOOKS;
  });

  // Load RJM Records
  const [rjmRecords, setRJMRecords] = useState<RJMRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.RJM);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Erro ao carregar RJM:', e);
    }
    return INITIAL_RJM_RECORDS;
  });

  // Load RJM Roster (Cadastro Geral de Participantes Fixos)
  const [rjmRoster, setRJMRoster] = useState<RJMRosterMember[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ROSTER);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Erro ao carregar participantes fixos RJM:', e);
    }
    return INITIAL_RJM_ROSTER;
  });

  // Auto-Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BIBLE, JSON.stringify(bibleBooks));
    } catch (e) {
      console.error(e);
    }
  }, [bibleBooks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(dailyLogs));
    } catch (e) {
      console.error(e);
    }
  }, [dailyLogs]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.THEOLOGY, JSON.stringify(theologyModules));
    } catch (e) {
      console.error(e);
    }
  }, [theologyModules]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(auxiliaryBooks));
    } catch (e) {
      console.error(e);
    }
  }, [auxiliaryBooks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.RJM, JSON.stringify(rjmRecords));
    } catch (e) {
      console.error(e);
    }
  }, [rjmRecords]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ROSTER, JSON.stringify(rjmRoster));
    } catch (e) {
      console.error(e);
    }
  }, [rjmRoster]);

  // Bible Actions
  const toggleBibleChapter = (bookId: string, chapter: number) => {
    setBibleBooks((prev) =>
      prev.map((book) => {
        if (book.id !== bookId) return book;
        const exists = book.completedChapters.includes(chapter);
        const newCompleted = exists
          ? book.completedChapters.filter((c) => c !== chapter)
          : [...book.completedChapters, chapter].sort((a, b) => a - b);
        return {
          ...book,
          completedChapters: newCompleted,
          lastReadDate: new Date().toISOString().split('T')[0],
        };
      })
    );
  };

  const markAllBookChapters = (bookId: string, markAsRead: boolean) => {
    setBibleBooks((prev) =>
      prev.map((book) => {
        if (book.id !== bookId) return book;
        const newCompleted = markAsRead
          ? Array.from({ length: book.totalChapters }, (_, i) => i + 1)
          : [];
        return {
          ...book,
          completedChapters: newCompleted,
          lastReadDate: markAsRead ? new Date().toISOString().split('T')[0] : book.lastReadDate,
        };
      })
    );
  };

  const updateBookNotes = (bookId: string, notes: string) => {
    setBibleBooks((prev) =>
      prev.map((book) => (book.id === bookId ? { ...book, notes } : book))
    );
  };

  // Daily Log Actions
  const addDailyLog = (logData: Omit<DailyStudyLog, 'id' | 'createdAt'>) => {
    const newLog: DailyStudyLog = {
      ...logData,
      id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      createdAt: new Date().toISOString(),
    };
    setDailyLogs((prev) => [newLog, ...prev]);
  };

  const deleteDailyLog = (id: string) => {
    setDailyLogs((prev) => prev.filter((item) => item.id !== id));
  };

  // Theology Actions
  const toggleLessonCompleted = (lessonId: string) => {
    setTheologyModules((prev) =>
      prev.map((mod) => ({
        ...mod,
        lessons: mod.lessons.map((les) => {
          if (les.id !== lessonId) return les;
          const nextCompleted = !les.completed;
          return {
            ...les,
            completed: nextCompleted,
            completedDate: nextCompleted ? new Date().toISOString().split('T')[0] : undefined,
          };
        }),
      }))
    );
  };

  const updateLessonNotes = (lessonId: string, notes: string, summary?: string) => {
    setTheologyModules((prev) =>
      prev.map((mod) => ({
        ...mod,
        lessons: mod.lessons.map((les) =>
          les.id === lessonId
            ? { ...les, notes, ...(summary !== undefined ? { summary } : {}) }
            : les
        ),
      }))
    );
  };

  const addTheologyLesson = (moduleId: string, lessonTitle: string, duration?: string) => {
    setTheologyModules((prev) =>
      prev.map((mod) => {
        if (mod.id !== moduleId) return mod;
        const newLesson = {
          id: `les-${Date.now()}`,
          moduleId,
          title: lessonTitle,
          order: mod.lessons.length + 1,
          duration: duration || '45 min',
          completed: false,
          notes: '',
          summary: '',
          keyThemes: [],
        };
        return {
          ...mod,
          lessons: [...mod.lessons, newLesson],
        };
      })
    );
  };

  const addTheologyModule = (title: string, description: string, instructor?: string) => {
    setTheologyModules((prev) => [
      ...prev,
      {
        id: `mod-${Date.now()}`,
        title,
        description,
        instructor: instructor || 'Instrutor / Professor',
        order: prev.length + 1,
        lessons: [],
      },
    ]);
  };

  // Auxiliary Books Actions
  const addAuxiliaryBook = (book: Omit<AuxiliaryBook, 'id'>) => {
    const newBook: AuxiliaryBook = {
      ...book,
      id: `book-${Date.now()}`,
      quotes: book.quotes || [],
    };
    setAuxiliaryBooks((prev) => [newBook, ...prev]);
  };

  const updateAuxiliaryBook = (id: string, updates: Partial<AuxiliaryBook>) => {
    setAuxiliaryBooks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...updates } : b))
    );
  };

  const deleteAuxiliaryBook = (id: string) => {
    setAuxiliaryBooks((prev) => prev.filter((b) => b.id !== id));
  };

  // RJM Records Actions
  const addRJMRecord = (record: Omit<RJMRecord, 'id'>) => {
    const newRecord: RJMRecord = {
      ...record,
      id: `rjm-${Date.now()}`,
    };
    setRJMRecords((prev) => [newRecord, ...prev]);
  };

  const updateRJMRecord = (id: string, updates: Partial<RJMRecord>) => {
    setRJMRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...updates } : r))
    );
  };

  const deleteRJMRecord = (id: string) => {
    setRJMRecords((prev) => prev.filter((r) => r.id !== id));
  };

  // RJM Roster Actions (Cadastro de Participantes Fixos)
  const addRJMRosterMember = (member: Omit<RJMRosterMember, 'id'>) => {
    const newMember: RJMRosterMember = {
      ...member,
      id: `rost-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      active: member.active !== undefined ? member.active : true,
      createdAt: new Date().toISOString(),
    };
    setRJMRoster((prev) => [...prev, newMember]);
  };

  const updateRJMRosterMember = (id: string, updates: Partial<RJMRosterMember>) => {
    setRJMRoster((prev) =>
      prev.map((m) => (m.id === id ? { ...m, ...updates } : m))
    );
  };

  const deleteRJMRosterMember = (id: string) => {
    setRJMRoster((prev) => prev.filter((m) => m.id !== id));
  };

  // Reset & Backup Data
  const resetToDefaultData = () => {
    setBibleBooks(INITIAL_BIBLE_BOOKS);
    setDailyLogs(INITIAL_DAILY_LOGS);
    setTheologyModules(INITIAL_THEOLOGY_MODULES);
    setAuxiliaryBooks(INITIAL_AUXILIARY_BOOKS);
    setRJMRecords(INITIAL_RJM_RECORDS);
    setRJMRoster(INITIAL_RJM_ROSTER);
    localStorage.clear();
  };

  const exportDataJSON = () => {
    const backup = {
      version: 1,
      exportDate: new Date().toISOString(),
      bibleBooks,
      dailyLogs,
      theologyModules,
      auxiliaryBooks,
      rjmRecords,
      rjmRoster,
    };
    return JSON.stringify(backup, null, 2);
  };

  const importDataJSON = (jsonStr: string): boolean => {
    try {
      const data = JSON.parse(jsonStr);
      if (data.bibleBooks) setBibleBooks(data.bibleBooks);
      if (data.dailyLogs) setDailyLogs(data.dailyLogs);
      if (data.theologyModules) setTheologyModules(data.theologyModules);
      if (data.auxiliaryBooks) setAuxiliaryBooks(data.auxiliaryBooks);
      if (data.rjmRecords) setRJMRecords(data.rjmRecords);
      if (data.rjmRoster) setRJMRoster(data.rjmRoster);
      return true;
    } catch (e) {
      console.error('Erro na importação JSON:', e);
      return false;
    }
  };

  // Computed Global Statistics
  const bibleStats = calculateBibleStats(bibleBooks);
  
  let totalTheologyLessons = 0;
  let theologyLessonsCompleted = 0;
  theologyModules.forEach((mod) => {
    mod.lessons.forEach((les) => {
      totalTheologyLessons++;
      if (les.completed) theologyLessonsCompleted++;
    });
  });

  const percentTheologyCompleted =
    totalTheologyLessons > 0
      ? Math.round((theologyLessonsCompleted / totalTheologyLessons) * 100)
      : 0;

  const booksReadingCount = auxiliaryBooks.filter((b) => b.status === 'lendo').length;
  const booksFinishedCount = auxiliaryBooks.filter((b) => b.status === 'concluido').length;

  const recentRJMRecitatives = rjmRecords.length > 0 ? rjmRecords[0].recitativesCount : 0;

  const stats: AppStatistics = {
    totalBibleChapters: TOTAL_BIBLE_CHAPTERS,
    totalChaptersRead: bibleStats.totalRead,
    percentBibleCompleted: bibleStats.percentTotal,
    chaptersRemaining: bibleStats.remaining,
    totalTheologyLessons,
    theologyLessonsCompleted,
    percentTheologyCompleted,
    booksReadingCount,
    booksFinishedCount,
    totalDailyLogs: dailyLogs.length,
    totalRJMRecords: rjmRecords.length,
    recentRJMRecitatives,
  };

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        bibleBooks,
        toggleBibleChapter,
        markAllBookChapters,
        updateBookNotes,
        dailyLogs,
        addDailyLog,
        deleteDailyLog,
        theologyModules,
        toggleLessonCompleted,
        updateLessonNotes,
        addTheologyLesson,
        addTheologyModule,
        auxiliaryBooks,
        addAuxiliaryBook,
        updateAuxiliaryBook,
        deleteAuxiliaryBook,
        rjmRecords,
        addRJMRecord,
        updateRJMRecord,
        deleteRJMRecord,
        rjmRoster,
        addRJMRosterMember,
        updateRJMRosterMember,
        deleteRJMRosterMember,
        stats,
        resetToDefaultData,
        exportDataJSON,
        importDataJSON,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp deve ser usado dentro de um AppProvider');
  }
  return context;
};
