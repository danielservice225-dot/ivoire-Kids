import React, { useState } from 'react';
import { ASSETS } from '../data/ivoireData';
import { AgeGroup } from '../types/ivoire';
import { INITIAL_PEUPLES } from '../data/ivoireData';
import { speakWord } from '../utils/audio';
import { AvatarPicker, ChildAvatarId } from './AvatarPicker';

interface OnboardingScreenProps {
  initialAge: AgeGroup;
  initialPeupleId: string;
  initialAvatarId?: string;
  onStart: (age: AgeGroup, peupleId: string, avatarId: ChildAvatarId) => void;
  onLogout: () => void;
}

const AGE_OPTIONS: { id: AgeGroup; label: string; desc: string; icon: string; iconColor: string }[] = [
  { id: '5-7', label: '5–7 ans', desc: 'Images & sons', icon: 'palette', iconColor: 'text-ivorian-orange' },
  { id: '8-10', label: '8–10 ans', desc: 'Mots & dialogues', icon: 'chat_bubble', iconColor: 'text-light-primary' },
  { id: '11-12', label: '11–12+ ans', desc: 'Culture & histoire', icon: 'auto_stories', iconColor: 'text-soft-violet' },
];

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  initialAge,
  initialPeupleId,
  initialAvatarId = 'aya',
  onStart,
  onLogout,
}) => {
  const [selectedAge, setSelectedAge] = useState<AgeGroup>(initialAge);
  const [selectedPeupleId, setSelectedPeupleId] = useState<string>(initialPeupleId);
  const [selectedAvatarId, setSelectedAvatarId] = useState<ChildAvatarId>((initialAvatarId as ChildAvatarId) || 'aya');
  const selectedPeuple = INITIAL_PEUPLES.find((peuple) => peuple.id === selectedPeupleId) || INITIAL_PEUPLES[0];

  const handleSelectPeuple = (peupleId: string) => {
    setSelectedPeupleId(peupleId);
    const peuple = INITIAL_PEUPLES.find((item) => item.id === peupleId);
    if (peuple) speakWord(peuple.greeting);
  };

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col justify-between max-w-md mx-auto px-page-margin py-gutter-lg gap-gutter-lg">
      {/* Top Brand & Existing Account */}
      <header className="flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          <div className="w-10 h-10 rounded-md bg-ivorian-orange flex items-center justify-center border-2 border-b-4 border-light-primary shrink-0">
            <span className="material-symbols-outlined material-symbols-filled text-light-on-primary text-headline-sm" aria-hidden="true">
              explore
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-headline-sm text-light-on-surface leading-none whitespace-nowrap">
              Ivoire Kids
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap">
              Nos langues, nos cultures
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="px-gutter-md py-2 rounded-full bg-light-surface-container-lowest border-2 border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Déjà inscrit
        </button>
      </header>

      {/* Main Onboarding Flow */}
      <main className="flex flex-col gap-gutter-lg">
        {/* Mascot Welcome Hero */}
        <section className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-md flex items-center gap-gutter-md">
          <div className="w-24 h-24 rounded-md overflow-hidden shrink-0 border-2 border-light-outline-variant bg-light-surface-container-low">
            <img
              src={ASSETS.gastonMascot}
              alt="Gaston le petit éléphant d'Ivoire Kids"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="self-start font-label text-label-sm text-light-secondary">
              Gaston t'accueille
            </span>
            <h1 className="font-display text-display-lg-mobile text-light-on-surface text-balance">
              Akwaba ! Prêt à explorer ?
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Nos langues, nos cultures, notre fierté ! Choisis ton âge et le peuple que tu souhaites découvrir.
            </p>
          </div>
        </section>

        {/* Step 1: Age Group */}
        <section className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              1. Quel âge as-tu ?
            </h2>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Parcours adapté
            </span>
          </div>
          <div className="grid grid-cols-3 gap-gutter-sm" role="radiogroup" aria-label="Choix de la tranche d'âge">
            {AGE_OPTIONS.map((age) => {
              const isSelected = selectedAge === age.id;
              return (
                <button
                  key={age.id}
                  type="button"
                  onClick={() => setSelectedAge(age.id)}
                  aria-pressed={isSelected}
                  className={`flex flex-col items-center text-center gap-gutter-xs p-3 rounded-md border-2 border-b-4 transition-transform duration-150 active:translate-y-0.5 cursor-pointer ${
                    isSelected
                      ? 'bg-light-surface-container border-light-primary'
                      : 'bg-light-surface-container-lowest border-light-outline-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-headline-md ${
                      isSelected ? 'text-light-primary' : age.iconColor
                    }`}
                    aria-hidden="true"
                  >
                    {age.icon}
                  </span>
                  <span className="font-title text-title-md text-light-on-surface whitespace-nowrap">
                    {age.label}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    {age.desc}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 2: Child avatar */}
        <section className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-headline text-headline-sm text-light-on-surface">2. Choisis ton avatar !</h2>
            <span className="font-label text-label-sm text-light-secondary">Ton personnage</span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">Choisis le compagnon qui te représentera dans Ivoire Kids. Tu pourras le changer plus tard.</p>
          <AvatarPicker value={selectedAvatarId} onChange={setSelectedAvatarId} />
        </section>

        {/* Step 3: Language Selection */}
        <section className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              3. Choisis ton premier peuple et sa langue
            </h2>
            <span className="font-label text-label-sm text-light-secondary">
              Langue & culture
            </span>
          </div>

          <div className="grid grid-cols-1 gap-gutter-sm">
            {INITIAL_PEUPLES.map((peuple) => {
              const isSelected = selectedPeupleId === peuple.id;
              return (
                <button
                  key={peuple.id}
                  type="button"
                  onClick={() => handleSelectPeuple(peuple.id)}
                  aria-pressed={isSelected}
                  className={`w-full flex items-center justify-between p-gutter-md rounded-lg border-2 border-b-4 text-left transition-transform duration-150 active:translate-y-0.5 cursor-pointer ${
                    isSelected
                      ? 'bg-light-surface-container border-light-primary'
                      : 'bg-light-surface-container-lowest border-light-outline-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  <div className="flex items-center gap-gutter-md">
                    <div className="w-12 h-12 rounded-md flex items-center justify-center shrink-0 bg-light-surface-container text-light-primary">
                      <span className="material-symbols-outlined text-headline-md" aria-hidden="true">groups</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-title text-title-lg text-light-on-surface">{peuple.name}</span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">{peuple.family} • {peuple.regionShort} • {peuple.language}</span>
                    </div>
                  </div>
                  <span className={`material-symbols-outlined text-headline-md shrink-0 ${
                    isSelected ? 'material-symbols-filled text-light-primary' : 'text-light-on-surface-variant'
                  }`} aria-hidden="true">{isSelected ? 'check_circle' : 'arrow_forward_ios'}</span>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      {/* Primary CTA & Parental Notice */}
      <footer className="flex flex-col gap-gutter-sm pt-gutter-sm">
        <button
          type="button"
          onClick={() => onStart(selectedAge, selectedPeupleId, selectedAvatarId)}
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-md bg-light-primary text-light-on-primary border-2 border-b-4 border-light-primary-container font-label transition-transform duration-150 hover:brightness-110 active:translate-y-0.5 active:border-b-2 cursor-pointer"
        >
          <span className="text-label-lg font-label">
            Découvrir le peuple {selectedPeuple.name.replace(/^Peuple /, '')} !
          </span>
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            arrow_forward
          </span>
        </button>
        <p className="text-center font-body text-body-sm text-light-on-surface-variant flex items-center justify-center gap-1">
          <span className="material-symbols-outlined text-body-md text-light-secondary" aria-hidden="true">
            verified_user
          </span>
          Espace protégé pour les enfants • Sans publicité
        </p>
      </footer>
    </div>
  );
};
