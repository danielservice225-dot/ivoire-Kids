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
  { name: 'Balafon', icon: 'music_note', pair: 'instrument' },
  { name: 'Calebasse', icon: 'circle', pair: 'calebasse' },
  { name: 'Pagne', icon: 'checkroom', pair: 'textile' },
  { name: 'Tambour', icon: 'album', pair: 'tambour' },
];

const MEMORY_CARDS = [
  { id: 1, label: 'Balafon', icon: 'music_note', pair: 'instrument' },
  { id: 2, label: 'Instrument', icon: 'music_note', pair: 'instrument' },
  { id: 3, label: 'Calebasse', icon: 'circle', pair: 'calebasse' },
  { id: 4, label: 'Récipient', icon: 'circle', pair: 'calebasse' },
  { id: 5, label: 'Pagne', icon: 'checkroom', pair: 'textile' },
  { id: 6, label: 'Tissu', icon: 'checkroom', pair: 'textile' },
  { id: 7, label: 'Tambour', icon: 'album', pair: 'tambour' },
  { id: 8, label: 'Percussion', icon: 'album', pair: 'tambour' },
];

const OBSERVE_QUESTIONS = [
  { prompt: 'Quel objet sert à faire de la musique ?', answer: 'Balafon', options: ['Balafon', 'Pagne', 'Calebasse'] },
  { prompt: 'Quel objet est un vêtement ?', answer: 'Pagne', options: ['Tambour', 'Pagne', 'Balafon'] },
  { prompt: 'Quel objet est un instrument à percussion ?', answer: 'Tambour', options: ['Calebasse', 'Tambour', 'Pagne'] },
];

const COUNT_QUESTIONS = [
  { prompt: 'Combien de calebasses vois-tu ?', answer: '2', icon: 'circle', count: 2, options: ['1', '2', '3'] },
  { prompt: 'Combien de tambours vois-tu ?', answer: '3', icon: 'album', count: 3, options: ['1', '2', '3'] },
  { prompt: 'Combien de pagnes vois-tu ?', answer: '1', icon: 'checkroom', count: 1, options: ['1', '2', '3'] },
];

