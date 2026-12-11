import React, { useEffect, useMemo, useState } from 'react';
import { Peuple, UserProgress } from '../types/ivoire';
import { getPeoplePath, PEOPLE_PATH_SOURCE_LINKS, PEOPLE_SPECIFIC_SOURCES } from '../data/peopleLearningPaths';
import { playSuccessChime } from '../utils/audio';

interface Props {
  peuple: Peuple;
  progress: UserProgress;
  onCompleteDay: (peupleId: string, day: number, xp: number) => void;
}

export const PeopleDailyPath: React.FC<Props> = ({ peuple, progress, onCompleteDay }) => {
  const defaultPath = useMemo(() => getPeoplePath(peuple), [peuple]);
  const [customPath, setCustomPath] = useState<ReturnType<typeof getPeoplePath> | null>(null);
  const path = customPath && customPath.length ? customPath : defaultPath;

  useEffect(() => {
    let active = true;
    setCustomPath(null);
    fetch(`/api/learning-path-content?peupleId=${encodeURIComponent(peuple.id)}`, { credentials: 'same-origin' })
      .then(async (response) => response.ok ? response.json() : null)
      .then((data) => {
        if (active && Array.isArray(data?.lessons) && data.lessons.length) setCustomPath(data.lessons);
      })
      .catch((error) => console.error('Custom learning path load failed', error));
    return () => { active = false; };
  }, [peuple.id]);
  const sources = [...PEOPLE_PATH_SOURCE_LINKS, ...(PEOPLE_SPECIFIC_SOURCES[peuple.id] || [])];
  const prefix = `people:${peuple.id}:day:`;
  const completed = path.map((_, index) => progress.completedLessonIds.includes(prefix + (index + 1)));
  const nextIndex = completed.findIndex((done) => !done);
  const currentIndex = nextIndex === -1 ? path.length - 1 : nextIndex;
  const day = path[currentIndex] || defaultPath[0];
  const today = new Date().toLocaleDateString('en-CA');
  const alreadyLearnedToday = progress.lastDailyLessonDate === today && progress.lastDailyPeupleId === peuple.id;
  const [showLesson, setShowLesson] = useState(false);
  const [choice, setChoice] = useState('');
  const [feedback, setFeedback] = useState('');
  const [audioMessage, setAudioMessage] = useState('');
  const isEarlyReader = progress.ageGroup === '5-7';

  useEffect(() => () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
  }, []);

  const readLesson = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setAudioMessage('La lecture audio n’est pas disponible sur cet appareil.');
      return;
    }
    window.speechSynthesis.cancel();
    const narration = new SpeechSynthesisUtterance(`${day.title}. ${day.objective}. ${day.discovery}. Mission : ${day.activity}.`);
    narration.lang = 'fr-FR';
    narration.rate = isEarlyReader ? 0.82 : 0.94;
    narration.onstart = () => setAudioMessage('Lecture audio en cours…');
    narration.onend = () => setAudioMessage('Lecture terminée.');
    narration.onerror = () => setAudioMessage('La lecture audio a rencontré un problème sur cet appareil.');
    window.speechSynthesis.speak(narration);
  };

  const submit = () => {
    if (choice !== day.answer) {
      setFeedback('Pas encore ! Relis la découverte et essaie une autre réponse.');
      return;
    }
    setFeedback('Bravo ! Tu as compris cette étape.');
    playSuccessChime();
    onCompleteDay(peuple.id, currentIndex + 1, 20);
    setShowLesson(false);
    setChoice('');
  };

  const allDone = completed.every(Boolean);
  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-gutter-md lg:px-gutter-lg py-gutter-lg flex flex-col gap-gutter-lg pb-24">
      <section className="bg-light-primary text-light-on-primary rounded-lg p-gutter-lg border-2 border-b-4 border-light-primary-container flex flex-col gap-gutter-sm">
        <span className="font-label text-label-sm uppercase tracking-wider text-light-on-primary-container">Parcours culturel personnel • {peuple.family}</span>
        <h1 className="font-display text-display-lg-mobile lg:text-headline-lg">À la découverte du peuple {peuple.name.replace(/^Peuple /, '')}</h1>
        <p className="font-body text-body-md text-light-on-primary-container">Tu gardes ce peuple comme fil conducteur. Chaque journée apporte une nouvelle découverte, sans te faire changer de peuple automatiquement.</p>
        <div className="flex items-center justify-between gap-3">
          <span className="font-label text-label-sm">Progression : {completed.filter(Boolean).length} / {path.length} étapes</span>
          <span className="font-label text-label-sm">+20 XP par jour</span>
        </div>
        <div className="h-3 rounded-full bg-light-on-primary/20 overflow-hidden"><div className="h-full bg-light-on-primary transition-all" style={{ width: `${completed.filter(Boolean).length / path.length * 100}%` }} /></div>
      </section>

      <section className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-2">
          <div><span className="font-label text-label-sm text-light-secondary">Ton étape actuelle</span><h2 className="font-title text-title-lg text-light-on-surface">Jour {currentIndex + 1} — {day.title}</h2></div>
          <span className="material-symbols-outlined text-headline-lg text-light-primary">auto_stories</span>
        </div>
        <p className="font-label text-label-sm text-light-secondary">{day.theme}</p>
        <p className="font-body text-body-md text-light-on-surface-variant">{day.objective}</p>
        <div className="rounded-md bg-light-surface-container-low p-gutter-md flex flex-col gap-2">
          <h3 className="font-title text-title-md text-light-on-surface">La découverte de Gaston</h3>
          <p className="font-body text-body-md text-light-on-surface">{day.discovery}</p>
          <button type="button" onClick={readLesson} className="self-start mt-2 px-3 py-2 rounded-md border border-light-outline-variant font-label text-label-sm text-light-primary">▶ Écouter la leçon</button>
          {audioMessage && <p role="status" className="font-body text-body-sm text-light-secondary">{audioMessage} La voix est une synthèse vocale française de l’appareil, pas un enregistrement traditionnel.</p>}
          {day.source && <p className="font-body text-body-sm text-light-secondary">Source de cette découverte : <a className="underline text-light-primary" href={day.source.url} target="_blank" rel="noreferrer">{day.source.label}</a></p>}
        </div>
        <div className="rounded-md border border-light-outline-variant p-gutter-md">
          <h3 className="font-title text-title-md text-light-on-surface">{isEarlyReader ? 'Le jeu de Gaston' : 'Ta mission'}</h3>
          <p className="font-body text-body-md text-light-on-surface-variant">{isEarlyReader ? `Avec un adulte, fais cette petite mission : ${day.activity}` : day.activity}</p>
        </div>
        {alreadyLearnedToday && !completed[currentIndex] && <p className="font-label text-label-sm text-light-secondary">Tu as déjà validé une étape aujourd’hui. Reviens demain pour la suite de ton parcours.</p>}
        {allDone && <p className="font-label text-label-sm text-light-secondary">Bravo ! Tu as terminé les 28 jours de ce parcours. Les prochaines étapes seront ajoutées après leur vérification documentaire.</p>}
        {!allDone && !completed[currentIndex] && !alreadyLearnedToday && <button type="button" onClick={() => { setShowLesson(true); setFeedback(''); }} className="self-start px-gutter-lg py-3 rounded-md bg-light-primary text-light-on-primary border-2 border-b-4 border-light-primary-container font-label cursor-pointer">Commencer le défi du jour</button>}
        {completed[currentIndex] && <p className="font-label text-label-sm text-light-secondary">Étape déjà terminée. Continue demain pour découvrir la suite.</p>}
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
        {path.map((item, index) => (
          <article key={item.title} className="rounded-lg border-2 border-light-outline-variant bg-light-surface-container-lowest p-gutter-md flex items-center gap-gutter-sm">
            <span className={`w-10 h-10 rounded-full flex items-center justify-center ${completed[index] ? 'bg-light-secondary text-light-on-secondary' : index === currentIndex ? 'bg-light-primary text-light-on-primary' : 'bg-light-surface-container text-light-on-surface-variant'}`}>
              <span className="material-symbols-outlined">{completed[index] ? 'check' : index + 1 > currentIndex + 1 ? 'lock' : 'auto_stories'}</span>
            </span>
            <div><span className="font-label text-label-sm text-light-secondary">Jour {index + 1}</span><h3 className="font-title text-title-md text-light-on-surface">{item.title}</h3><p className="font-body text-body-sm text-light-on-surface-variant">{completed[index] ? 'Terminé' : index === currentIndex ? 'À découvrir' : 'À venir'}</p></div>
          </article>
        ))}
      </section>

      <section className="rounded-lg bg-light-surface-container-low p-gutter-lg flex flex-col gap-2">
        <h2 className="font-title text-title-md text-light-on-surface">Sources pour approfondir</h2>
        <p className="font-body text-body-sm text-light-on-surface-variant">Ces références sont sélectionnées pour le peuple choisi. Elles servent de base de recherche ; les mots, pratiques et récits locaux doivent encore être recoupés avec des locuteurs, chercheurs et personnes des communautés concernées avant publication définitive.</p>
        <ul className="list-disc pl-5 flex flex-col gap-1">{sources.map((source) => <li key={source.url}><a className="text-light-primary underline font-body text-body-sm" href={source.url} target="_blank" rel="noreferrer">{source.label}</a></li>)}</ul>
      </section>

      {showLesson && (
        <div className="fixed inset-0 z-50 bg-light-on-surface/60 flex items-center justify-center p-gutter-md" role="dialog" aria-modal="true" aria-labelledby="daily-quiz-title">
          <div className="max-w-lg w-full rounded-lg bg-light-surface-container-lowest border-2 border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex justify-between items-center gap-2"><span className="font-label text-label-sm text-light-secondary">{isEarlyReader ? 'Petit jeu de Gaston' : 'Défi du jour'} • +20 XP</span><button type="button" onClick={() => setShowLesson(false)} aria-label="Fermer" className="w-9 h-9 rounded-full bg-light-surface-container flex items-center justify-center"><span className="material-symbols-outlined">close</span></button></div>
            <h2 id="daily-quiz-title" className="font-display text-headline-md text-light-on-surface">{day.question}</h2>
            <div className="flex flex-col gap-2">{day.choices.map((item) => <button type="button" key={item} onClick={() => { setChoice(item); setFeedback(''); }} className={`text-left rounded-md border-2 p-gutter-md font-body text-body-md ${choice === item ? 'border-light-primary bg-light-surface-container' : 'border-light-outline-variant'}`}>{item}</button>)}</div>
            {feedback && <p role="status" className="font-label text-label-sm text-light-secondary">{feedback}</p>}
            <button type="button" disabled={!choice} onClick={submit} className="px-gutter-lg py-3 rounded-md bg-light-primary text-light-on-primary font-label disabled:opacity-50">Valider ma réponse</button>
          </div>
        </div>
      )}
    </main>
  );
};
