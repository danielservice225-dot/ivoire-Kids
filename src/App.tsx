import { useEffect, useMemo, useState } from 'react';
import { AppShell } from './components/AppShell';
import { AuthScreen } from './components/AuthScreen';
import { PeopleDailyPath } from './components/PeopleDailyPath';
import { InteractiveLesson } from './components/InteractiveLesson';
import { OnboardingScreen } from './components/OnboardingScreen';
import { ParentsAdminSpace } from './components/ParentsAdminSpace';
import { LearningPathAdmin } from './components/LearningPathAdmin';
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

const EMPTY_PROGRESS: UserProgress = {
  ...INITIAL_PROGRESS,
  name: 'Mon enfant',
  streakDays: 0,
  totalXp: 0,
  dailyXp: 0,
  completedLessonIds: [],
  chestClaimed: false,
  discoveredPeupleIds: [],
  spokenWordsCount: 0,
  wordsMastered: 0,
  history: [],
  onboarded: false,
};

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(EMPTY_PROGRESS);
  const [peuples, setPeuples] = useState<Peuple[]>(INITIAL_PEUPLES);
  const [parent, setParent] = useState<{ id: string; fullName: string; email: string; role: string } | null>(null);
  const [childId, setChildId] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [dataHydrated, setDataHydrated] = useState(false);

  const [view, setView] = useState<AppView>(() =>
    progress.onboarded ? 'parcours' : 'onboarding'
  );
  const [selectedPeupleId, setSelectedPeupleId] = useState<string>('baoule');
  const [activeLesson, setActiveLesson] = useState<LessonNode | null>(null);

  useEffect(() => {
    let active = true;
    const restoreSession = async () => {
      try {
        const response = await fetch('/api/auth/me', { credentials: 'same-origin' });
        if (!response.ok) return;
        const session = await response.json();
        if (!active) return;
        setParent(session.parent);
        const [childrenResponse, peuplesResponse] = await Promise.all([
          fetch('/api/children', { credentials: 'same-origin' }),
          fetch('/api/peuples'),
        ]);
        if (peuplesResponse.ok) {
          const catalogue = await peuplesResponse.json();
          if (Array.isArray(catalogue.peuples)) setPeuples(catalogue.peuples);
        }
        if (childrenResponse.ok) {
          const childrenData = await childrenResponse.json();
          const firstChild = childrenData.children?.[0];
          if (!firstChild) setProgress(EMPTY_PROGRESS);
          if (firstChild) {
            setChildId(firstChild.id);
            setProgress({
              ...EMPTY_PROGRESS,
              name: firstChild.name || EMPTY_PROGRESS.name,
              ageGroup: firstChild.ageGroup || EMPTY_PROGRESS.ageGroup,
              selectedPeupleId: firstChild.selectedPeupleId || EMPTY_PROGRESS.selectedPeupleId,
              onboarded: true,
            });
            const progressResponse = await fetch('/api/progress', { credentials: 'same-origin' });
            if (progressResponse.ok) {
              const saved = await progressResponse.json();
              if (saved.record?.progress && active) {
                setProgress(saved.record.progress as UserProgress);
                if ((saved.record.progress as UserProgress).onboarded) setView('parcours');
              }
            }
          }
        }
      } catch (error) {
        console.error('Session restoration failed', error);
      } finally {
        if (active) {
          setDataHydrated(true);
          setAuthLoading(false);
        }
      }
    };
    restoreSession();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!parent) return;
    fetch('/api/peuples')
      .then((response) => response.ok ? response.json() : null)
      .then((data) => {
        if (Array.isArray(data?.peuples)) setPeuples(data.peuples);
      })
      .catch((error) => console.error('Cultural catalogue load failed', error));
  }, [parent]);

  useEffect(() => {
    if (!childId || !dataHydrated) return;
    fetch('/api/progress', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ childId, progress }),
    }).catch((error) => console.error('Progress save failed', error));
  }, [progress, childId, dataHydrated]);

  useEffect(() => {
    if (!parent || parent.role !== 'admin' || !dataHydrated) return;
    fetch('/api/peuples', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ peuples }),
    }).catch((error) => console.error('Cultural catalogue save failed', error));
  }, [peuples, parent, dataHydrated]);

  const lessons = useMemo(
    () => getLessonsForLanguage(progress.selectedLanguage),
    [progress.selectedLanguage]
  );

  const selectedPeuple = useMemo(
    () => peuples.find((p) => p.id === selectedPeupleId) || peuples[0],
    [peuples, selectedPeupleId]
  );

  const handleOnboardingStart = async (age: AgeGroup, peupleId: string) => {
    const chosenPeuple = INITIAL_PEUPLES.find((peuple) => peuple.id === peupleId) || INITIAL_PEUPLES[0];
    const nextProgress = {
      ...progress,
      ageGroup: age,
      selectedLanguage: chosenPeuple.languageId,
      selectedPeupleId: chosenPeuple.id,
      onboarded: true,
    };
    setProgress(nextProgress);
    try {
      if (!childId) {
        const response = await fetch('/api/children', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'same-origin',
          body: JSON.stringify({ name: progress.name || 'Mon enfant', ageGroup: age, selectedPeupleId: chosenPeuple.id }),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Création du profil enfant impossible.');
        setChildId(data.child.id);
      }
    } catch (error) {
      console.error('Child profile creation failed', error);
      window.alert(error instanceof Error ? error.message : 'Impossible de créer le profil enfant.');
      return;
    }
    setView('parcours');
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' });
    setParent(null);
    setChildId(null);
    setProgress(EMPTY_PROGRESS);
    setDataHydrated(false);
    setView('onboarding');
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

  if (authLoading) {
    return <div className="min-h-screen flex items-center justify-center text-light-on-surface-variant">Chargement sécurisé…</div>;
  }

  if (!parent) {
    return <AuthScreen onAuthenticated={async (authenticatedParent, isNewAccount) => {
      setParent(authenticatedParent);
      if (isNewAccount) setProgress(EMPTY_PROGRESS);
      try {
        const [childrenResponse, peuplesResponse] = await Promise.all([
          fetch('/api/children', { credentials: 'same-origin' }),
          fetch('/api/peuples'),
        ]);
        if (peuplesResponse.ok) {
          const catalogue = await peuplesResponse.json();
          if (Array.isArray(catalogue.peuples)) setPeuples(catalogue.peuples);
        }
        if (childrenResponse.ok) {
          const childrenData = await childrenResponse.json();
          const firstChild = childrenData.children?.[0];
          if (firstChild) {
            setChildId(firstChild.id);
            setProgress((prev) => ({
              ...prev,
              name: firstChild.name || prev.name,
              ageGroup: firstChild.ageGroup || prev.ageGroup,
              selectedPeupleId: firstChild.selectedPeupleId || prev.selectedPeupleId,
            }));
            const savedResponse = await fetch('/api/progress', { credentials: 'same-origin' });
            if (savedResponse.ok) {
              const saved = await savedResponse.json();
              if (saved.record?.progress) {
                setProgress(saved.record.progress as UserProgress);
                if ((saved.record.progress as UserProgress).onboarded) setView('parcours');
              }
            }
          }
        }
      } catch (error) {
        console.error('Initial account data load failed', error);
      } finally {
        setDataHydrated(true);
      }
    }} />;
  }

  if (view === 'onboarding') {
    return (
      <OnboardingScreen
        initialAge={progress.ageGroup}
        initialPeupleId={progress.selectedPeupleId || 'baoule'}
        onStart={handleOnboardingStart}
        onLogout={handleLogout}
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

  if (view === 'admin-parcours') {
    if (parent.role !== 'admin') return <div className="min-h-screen flex items-center justify-center p-6 text-center"><div><h1 className="text-xl font-semibold">Accès réservé</h1><p className="mt-2">Cette page est réservée aux administrateurs Ivoire Kids.</p><button className="mt-4 rounded-md bg-light-primary px-4 py-2 text-white" onClick={() => setView('parcours')}>Retour au parcours</button></div></div>;
    return <LearningPathAdmin peuples={peuples} onBack={() => setView('parcours')} onLogout={handleLogout} />;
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
        onLogout={handleLogout}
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
      onLogout={handleLogout}
      isAdmin={parent.role === 'admin'}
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