export const PlayfulLearningHub: React.FC<PlayfulLearningHubProps> = ({ ageGroup, progress, onCompleteGame }) => {
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const [round, setRound] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [memoryChoice, setMemoryChoice] = useState<number[]>([]);
  const [memoryMatched, setMemoryMatched] = useState<string[]>([]);
  const [memoryMessage, setMemoryMessage] = useState('');

  const isYoungLearner = ageGroup === '5-7';
  const game = ACTIVITIES.find((item) => item.id === activeGame);
  const questions = useMemo<Array<{ prompt: string; answer: string; options: string[]; icon?: string; count?: number }>>(() => activeGame === 'gaston-count' ? COUNT_QUESTIONS : OBSERVE_QUESTIONS, [activeGame]);
  const current = questions[round];

  const startGame = (id: string) => {
    setActiveGame(id);
    setRound(0);
    setScore(0);
    setFeedback(null);
    setFinished(false);
    setMemoryChoice([]);
    setMemoryMatched([]);
    setMemoryMessage('');
  };

  const completeGame = () => {
    if (!game) return;
    setFinished(true);
    playSuccessChime();
    onCompleteGame(game.id, game.xp);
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
    completeGame();
  };

  const chooseMemoryCard = (card: (typeof MEMORY_CARDS)[number]) => {
    if (memoryMatched.includes(card.pair) || memoryChoice.includes(card.id)) return;
    if (memoryChoice.length === 2) {
      setMemoryChoice([card.id]);
      setMemoryMessage('');
      return;
    }
    const nextChoice = [...memoryChoice, card.id];
    setMemoryChoice(nextChoice);
    if (nextChoice.length === 2) {
      const first = MEMORY_CARDS.find((item) => item.id === nextChoice[0]);
      if (first?.pair === card.pair) {
        const matched = [...memoryMatched, card.pair];
        setMemoryMatched(matched);
        setMemoryMessage('Paire trouvée ! Bien joué !');
        if (matched.length === MEMORY_CARDS.length / 2) {
          setScore(matched.length);
          completeGame();
        }
      } else {
        setMemoryMessage('Pas encore ! Choisis une autre paire.');
      }
    }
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

        {activeGame === 'gaston-memory' && !finished && (
          <div className="rounded-lg bg-light-surface-container-low border-2 border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-sm text-light-primary">Mémoire de Gaston</span>
              <span className="font-label text-label-sm text-light-on-surface-variant">{memoryMatched.length} / 4 paires</span>
            </div>
            <h3 className="font-title text-title-lg text-light-on-surface text-center">Associe chaque objet à son indice !</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
              {MEMORY_CARDS.map((card) => {
                const visible = memoryChoice.includes(card.id) || memoryMatched.includes(card.pair);
                return (
                  <button key={card.id} type="button" onClick={() => chooseMemoryCard(card)}
                    className={`min-h-28 rounded-lg border-2 border-b-4 p-gutter-sm flex flex-col items-center justify-center gap-2 ${visible ? 'bg-light-secondary-container border-light-secondary' : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-light-primary'}`}>
                    {visible ? (
                      <>
                        <span className="material-symbols-outlined text-headline-lg text-light-primary">{card.icon}</span>
                        <span className="font-title text-title-sm text-light-on-surface">{card.label}</span>
                      </>
                    ) : <span className="material-symbols-outlined text-headline-lg text-light-on-surface-variant">help</span>}
                  </button>
                );
              })}
            </div>
            {memoryMessage && <p className="font-title text-title-md text-light-secondary text-center">{memoryMessage}</p>}
            <button type="button" onClick={() => { setActiveGame(null); setMemoryChoice([]); }} className="self-start font-label text-label-sm text-light-on-surface-variant underline">Quitter le jeu</button>
          </div>
        )}

        {activeGame && activeGame !== 'gaston-memory' && !finished && current && (
          <div className="rounded-lg bg-light-surface-container-low border-2 border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-sm text-light-primary">{game?.title}</span>
              <span className="font-label text-label-sm text-light-on-surface-variant">Question {round + 1} / {questions.length}</span>
            </div>
            <h3 className="font-title text-title-lg text-light-on-surface text-center">{current.prompt}</h3>
            {activeGame === 'gaston-count' && (
              <div className="flex justify-center gap-3 py-gutter-sm" aria-label={`${current.count} objets`}>
                {Array.from({ length: current.count ?? 0 }, (_, index) => (
                  <span key={index} className="material-symbols-outlined text-display-lg-mobile text-light-primary">{current.icon || 'circle'}</span>
                ))}
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
              {current.options.map((option) => {
                const object = OBJECTS.find((item) => item.name === option);
                return (
                  <button key={option} type="button" disabled={!!feedback} onClick={() => answer(option)}
                    className="min-h-24 bg-light-surface-container-lowest border-2 border-b-4 border-light-outline-variant hover:border-light-primary disabled:opacity-75 rounded-lg p-gutter-md flex flex-col items-center justify-center gap-2 cursor-pointer">
                    {object && <span className="material-symbols-outlined text-display-lg-mobile text-light-primary">{object.icon}</span>}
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
            <p className="font-body text-body-md text-light-on-secondary-container">Tu as réussi {score} défi(s). Tu gagnes {game?.xp ?? 0} XP.</p>
            <button type="button" onClick={() => setActiveGame(null)} className="px-gutter-lg py-2.5 rounded-md bg-light-secondary text-light-on-secondary border-2 border-b-4 border-light-on-secondary-container font-label cursor-pointer">Retour aux jeux</button>
          </div>
        )}
      </div>
    </section>
  );
};
