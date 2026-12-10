import { useEffect, useMemo, useState } from 'react';
import { AppShell } from './components/AppShell';
import { PeopleDailyPath } from './components/PeopleDailyPath';
import { InteractiveLesson } from './components/InteractiveLesson';
import { OnboardingScreen } from './components/OnboardingScreen';
import { ParentsAdminSpace } from './components/ParentsAdminSpace';
import { PeoplesMapLibrary } from './components/PeoplesMapLibrary';
import { PeupleDetailSheet } from './components/PeupleDetailSheet';
import { ProfileBadgesGaston } from './components/ProfileBadgesGaston';
import { PlayfulLearningHub } from './components/PlayfulLearningHub';
import { INITIAL_PEUPLES, INITIAL_PROGRESS, getLessonsForLanguage } from './data/ivoireData';
import {
  AgeGroup,
  AppView,
  EditorialStatus,
  GastonOutfit,
  LanguageId,
  LessonNode,
  ParentalSettings,
  Peuple,
  UserProgress,
} from './types/ivoire';

const STORAGE_PROGRESS_KEY = 'ivoire_kids_progress_v1';
const STORAGE_PEUPLES_KEY = 'ivoire_kids_peuples_v1';

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PROGRESS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as UserProgress;
        const migratedIds = parsed.completedLessonIds.map((id) =>
          id.startsWith('game:') || id.includes(':') ? id : `${parsed.selectedLanguage}:${id}`
        );
        const legacyPeuple = INITIAL_PEUPLES.find((peuple) => peuple.languageId === parsed.selectedLanguage) || INITIAL_PEUPLES[0];
        return { ...parsed, selectedPeupleId: parsed.selectedPeupleId || legacyPeuple.id, completedLessonIds: migratedIds };
      }
    } catch {
      // Ignore storage error
    }
    return INITIAL_PROGRESS;
  });

  const [peuples, setPeuples] = useState<Peuple[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PEUPLES_KEY);
      if (saved) return JSON.parse(saved) as Peuple[];
    } catch {
      // Ignore storage error
    }
    return INITIAL_PEUPLES;
  });

  const [view, setView] = useState<AppView>(() =>
    progress.onboarded ? 'parcours' : 'onboarding'
  );
  const [selectedPeupleId, setSelectedPeupleId] = useState<string>('baoule');
  const [activeLesson, setActiveLesson] = useState<LessonNode | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage error
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PEUPLES_KEY, JSON.stringify(peuples));
    } catch {
      // Ignore storage error
    }
  }, [peuples]);

  const lessons = useMemo(
    () => getLessonsForLanguage(progress.selectedLanguage),
    [progress.selectedLanguage]
  );

  const selectedPeuple = useMemo(
    () => peuples.find((p) => p.id === selectedPeupleId) || peuples[0],
    [peuples, selectedPeupleId]
  );

  const handleOnboardingStart = (age: AgeGroup, peupleId: string) => {
    const chosenPeuple = INITIAL_PEUPLES.find((peuple) => peuple.id === peupleId) || INITIAL_PEUPLES[0];
    setProgress((prev) => ({
      ...prev,
      ageGroup: age,
      selectedLanguage: chosenPeuple.languageId,
      selectedPeupleId: chosenPeuple.id,
      onboarded: true,
    }));
    setView('parcours');
  };

  const handleExistingAccount = () => {
    setProgress((prev) => ({ ...prev, onboarded: true }));
    setView('parcours');
  };

  const handleStartLesson = (lesson: LessonNode) => {
    setActiveLesson(lesson);
    setView('lecon');
  };

  const handleStartVocalMode = () => {
    const nextLesson =
      lessons.find((l) => !progress.completedLessonIds.includes(`${progress.selectedLanguage}:${l.id}`)) || lessons[0];
    setActiveLesson(nextLesson);
    setView('lecon');
  };

  const handleNavigate = (target: AppView) => {
    if (target === 'vocal') {
      handleStartVocalMode();
      return;
    }
    setView(target);
  };

  const handlePeopleDayComplete = (peupleId: string, day: number, xp: number) => {
    const today = new Date().toLocaleDateString('en-CA');
    const progressId = `people:${peupleId}:day:${day}`;
    setProgress((prev) => {
      if (prev.completedLessonIds.includes(progressId) || (prev.lastDailyLessonDate === today && prev.lastDailyPeupleId === peupleId)) return prev;
      return {
        ...prev,
        selectedPeupleId: peupleId,
        lastDailyLessonDate: today,
        lastDailyPeupleId: peupleId,
        totalXp: prev.totalXp + xp,
        dailyXp: prev.dailyXp + xp,
        completedLessonIds: [...prev.completedLessonIds, progressId],
        history: [{ id: `h-people-${Date.now()}`, title: `Jour ${day} du parcours ${peupleId}`, meta: `Aujourd’hui • Découverte culturelle`, xp }, ...prev.history.slice(0, 8)],
      };
    });
  };

  const handleLessonComplete = (xpEarned: number, spokenCount: number) => {
    if (!activeLesson) {
      setView('parcours');
      return;
    }
    const lessonTitle = activeLesson.title;
    const lessonId = activeLesson.id;

    setProgress((prev) => {
      const progressId = `${prev.selectedLanguage}:${lessonId}`;
      const alreadyDone = prev.completedLessonIds.includes(progressId);
      const updatedCompleted = alreadyDone
        ? prev.completedLessonIds
        : [...prev.completedLessonIds, progressId];
      const courseLessons = getLessonsForLanguage(prev.selectedLanguage);
      const courseFinished = courseLessons.every((lesson) => updatedCompleted.includes(`${prev.selectedLanguage}:${lesson.id}`));
      return {
        ...prev,
        // L'enfant conserve toujours le peuple/la langue choisis.
        // Terminer un parcours ne déclenche jamais un changement d'ethnie.
        chestClaimed: courseFinished ? false : prev.chestClaimed,
        totalXp: prev.totalXp + (alreadyDone ? 0 : xpEarned),
        dailyXp: prev.dailyXp + (alreadyDone ? 0 : xpEarned),
        spokenWordsCount: prev.spokenWordsCount + Math.max(1, spokenCount),
        wordsMastered: prev.wordsMastered + (alreadyDone ? 1 : 4),
        completedLessonIds: updatedCompleted,
        history: [
          {
            id: `h-${Date.now()}`,
            title: courseFinished
              ? `Parcours ${prev.selectedLanguage} terminé — continue à explorer ce peuple !`
              : `${lessonTitle} (${prev.selectedLanguage})`,
            meta: "À l'instant • Parcours culturel",
            xp: alreadyDone ? 0 : xpEarned,
          },
          ...prev.history.slice(0, 8),
        ],
      };
    });

    setActiveLesson(null);
    setView('parcours');
  };

  const handleGameComplete = (gameId: string, xp: number) => {
    const progressId = `game:${gameId}`;
    setProgress((prev) => {
      if (prev.completedLessonIds.includes(progressId)) return prev;
      return {
        ...prev,
        totalXp: prev.totalXp + xp,
        dailyXp: prev.dailyXp + xp,
        completedLessonIds: [...prev.completedLessonIds, progressId],
        history: [
          { id: `h-${Date.now()}`, title: `Jeu éducatif : ${gameId}`, meta: "À l'instant • Jeux de Gaston", xp },
          ...prev.history.slice(0, 8),
        ],
      };
    });
  };

  const handleClaimChest = () => {
    setProgress((prev) => {
      if (prev.chestClaimed) return prev;
      return {
        ...prev,
        chestClaimed: true,
        totalXp: prev.totalXp + 25,
        dailyXp: prev.dailyXp + 25,
        history: [
          {
            id: `h-chest-${Date.now()}`,
            title: 'Coffre du Monde 1 débloqué',
            meta: "À l'instant • Récompense de parcours",
            xp: 25,
          },
          ...prev.history.slice(0, 8),
        ],
      };
    });
  };

  const handleOpenPeuple = (peuple: Peuple) => {
    setSelectedPeupleId(peuple.id);
    setProgress((prev) => {
      if (prev.discoveredPeupleIds.includes(peuple.id)) return prev;
      return {
        ...prev,
        totalXp: prev.totalXp + 15,
        dailyXp: prev.dailyXp + 15,
        discoveredPeupleIds: [...prev.discoveredPeupleIds, peuple.id],
        history: [
          {
            id: `h-p-${Date.now()}`,
            title: `Fiche culturelle : ${peuple.name}`,
            meta: `Aujourd'hui • ${peuple.craft} & ${peuple.music}`,
            xp: 15,
          },
          ...prev.history.slice(0, 8),
        ],
      };
    });
    setView('peuple-detail');
  };

  const handleStartCourseFromPeuple = (peupleId: string) => {
    const chosenPeuple = peuples.find((peuple) => peuple.id === peupleId) || INITIAL_PEUPLES[0];
    setProgress((prev) => ({ ...prev, selectedPeupleId: chosenPeuple.id, selectedLanguage: chosenPeuple.languageId }));
    setView('parcours');
  };

  const handleUpdatePeupleStatus = (id: string, status: EditorialStatus) => {
    setPeuples((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));
  };

  const handleAddPeuple = (peuple: Peuple) => {
    setPeuples((prev) => [peuple, ...prev]);
  };

  const handleSelectOutfit = (outfit: GastonOutfit) => {
    setProgress((prev) => ({ ...prev, gastonOutfit: outfit }));
  };

  const handleUpdateName = (name: string) => {
    setProgress((prev) => ({ ...prev, name }));
  };

  const handleUpdateParental = (parental: ParentalSettings) => {
    setProgress((prev) => ({ ...prev, parental }));
  };

  const handleResetProgress = () => {
    setProgress({ ...INITIAL_PROGRESS, onboarded: false });
    setPeuples(INITIAL_PEUPLES);
    setView('onboarding');
  };

  if (view === 'onboarding') {
    return (
      <OnboardingScreen
        initialAge={progress.ageGroup}
        initialPeupleId={progress.selectedPeupleId || 'baoule'}
        onStart={handleOnboardingStart}
        onExistingAccount={handleExistingAccount}
      />
    );
  }

  if (view === 'lecon' || view === 'vocal') {
    const currentLesson = activeLesson || lessons[1] || lessons[0];
    return (
      <InteractiveLesson
        lesson={currentLesson}
        onComplete={handleLessonComplete}
        onExit={() => {
          setActiveLesson(null);
          setView('parcours');
        }}
      />
    );
  }

  if (view === 'admin' || view === 'parents') {
    return (
      <ParentsAdminSpace
        key={view}
        initialTab={view === 'admin' ? 'admin' : 'parents'}
        peuples={peuples}
        progress={progress}
        onUpdatePeupleStatus={handleUpdatePeupleStatus}
        onAddPeuple={handleAddPeuple}
        onUpdateParental={handleUpdateParental}
        onResetProgress={handleResetProgress}
        onBackToKids={() => setView('parcours')}
      />
    );
  }

  const headerTitle =
    view === 'peuples'
      ? 'Carte & Bibliothèque des Peuples'
      : view === 'peuple-detail'
      ? selectedPeuple.name
      : view === 'profil'
      ? 'Profil, Badges & Gaston'
      : "Parcours d'apprentissage";

  return (
    <AppShell
      currentView={view}
      headerTitle={headerTitle}
      progress={progress}
      onNavigate={handleNavigate}
      onOpenOnboarding={() => setView('onboarding')}
    >
      {view === 'parcours' && (
        <>
          {progress.ageGroup === '5-7' && (
            <PlayfulLearningHub ageGroup={progress.ageGroup} progress={progress} onCompleteGame={handleGameComplete} />
          )}
          <PeopleDailyPath
            peuple={peuples.find((peuple) => peuple.id === progress.selectedPeupleId) || INITIAL_PEUPLES[0]}
            progress={progress}
            onCompleteDay={handlePeopleDayComplete}
          />
          {progress.ageGroup !== '5-7' && (
            <PlayfulLearningHub ageGroup={progress.ageGroup} progress={progress} onCompleteGame={handleGameComplete} />
          )}
        </>
      )}

      {view === 'peuples' && (
        <PeoplesMapLibrary peuples={peuples} onOpenPeuple={handleOpenPeuple} />
      )}

      {view === 'peuple-detail' && (
        <PeupleDetailSheet
          peuple={selectedPeuple}
          onBack={() => setView('peuples')}
          onStartInteractiveCourse={handleStartCourseFromPeuple}
        />
      )}

      {view === 'profil' && (
        <ProfileBadgesGaston
          progress={progress}
          onSelectOutfit={handleSelectOutfit}
          onUpdateName={handleUpdateName}
          onChangeLanguageOrAge={() => setView('onboarding')}
        />
      )}
    </AppShell>
  );
}
