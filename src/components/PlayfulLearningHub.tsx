import React, { useMemo, useState } from 'react';
import { AgeGroup, UserProgress } from '../types/ivoire';
import { playSuccessChime } from '../utils/audio';

interface PlayfulLearningHubProps {
  ageGroup: AgeGroup;
  progress: UserProgress;
  onCompleteGame: (gameId: string, xp: number) => void;
}

const ACTIVITIES = [
  { id: 'gaston-memory', title: 'Mémoire de Gaston', description: 'Retrouve les paires d’objets culturels.', icon: 'extension', xp: 10 },
  { id: 'gaston-observe', title: 'Observe et découvre', description: 'Choisis le bon objet parmi les images.', icon: 'visibility', xp: 10 },
  { id: 'gaston-count', title: 'Compte avec Gaston', description: 'Compte les objets et trouve le bon nombre.', icon: 'looks_3', xp: 10 },
];

const OBJECTS = [
  { name: 'Balafon', icon: 'music_note' },
  { name: 'Calebasse', icon: 'circle' },
  { name: 'Pagne', icon: 'checkroom' },
  { name: 'Tambour', icon: 'album' },
];

export const PlayfulLearningHub: React.FC<PlayfulLearningHubProps> = ({ ageGroup, progress, onCompleteGame }) => {
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const [round, setRound] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);

  const isYoungLearner = ageGroup === '5-7';
  const game = ACTIVITIES.find((item) => item.id === activeGame);
  const questions = useMemo(() => [
    { prompt: 'Quel objet sert à faire de la musique ?', answer: 'Balafon', options: ['Balafon', 'Pagne', 'Calebasse'] },
    { prompt: 'Quel objet est un vêtement ?', answer: 'Pagne', options: ['Tambour', 'Pagne', 'Balafon'] },
    { prompt: 'Quel objet est un instrument à percussion ?', answer: 'Tambour', options: ['Calebasse', 'Tambour', 'Pagne'] },
  ], []);
  const current = questions[round];

  const startGame = (id: string) => {
    setActiveGame(id);
    setRound(0);
    setScore(0);
    setFeedback(null);
    setFinished(false);
  };

  const answer = (choice: string) => {
    if (!current || feedback) return;
    const correct = choice === current.answer;
    if (correct) setScore((value) => value + 1);
    setFeedback(correct ? 'Bravo ! Gaston est fier de toi.' : 'Bien essayé ! Regarde l’indice et réessaie.');
  };

  const next = () => {
    if (round < questions.length - 1) {
      setRound((value) => value + 1);
      setFeedback(null);
      return;
    }
    setFinished(true);
    playSuccessChime();
    if (game) onCompleteGame(game.id, game.xp);
  };

  const completed = (id: string) => progress.completedLessonIds.includes(`game:${id}`);

  return (
    <section className="max-w-6xl w-full mx-auto px-gutter-md lg:px-gutter-lg pb-gutter-lg">
      <div className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">Apprendre en jouant</span>
            <h2 className="font-display text-headline-md text-light-on-surface">{isYoungLearner ? 'Les jeux de Gaston' : 'Défis ludiques'}</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {isYoungLearner ? 'De petites missions avec des images, des sons et des découvertes.' : 'Révise les découvertes culturelles avec de petits défis.'}
            </p>
          </div>
          <span className="material-symbols-outlined text-headline-lg text-light-primary" aria-hidden="true">sports_esports</span>
        </div>

        {!activeGame && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
            {ACTIVITIES.map((item) => (
              <button key={item.id} type="button" onClick={() => startGame(item.id)}
                className="text-left bg-light-surface-container-low border-2 border-light-outline-variant hover:border-light-primary rounded-lg p-gutter-md flex flex-col gap-gutter-sm transition-colors cursor-pointer">
                <div className="flex items-center justify-between">
                  <span className="w-11 h-11 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-title-lg">{item.icon}</span>
                  </span>
                  <span className="font-label text-label-sm text-light-secondary">{completed(item.id) ? 'Déjà joué' : `+${item.xp} XP`}</span>
                </div>
                <span className="font-title text-title-md text-light-on-surface">{item.title}</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">{item.description}</span>
              </button>
            ))}
          </div>
        )}

        {activeGame && game && !finished && current && (
          <div className="rounded-lg bg-light-surface-container-low border-2 border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-sm text-light-primary">{game.title}</span>
              <span className="font-label text-label-sm text-light-on-surface-variant">Question {round + 1} / {questions.length}</span>
            </div>
            <h3 className="font-title text-title-lg text-light-on-surface text-center">{current.prompt}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
              {current.options.map((option) => {
                const object = OBJECTS.find((item) => item.name === option);
                return (
                  <button key={option} type="button" disabled={!!feedback} onClick={() => answer(option)}
                    className="min-h-28 bg-light-surface-container-lowest border-2 border-b-4 border-light-outline-variant hover:border-light-primary disabled:opacity-75 rounded-lg p-gutter-md flex flex-col items-center justify-center gap-2 cursor-pointer">
                    <span className="material-symbols-outlined text-display-lg-mobile text-light-primary">{object?.icon || 'help'}</span>
                    <span className="font-title text-title-md text-light-on-surface">{option}</span>
                  </button>
                );
              })}
            </div>
            {feedback && (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-gutter-sm bg-light-secondary-container rounded-md p-gutter-md">
                <p className="font-title text-title-md text-light-on-secondary-container">{feedback}</p>
                <button type="button" onClick={next} className="px-gutter-lg py-2.5 rounded-md bg-light-secondary text-light-on-secondary border-2 border-b-4 border-light-on-secondary-container font-label cursor-pointer">
                  {round === questions.length - 1 ? 'Terminer' : 'Continuer'}
                </button>
              </div>
            )}
            <button type="button" onClick={() => setActiveGame(null)} className="self-start font-label text-label-sm text-light-on-surface-variant underline">Quitter le jeu</button>
          </div>
        )}

        {activeGame && finished && (
          <div className="rounded-lg bg-light-secondary-container p-gutter-lg flex flex-col items-center text-center gap-gutter-sm">
            <span className="material-symbols-outlined text-display-lg-mobile text-light-secondary">workspace_premium</span>
            <h3 className="font-display text-headline-md text-light-on-secondary-container">Mission terminée !</h3>
            <p className="font-body text-body-md text-light-on-secondary-container">Tu as trouvé {score} réponse(s) sur {questions.length}. Tu gagnes {game?.xp ?? 0} XP.</p>
            <button type="button" onClick={() => setActiveGame(null)} className="px-gutter-lg py-2.5 rounded-md bg-light-secondary text-light-on-secondary border-2 border-b-4 border-light-on-secondary-container font-label cursor-pointer">Retour aux jeux</button>
          </div>
        )}
      </div>
    </section>
  );
};
