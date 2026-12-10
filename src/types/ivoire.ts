export type AgeGroup = '5-7' | '8-10' | '11-12';

export type LanguageId = 'Baoulé' | 'Dioula' | 'Bété' | 'Sénoufo';

export type CulturalFamily = 'Akan' | 'Krou' | 'Mandé' | 'Gur';

export type EditorialStatus = 'PUBLIE' | 'VALIDÉ' | 'EN VÉRIFICATION' | 'BROUILLON';

export type GastonOutfit =
  | 'Écharpe Kita'
  | 'Casque Audio'
  | 'Chapeau Sénoufo'
  | "Boussole d'Or";

export type AppView =
  | 'onboarding'
  | 'parcours'
  | 'peuples'
  | 'peuple-detail'
  | 'lecon'
  | 'vocal'
  | 'profil'
  | 'parents'
  | 'admin';

export interface VocabItem {
  id: string;
  category: string;
  word: string;
  phonetic?: string;
  french: string;
}

export interface Peuple {
  id: string;
  name: string;
  heroTitle: string;
  family: CulturalFamily;
  region: string;
  regionShort: string;
  cities: string;
  language: string;
  languageId: LanguageId;
  greeting: string;
  status: EditorialStatus;
  image?: string;
  craft: string;
  music: string;
  summary: string;
  tags: string[];
  audioCount: number;
  source: string;
  mapPos: { x: number; y: number };
  vocab: VocabItem[];
  culture: {
    craftTitle: string;
    craftText: string;
    musicTitle: string;
    musicText: string;
  };
  history: {
    originsTitle: string;
    originsText: string;
    storyTitle: string;
    storyText: string;
  };
}

export interface ExerciseOption {
  label: string;
  icon: string;
  iconColorClass: string;
  isCorrect: boolean;
}

export interface LessonExercise {
  id: string;
  word: string;
  phonetic: string;
  french: string;
  languageName: string;
  hint: string;
  promptQuestion: string;
  options: ExerciseOption[];
}

export interface LessonNode {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  durationMin: number;
  xpReward: number;
  icon: string;
  isExam?: boolean;
  exercises: LessonExercise[];
}

export interface WorldItem {
  id: string;
  badgeLabel: string;
  title: string;
  description: string;
  icon: string;
  accentClass: string;
  unlocked: boolean;
  guideSummary: string;
  keyWords: string[];
}

export interface HistoryEntry {
  id: string;
  title: string;
  meta: string;
  xp: number;
}

export interface ParentalSettings {
  parentalConsent: boolean;
  deleteVoiceAfterAnalysis: boolean;
  noMessagingOrAds: boolean;
  dailyLimitMin: number;
}

export interface UserProgress {\n  avatarId?: string;
  name: string;
  ageGroup: AgeGroup;
  selectedLanguage: LanguageId;
  selectedPeupleId: string;
  lastDailyLessonDate?: string;
  lastDailyPeupleId?: string;
  streakDays: number;
  totalXp: number;
  dailyXp: number;
  dailyGoalXp: number;
  completedLessonIds: string[];
  chestClaimed: boolean;
  discoveredPeupleIds: string[];
  spokenWordsCount: number;
  wordsMastered: number;
  gastonOutfit: GastonOutfit;
  history: HistoryEntry[];
  parental: ParentalSettings;
  onboarded: boolean;
}
