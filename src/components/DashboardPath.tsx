import React, { useState } from 'react';
import { ASSETS, WORLDS } from '../data/ivoireData';
import { AppView, LessonNode, UserProgress, WorldItem } from '../types/ivoire';
import { playSuccessChime, speakWord } from '../utils/audio';

interface DashboardPathProps {
  progress: UserProgress;
  lessons: LessonNode[];
  onStartLesson: (lesson: LessonNode) => void;
  onClaimChest: () => void;
  onNavigate: (view: AppView) => void;
}

export const DashboardPath: React.FC<DashboardPathProps> = ({
  progress,
  lessons,
  onStartLesson,
  onClaimChest,
  onNavigate,
}) => {
  const [selectedGuide, setSelectedGuide] = useState<WorldItem | null>(null);
  const [chestToast, setChestToast] = useState<string | null>(null);

  const firstName = progress.name.split(' ')[0] || 'Aya';
  const dailyPct = Math.min(100, Math.round((progress.dailyXp / progress.dailyGoalXp) * 100));

  const lesson1 = lessons[0];
  const lesson2 = lessons[1];
  const lesson3 = lessons[2];
  const examLesson = lessons[3];

  const l1Done = progress.completedLessonIds.includes(`${progress.selectedLanguage}:${lesson1.id}`);
  const l2Done = progress.completedLessonIds.includes(`${progress.selectedLanguage}:${lesson2.id}`);
  const l3Done = progress.completedLessonIds.includes(`${progress.selectedLanguage}:${lesson3.id}`);
  const examUnlocked = l1Done && l2Done && l3Done;
  const chestReady = l1Done && l2Done;

  const handleChestClick = () => {
    if (progress.chestClaimed) {
      setChestToast('Tu as déjà ouvert le Coffre du Monde 1 (+25 XP) !');
      setTimeout(() => setChestToast(null), 3000);
      return;
    }
    if (!chestReady) {
      setChestToast('Termine la leçon 2 pour ouvrir le Coffre du Monde 1 !');
      setTimeout(() => setChestToast(null), 3000);
      return;
    }
    playSuccessChime();
    onClaimChest();
    setChestToast('Bravo ! Tu as débloqué le Coffre du Monde 1 (+25 XP) !');
    setTimeout(() => setChestToast(null), 3500);
  };

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-gutter-md lg:px-gutter-lg py-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg pb-24 lg:pb-gutter-lg">
      {/* Center Column: 8 Worlds Progression Path */}
      <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
        {/* Active World Banner (Monde 1) */}
        <section className="bg-light-primary text-light-on-primary rounded-lg p-gutter-lg border-2 border-b-4 border-light-primary-container flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-on-primary-container">
              Monde 1 • Niveau 1 Découverte ({progress.selectedLanguage})
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-light-on-primary text-balance">
              Découvrir la Côte d'Ivoire
            </h1>
            <p className="font-body text-body-md text-light-on-primary-container">
              Salutations en {progress.selectedLanguage.toLowerCase()}, régions et premiers mots du quotidien.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSelectedGuide(WORLDS[0])}
            className="shrink-0 inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest text-light-primary border-2 border-b-4 border-light-outline-variant font-label transition-transform duration-150 active:translate-y-0.5 hover:brightness-95 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              menu_book
            </span>
            <span className="text-label-lg whitespace-nowrap">Guide du monde</span>
          </button>
        </section>

        {/* Winding Lesson Path */}
        <section
          aria-label="Leçons du Monde 1"
          className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-lg flex flex-col items-center gap-gutter-lg relative"
        >
          {/* Lesson Node 1 */}
          <div className="flex flex-col items-center gap-gutter-xs">
            <button
              type="button"
              onClick={() => onStartLesson(lesson1)}
              className={`w-20 h-20 rounded-full border-4 border-b-4 flex items-center justify-center transition-transform duration-150 hover:scale-105 active:translate-y-0.5 cursor-pointer ${
                l1Done
                  ? 'bg-light-secondary text-light-on-secondary border-light-on-secondary-container'
                  : 'bg-light-primary text-light-on-primary border-light-primary-container'
              }`}
              aria-label={`Leçon 1 : ${lesson1.title}`}
            >
              <span className="material-symbols-outlined material-symbols-filled text-headline-lg" aria-hidden="true">
                {l1Done ? 'check' : 'waving_hand'}
              </span>
            </button>
            <span className="font-title text-title-md text-light-on-surface text-center">
              {lesson1.title}
            </span>
            <span className="font-label text-label-sm text-light-secondary">
              {l1Done ? `Terminée • ${lesson1.durationMin} min` : `Disponible • ${lesson1.durationMin} min`}
            </span>
          </div>

          {/* Lesson Node 2: Active / Current */}
          <div className="flex flex-col items-center gap-gutter-sm sm:translate-x-10">
            {!l2Done && (
              <div className="px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">
                Leçon en cours
              </div>
            )}
            <button
              type="button"
              disabled={!l1Done}
              onClick={() => l1Done && onStartLesson(lesson2)}
              className={`w-24 h-24 rounded-full border-4 flex items-center justify-center transition-transform duration-150 hover:scale-105 active:translate-y-0.5 ${!l1Done ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${
                l2Done
                  ? 'bg-light-secondary text-light-on-secondary border-light-on-secondary-container'
                  : 'bg-light-primary text-light-on-primary border-light-primary-container ring-4 ring-light-surface-variant'
              }`}
              aria-label={`Leçon 2 : ${lesson2.title}`}
            >
              <span className="material-symbols-outlined material-symbols-filled text-display-lg-mobile" aria-hidden="true">
                {l2Done ? 'check' : 'mic'}
              </span>
            </button>
            <span className="font-title text-title-lg text-light-on-surface text-center">
              {lesson2.title}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant text-center">
              {l2Done ? `Terminée • +${lesson2.xpReward} XP` : lesson2.subtitle}
            </span>
          </div>

          {/* Lesson Node 3: Unlocked Practice */}
          <div className="flex flex-col items-center gap-gutter-xs sm:-translate-x-10">
            <button
              type="button"
              disabled={!l2Done}
              onClick={() => l2Done && onStartLesson(lesson3)}
              className={`w-20 h-20 rounded-full border-4 flex items-center justify-center transition-transform duration-150 hover:scale-105 active:translate-y-0.5 ${!l2Done ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${
                l3Done
                  ? 'bg-light-secondary text-light-on-secondary border-light-on-secondary-container'
                  : 'bg-light-tertiary text-light-on-tertiary border-light-tertiary-container'
              }`}
              aria-label={`Leçon 3 : ${lesson3.title}`}
            >
              <span className="material-symbols-outlined material-symbols-filled text-headline-lg" aria-hidden="true">
                {l3Done ? 'check' : 'palette'}
              </span>
            </button>
            <span className="font-title text-title-md text-light-on-surface text-center">
              {lesson3.title}
            </span>
            <span className="font-label text-label-sm text-light-tertiary">
              {l3Done ? `Terminée • +${lesson3.xpReward} XP` : lesson3.subtitle}
            </span>
          </div>

          {/* Treasure Chest */}
          <div className="flex flex-col items-center gap-gutter-xs">
            <button
              type="button"
              onClick={handleChestClick}
              className={`w-16 h-16 rounded-lg border-2 border-b-4 flex items-center justify-center transition-transform duration-150 hover:scale-105 active:translate-y-0.5 cursor-pointer ${
                progress.chestClaimed
                  ? 'bg-light-secondary-container border-light-secondary'
                  : 'bg-light-surface-container border-sunny-yellow'
              }`}
              aria-label="Coffre du Monde 1"
            >
              <span
                className={`material-symbols-outlined material-symbols-filled text-headline-lg ${
                  progress.chestClaimed ? 'text-light-secondary' : 'text-sunny-yellow'
                }`}
                aria-hidden="true"
              >
                {progress.chestClaimed ? 'verified' : 'redeem'}
              </span>
            </button>
            <span className="font-label text-label-md text-light-on-surface-variant">
              {progress.chestClaimed ? 'Coffre ouvert (+25 XP)' : 'Coffre du Monde 1'}
            </span>
            {chestToast && (
              <div className="mt-1 px-3 py-1.5 rounded-md bg-light-surface-container border border-light-primary text-body-sm text-light-on-surface text-center">
                {chestToast}
              </div>
            )}
          </div>

          {/* Lesson Node 4: Exam */}
          <div className="flex flex-col items-center gap-gutter-xs">
            <button
              type="button"
              disabled={!examUnlocked}
              onClick={() => examUnlocked && onStartLesson(examLesson)}
              className={`w-20 h-20 rounded-full border-2 flex items-center justify-center transition-transform duration-150 ${
                examUnlocked
                  ? 'bg-ivorian-orange text-light-on-primary border-b-4 border-light-primary hover:scale-105 cursor-pointer'
                  : 'bg-light-surface-container-high text-light-on-surface-variant border-light-outline-variant cursor-not-allowed opacity-60'
              }`}
              aria-label={examUnlocked ? 'Lancer Examen : Grand Voyageur' : 'Examen du Monde 1 verrouillé'}
            >
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                {examUnlocked ? 'workspace_premium' : 'lock'}
              </span>
            </button>
            <span
              className={`font-title text-title-md text-center ${
                examUnlocked ? 'text-light-on-surface' : 'text-light-on-surface-variant'
              }`}
            >
              {examLesson.title}
            </span>
            {!examUnlocked && (
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Termine les 3 leçons pour débloquer
              </span>
            )}
          </div>
        </section>

        {/* Next Worlds Preview (Mondes 2 à 8) */}
        <section className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Les 8 Mondes d'Ivoire Kids
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {WORLDS.slice(1).map((world) => (
              <button
                key={world.id}
                type="button"
                onClick={() => {
                  if (world.id === 'monde-2') {
                    onNavigate('peuples');
                  } else {
                    setSelectedGuide(world);
                  }
                }}
                className="bg-light-surface-container-lowest border-2 border-light-outline-variant hover:border-light-primary rounded-lg p-gutter-md flex items-center justify-between gap-gutter-sm text-left transition-colors cursor-pointer"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <span className={`font-label text-label-sm ${world.accentClass}`}>
                    {world.badgeLabel}
                  </span>
                  <h3 className="font-title text-title-md text-light-on-surface">
                    {world.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {world.description}
                  </p>
                </div>
                <span className={`material-symbols-outlined text-headline-md shrink-0 ${world.accentClass}`} aria-hidden="true">
                  {world.icon}
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Right Column: Gaston AI + Daily Challenge + Progress */}
      <aside className="lg:col-span-4 flex flex-col gap-gutter-md">
        {/* Gaston AI Tutor Card */}
        <article className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <img
              src={ASSETS.gastonMascot}
              alt="Gaston AI tuteur"
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-full object-cover border-2 border-ivorian-orange shrink-0 bg-light-surface-container-low"
            />
            <div className="flex flex-col">
              <span className="font-label text-label-sm text-light-primary">
                Tuteur Gaston AI
              </span>
              <h2 className="font-title text-title-lg text-light-on-surface">
                Besoin d'aide ?
              </h2>
            </div>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant">
            « Bonjour {firstName} ! Veux-tu pratiquer les salutations en {progress.selectedLanguage.toLowerCase()} ou écouter un conte sénoufo ? »
          </p>
          <button
            type="button"
            onClick={() => onNavigate('vocal')}
            className="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-md bg-light-tertiary text-light-on-tertiary border-2 border-b-4 border-light-tertiary-container font-label transition-transform duration-150 active:translate-y-0.5 hover:brightness-110 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              record_voice_over
            </span>
            <span className="text-label-lg whitespace-nowrap">Parler avec Gaston</span>
          </button>
        </article>

        {/* Daily Goal Card */}
        <article className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-lg text-light-on-surface">
              Objectif du jour
            </h2>
            <span className="font-mono text-mono-md text-light-primary tabular-nums">
              {progress.dailyXp} / {progress.dailyGoalXp} XP
            </span>
          </div>
          <div className="w-full h-3 rounded-full bg-light-surface-container overflow-hidden">
            <div
              className="h-full rounded-full bg-ivorian-green transition-all duration-300"
              style={{ width: `${dailyPct}%` }}
            />
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            {progress.dailyXp >= progress.dailyGoalXp
              ? 'Objectif du jour atteint ! Tu as débloqué ton badge quotidien.'
              : "Plus qu'une petite leçon de 4 minutes pour débloquer ton badge du jour !"}
          </p>
        </article>

        {/* Weekly Challenge Card */}
        <article className="bg-light-surface-container-low border-2 border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined material-symbols-filled text-sunny-yellow text-headline-md" aria-hidden="true">
              stars
            </span>
            <h2 className="font-title text-title-md text-light-on-surface">
              Défi de la semaine
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface">
            Découvre 3 peuples de la famille Akan et prononce 5 mots à voix haute.
          </p>
          <div className="flex items-center justify-between pt-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Progression : {Math.min(3, progress.discoveredPeupleIds.length)} / 3 peuples
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
              +50 XP
            </span>
          </div>
        </article>
      </aside>

      {/* World Guide Modal */}
      {selectedGuide && (
        <div
          className="fixed inset-0 z-50 bg-light-on-surface/50 flex items-center justify-center p-gutter-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
        >
          <div className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md shadow-xl">
            <div className="flex items-start justify-between gap-gutter-sm">
              <div className="flex flex-col gap-1">
                <span className={`font-label text-label-sm ${selectedGuide.accentClass}`}>
                  {selectedGuide.badgeLabel}
                </span>
                <h2 id="guide-modal-title" className="font-display text-headline-md text-light-on-surface">
                  {selectedGuide.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedGuide(null)}
                aria-label="Fermer le guide"
                className="w-9 h-9 rounded-full bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md">close</span>
              </button>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant">
              {selectedGuide.guideSummary}
            </p>

            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-primary">
                Mots & thèmes clés à écouter :
              </span>
              <div className="flex flex-col gap-2 pt-1">
                {selectedGuide.keyWords.map((kw) => (
                  <div key={kw} className="flex items-center justify-between gap-2">
                    <span className="font-title text-title-md text-light-on-surface">{kw}</span>
                    <button
                      type="button"
                      onClick={() => speakWord(kw.split('(')[0].trim())}
                      className="w-8 h-8 rounded-full bg-sky-blue text-light-on-primary flex items-center justify-center shrink-0 cursor-pointer"
                      aria-label={`Écouter ${kw}`}
                    >
                      <span className="material-symbols-outlined text-title-md">volume_up</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                const target = selectedGuide.id === 'monde-1' ? lesson2 : null;
                setSelectedGuide(null);
                if (target) onStartLesson(target);
              }}
              className="w-full py-3 rounded-md bg-light-primary text-light-on-primary border-2 border-b-4 border-light-primary-container font-label text-label-lg cursor-pointer"
            >
              {selectedGuide.id === 'monde-1' ? 'Lancer la leçon avec Gaston' : 'Compris, merci Gaston !'}
            </button>
          </div>
        </div>
      )}
    </main>
  );
};
