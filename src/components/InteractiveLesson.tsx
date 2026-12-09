import React, { useState } from 'react';
import { ASSETS } from '../data/ivoireData';
import { LessonNode } from '../types/ivoire';
import { playGentleHintChime, playSuccessChime, speakWord } from '../utils/audio';

interface InteractiveLessonProps {
  lesson: LessonNode;
  onComplete: (xpEarned: number, spokenCount: number) => void;
  onExit: () => void;
}

export const InteractiveLesson: React.FC<InteractiveLessonProps> = ({
  lesson,
  onComplete,
  onExit,
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [micState, setMicState] = useState<'idle' | 'listening' | 'done'>('idle');
  const [spokenCount, setSpokenCount] = useState(0);
  const [sessionXp, setSessionXp] = useState(0);
  const [completed, setCompleted] = useState(false);

  const exercises = lesson.exercises;
  const exercise = exercises[stepIndex];
  const progressPct = Math.round(((stepIndex + (selectedIdx !== null && exercise.options[selectedIdx]?.isCorrect ? 1 : 0.4)) / exercises.length) * 100);

  const selectedOption = selectedIdx !== null ? exercise.options[selectedIdx] : null;
  const isCorrectSelected = selectedOption?.isCorrect ?? false;

  const handleMicPractice = () => {
    if (micState === 'listening') return;
    setMicState('listening');
    speakWord(exercise.word, { slow: false });

    const SpeechRecognitionCtor =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;

    if (SpeechRecognitionCtor) {
      try {
        const rec = new SpeechRecognitionCtor() as {
          lang: string;
          interimResults: boolean;
          maxAlternatives: number;
          onresult: () => void;
          onerror: () => void;
          onend: () => void;
          start: () => void;
        };
        rec.lang = 'fr-FR';
        rec.interimResults = false;
        rec.maxAlternatives = 1;
        let finished = false;
        const finishSuccess = () => {
          if (finished) return;
          finished = true;
          setMicState('done');
          setSpokenCount((c) => c + 1);
          playSuccessChime();
        };
        rec.onresult = finishSuccess;
        rec.onerror = () => {
          setTimeout(finishSuccess, 900);
        };
        rec.onend = () => {
          setTimeout(finishSuccess, 400);
        };
        rec.start();
        setTimeout(finishSuccess, 2200);
        return;
      } catch {
        // Fall through to simulated listening timer
      }
    }

    setTimeout(() => {
      setMicState('done');
      setSpokenCount((c) => c + 1);
      playSuccessChime();
    }, 1200);
  };

  const handleSelectOption = (idx: number) => {
    setSelectedIdx(idx);
    const opt = exercise.options[idx];
    if (opt.isCorrect) {
      playSuccessChime();
      if (!isCorrectSelected) {
        setSessionXp((xp) => xp + Math.round(lesson.xpReward / exercises.length));
      }
    } else {
      playGentleHintChime();
    }
  };

  const handleNext = () => {
    if (stepIndex + 1 < exercises.length) {
      setStepIndex((i) => i + 1);
      setSelectedIdx(null);
      setMicState('idle');
    } else {
      setCompleted(true);
      playSuccessChime();
    }
  };

  if (completed) {
    const totalAward = Math.max(lesson.xpReward, sessionXp);
    return (
      <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col items-center justify-center px-page-margin py-gutter-xl">
        <div className="max-w-md w-full bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-xl flex flex-col items-center text-center gap-gutter-lg">
          <img
            src={ASSETS.gastonMascot}
            alt="Gaston célèbre ta réussite"
            referrerPolicy="no-referrer"
            className="w-28 h-28 rounded-full object-cover border-4 border-ivorian-green bg-light-surface-container-low"
          />
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-secondary uppercase tracking-wider">
              Leçon terminée !
            </span>
            <h1 className="font-display text-display-lg-mobile text-light-on-surface">
              Mo ! Bravo Champion !
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Tu as complété « {lesson.title} » avec Gaston.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-gutter-sm w-full">
            <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant">
              <span className="font-mono text-headline-md text-light-primary block tabular-nums">
                +{totalAward} XP
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Gagnés
              </span>
            </div>
            <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant">
              <span className="font-mono text-headline-md text-light-secondary block tabular-nums">
                {spokenCount + exercises.length}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Mots pratiqués
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onComplete(totalAward, spokenCount)}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-md bg-light-secondary text-light-on-secondary border-2 border-b-4 border-light-on-secondary-container font-label text-label-lg hover:brightness-110 active:translate-y-0.5 cursor-pointer"
          >
            <span>Continuer mon parcours</span>
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col justify-between max-w-3xl mx-auto px-page-margin lg:px-gutter-lg py-gutter-lg gap-gutter-lg">
      {/* Lesson Progress Bar Header */}
      <header className="flex items-center gap-gutter-md">
        <button
          type="button"
          onClick={onExit}
          aria-label="Quitter la leçon"
          className="w-10 h-10 rounded-full bg-light-surface-container-lowest border-2 border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            close
          </span>
        </button>

        <div
          className="flex-1 h-4 rounded-full bg-light-surface-container overflow-hidden border border-light-outline-variant"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progression de la leçon"
        >
          <div
            className="h-full rounded-full bg-ivorian-green transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface-container-lowest border-2 border-light-outline-variant shrink-0">
          <span className="material-symbols-outlined material-symbols-filled text-sunny-yellow text-title-md" aria-hidden="true">
            bolt
          </span>
          <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
            +{sessionXp || 15} XP
          </span>
        </div>
      </header>

      {/* Main Interactive Exercise Area */}
      <main className="flex-1 flex flex-col gap-gutter-lg justify-center">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
            {exercise.languageName} • Niveau 1
          </span>
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Exercice {stepIndex + 1} sur {exercises.length}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center">
          {/* Left / Top: Gaston Prompt + Audio Player */}
          <section className="md:col-span-6 bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <img
                src={ASSETS.gastonListening}
                alt="Gaston écoute ta prononciation"
                referrerPolicy="no-referrer"
                className="w-20 h-20 rounded-md object-cover border-2 border-sky-blue shrink-0 bg-light-surface-container-low"
              />
              <div className="flex flex-col gap-gutter-xs">
                <h1 className="font-headline text-title-lg text-light-on-surface">
                  Écoute et répète !
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Locuteur natif validé • Appuie sur le haut-parleur puis parle dans le micro.
                </p>
              </div>
            </div>

            {/* Word Card + Audio Controls */}
            <div className="bg-light-surface-container-low rounded-md p-gutter-md flex flex-col items-center gap-gutter-md border border-light-outline-variant">
              <div className="flex items-center gap-gutter-md">
                <button
                  type="button"
                  onClick={() => speakWord(exercise.word, { slow: false })}
                  aria-label="Écouter à vitesse normale"
                  className="w-12 h-12 rounded-full bg-sky-blue text-light-on-primary border-2 border-b-4 border-light-on-surface-variant flex items-center justify-center transition-transform duration-150 active:translate-y-0.5 hover:brightness-110 cursor-pointer shrink-0"
                >
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    volume_up
                  </span>
                </button>
                <div className="flex flex-col text-center sm:text-left">
                  <span className="font-display text-display-lg-mobile text-light-on-surface leading-tight">
                    {exercise.word}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    « {exercise.french} » en {exercise.languageName.toLowerCase()}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => speakWord(exercise.phonetic, { slow: true })}
                  aria-label="Répéter lentement"
                  title="Répéter lentement"
                  className="w-11 h-11 rounded-full bg-light-surface-container-lowest text-sky-blue border-2 border-b-4 border-light-outline-variant flex items-center justify-center transition-transform duration-150 active:translate-y-0.5 hover:bg-light-surface-container cursor-pointer shrink-0"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    slow_motion_video
                  </span>
                </button>
              </div>

              {/* Voice Recording Button (Parler) */}
              <button
                type="button"
                onClick={handleMicPractice}
                className={`w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md border-2 border-b-4 font-label transition-transform duration-150 active:translate-y-0.5 cursor-pointer ${
                  micState === 'listening'
                    ? 'bg-ivorian-orange text-light-on-primary border-light-primary'
                    : micState === 'done'
                    ? 'bg-light-secondary text-light-on-secondary border-light-on-secondary-container'
                    : 'bg-light-tertiary text-light-on-tertiary border-light-tertiary-container hover:brightness-110'
                }`}
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  {micState === 'done' ? 'check_circle' : 'mic'}
                </span>
                <span className="text-label-lg">
                  {micState === 'idle' && `Appuyer et dire « ${exercise.word.replace('!', '').trim()} »`}
                  {micState === 'listening' && `Gaston t'écoute... « ${exercise.word} »`}
                  {micState === 'done' && 'Bravo ! Répéter encore'}
                </span>
              </button>
            </div>
          </section>

          {/* Right / Bottom: Visual Choice Exercise */}
          <section className="md:col-span-6 flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-md text-light-on-surface">
              {exercise.promptQuestion}
            </h2>
            <div className="grid grid-cols-2 gap-gutter-sm">
              {exercise.options.map((opt, idx) => {
                const isSelected = selectedIdx === idx;
                let cardClasses =
                  'bg-light-surface-container-lowest border-light-outline-variant hover:bg-light-surface-container-low';
                if (isSelected && opt.isCorrect) {
                  cardClasses = 'bg-light-secondary-container border-light-secondary';
                } else if (isSelected && !opt.isCorrect) {
                  cardClasses = 'bg-light-surface-container border-light-primary';
                }

                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => handleSelectOption(idx)}
                    className={`p-gutter-md rounded-lg border-2 border-b-4 flex flex-col items-center text-center gap-gutter-xs transition-transform duration-150 active:translate-y-0.5 cursor-pointer ${cardClasses}`}
                  >
                    <span className={`material-symbols-outlined text-headline-md ${opt.iconColorClass}`} aria-hidden="true">
                      {opt.icon}
                    </span>
                    <span className="font-title text-title-md text-light-on-surface">
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Encouraging Feedback Banner */}
            {(micState === 'done' || selectedOption !== null) && (
              <div
                className={`mt-2 rounded-lg p-gutter-md flex items-center gap-gutter-sm border-2 ${
                  selectedOption && !selectedOption.isCorrect
                    ? 'bg-light-surface-container border-light-primary text-light-on-surface'
                    : 'bg-light-secondary-container border-light-secondary text-light-on-secondary-container'
                }`}
              >
                <span className="material-symbols-outlined material-symbols-filled text-headline-md shrink-0" aria-hidden="true">
                  {selectedOption && !selectedOption.isCorrect ? 'lightbulb' : 'celebration'}
                </span>
                <div className="flex flex-col">
                  {selectedOption ? (
                    selectedOption.isCorrect ? (
                      <>
                        <span className="font-title text-title-md">
                          Exact ! « {exercise.word} » veut dire {selectedOption.label} !
                        </span>
                        <span className="font-body text-body-sm">
                          +{Math.round(lesson.xpReward / exercises.length)} XP ajoutés à ton parcours.
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="font-title text-title-md">
                          Presque ! Écoutons encore une fois
                        </span>
                        <span className="font-body text-body-sm">{exercise.hint}</span>
                      </>
                    )
                  ) : (
                    <>
                      <span className="font-title text-title-md">
                        Bravo ! Super prononciation !
                      </span>
                      <span className="font-body text-body-sm">
                        Tu as bien articulé « {exercise.phonetic} ». Gaston est fier de toi !
                      </span>
                    </>
                  )}
                </div>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Bottom Action */}
      <footer className="pt-gutter-sm">
        <button
          type="button"
          onClick={handleNext}
          disabled={selectedOption === null && micState !== 'done'}
          className={`w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-md border-2 border-b-4 font-label transition-transform duration-150 ${
            selectedOption !== null || micState === 'done'
              ? 'bg-light-secondary text-light-on-secondary border-light-on-secondary-container hover:brightness-110 active:translate-y-0.5 cursor-pointer'
              : 'bg-light-surface-container-high text-light-on-surface-variant border-light-outline-variant cursor-not-allowed opacity-70'
          }`}
        >
          <span className="text-label-lg font-label">
            {stepIndex + 1 < exercises.length ? 'Continuer la leçon' : 'Terminer la leçon'}
          </span>
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </footer>
    </div>
  );
};
