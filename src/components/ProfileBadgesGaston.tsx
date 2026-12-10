import React, { useState } from 'react';
import { ASSETS } from '../data/ivoireData';
import { GastonOutfit, UserProgress } from '../types/ivoire';
import { playWarmTone } from '../utils/audio';
import { AvatarPicker, CHILD_AVATARS, ChildAvatarId } from './AvatarPicker';

interface ProfileBadgesGastonProps {
  progress: UserProgress;
  onSelectOutfit: (outfit: GastonOutfit) => void;
  onSelectAvatar: (avatarId: ChildAvatarId) => void;
  onUpdateName: (name: string) => void;
  onChangeLanguageOrAge: () => void;
}

const OUTFITS: { id: GastonOutfit; icon: string }[] = [
  { id: 'Écharpe Kita', icon: 'checkroom' },
  { id: 'Casque Audio', icon: 'headphones' },
  { id: 'Chapeau Sénoufo', icon: 'school' },
  { id: "Boussole d'Or", icon: 'explore' },
];

export const ProfileBadgesGaston: React.FC<ProfileBadgesGastonProps> = ({
  progress,
  onSelectOutfit,
  onSelectAvatar,
  onUpdateName,
  onChangeLanguageOrAge,
}) => {
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(progress.name);

  const level = Math.max(1, Math.floor(progress.totalXp / 120));
  const badgeCount =
    4 +
    (progress.completedLessonIds.length >= 2 ? 1 : 0) +
    (progress.discoveredPeupleIds.length >= 3 ? 1 : 0);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (trimmed) {
      onUpdateName(trimmed);
    }
    setEditingName(false);
  };

  const gastonImg =
    progress.gastonOutfit === 'Casque Audio' ? ASSETS.gastonListening : ASSETS.gastonMascot;

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-gutter-md lg:px-gutter-lg py-gutter-lg flex flex-col gap-gutter-lg pb-24 lg:pb-gutter-lg">
      {/* Top Grid: Child Profile + Gaston Customization */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        {/* Profile Summary */}
        <article className="lg:col-span-5 bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md min-w-0">
              <div className="w-16 h-16 rounded-full bg-light-secondary-container flex items-center justify-center border-2 border-light-secondary shrink-0 text-4xl" aria-label="Avatar de l'enfant">
                {CHILD_AVATARS.find((avatar) => avatar.id === progress.avatarId)?.emoji || '👧🏾'}
              </div>
              <div className="flex flex-col min-w-0">
                {editingName ? (
                  <form onSubmit={handleSaveName} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      className="px-2 py-1 rounded-sm border border-light-primary bg-light-surface-container-low font-title text-title-md text-light-on-surface w-36"
                      aria-label="Prénom de l'enfant"
                    />
                    <button
                      type="submit"
                      className="px-2 py-1 rounded-sm bg-light-secondary text-light-on-secondary font-label text-label-sm cursor-pointer"
                    >
                      OK
                    </button>
                  </form>
                ) : (
                  <div className="flex items-center gap-2">
                    <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-light-on-surface truncate">
                      {progress.name}
                    </h1>
                    <button
                      type="button"
                      onClick={() => {
                        setNameInput(progress.name);
                        setEditingName(true);
                      }}
                      aria-label="Modifier le prénom"
                      className="w-7 h-7 rounded-full hover:bg-light-surface-container flex items-center justify-center text-light-on-surface-variant cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-body-md">edit</span>
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  onClick={onChangeLanguageOrAge}
                  className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary text-left cursor-pointer"
                >
                  Parcours {progress.ageGroup} ans • {progress.selectedLanguage} Niveau {level}
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-gutter-sm">
            <div className="p-3 rounded-md bg-light-surface-container-low text-center">
              <span className="font-mono text-title-lg text-light-primary block tabular-nums">
                {progress.streakDays} j
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Série
              </span>
            </div>
            <div className="p-3 rounded-md bg-light-surface-container-low text-center">
              <span className="font-mono text-title-lg text-light-secondary block tabular-nums">
                {progress.totalXp}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                XP total
              </span>
            </div>
            <div className="p-3 rounded-md bg-light-surface-container-low text-center">
              <span className="font-mono text-title-lg text-light-tertiary block tabular-nums">
                {badgeCount}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Badges
              </span>
            </div>
          </div>
        </article>

        {/* Gaston Customization Card */}
        <article className="lg:col-span-7 bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-lg flex flex-col sm:flex-row items-center gap-gutter-lg">
          <div className="flex flex-col items-center gap-gutter-xs shrink-0">
            <div className="relative">
              <img
                src={gastonImg}
                alt="Gaston personnalisé"
                referrerPolicy="no-referrer"
                className="w-28 h-28 rounded-lg object-cover border-2 border-light-primary bg-light-surface-container-low"
              />
              <span
                className="absolute -top-2 -right-2 w-9 h-9 rounded-full bg-ivorian-orange text-light-on-primary border-2 border-light-surface-container-lowest flex items-center justify-center shadow-sm"
                title={progress.gastonOutfit}
              >
                <span className="material-symbols-outlined text-title-md">
                  {OUTFITS.find((o) => o.id === progress.gastonOutfit)?.icon || 'checkroom'}
                </span>
              </span>
            </div>
            <span className="px-3 py-1 rounded-full bg-light-surface-container text-light-primary font-label text-label-sm">
              {progress.gastonOutfit}
            </span>
          </div>

          <div className="flex-1 flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              Personnalise Gaston !
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Choisis un accessoire débloqué avec tes XP pour habiller ton compagnon.
            </p>
            <div className="grid grid-cols-2 gap-gutter-sm">
              {OUTFITS.map((outfit) => {
                const active = progress.gastonOutfit === outfit.id;
                return (
                  <button
                    key={outfit.id}
                    type="button"
                    onClick={() => {
                      onSelectOutfit(outfit.id);
                      playWarmTone(620, 0.1);
                    }}
                    className={`px-3 py-2 rounded-md border-2 font-label text-label-md text-light-on-surface text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-light-surface-container border-light-primary'
                        : 'bg-light-surface-container-lowest border-light-outline-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    {outfit.id}
                  </button>
                );
              })}
            </div>
          </div>
        </article>
      </section>

      {/* Child avatar customization */}
      <section className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-headline text-headline-sm text-light-on-surface">Mon avatar</h2>
          <span className="font-label text-label-sm text-light-secondary">Personnalisation</span>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant">Change ton personnage quand tu veux. Ton choix est enregistré dans ton profil.</p>
        <AvatarPicker value={progress.avatarId || 'aya'} onChange={onSelectAvatar} compact />
      </section>

      {/* Badges & Trophies */}
      <section className="flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-md text-light-on-surface">
          Badges & Trophées
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          <article className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-md flex flex-col items-center text-center gap-gutter-xs">
            <div className="w-14 h-14 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
              <span className="material-symbols-outlined material-symbols-filled text-headline-md" aria-hidden="true">
                waving_hand
              </span>
            </div>
            <h3 className="font-title text-title-md text-light-on-surface">Premier Akwaba</h3>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              1re leçon de salutations réussie
            </p>
          </article>

          <article className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-md flex flex-col items-center text-center gap-gutter-xs">
            <div className="w-14 h-14 rounded-full bg-light-surface-container text-light-primary flex items-center justify-center">
              <span className="material-symbols-outlined material-symbols-filled text-headline-md" aria-hidden="true">
                local_fire_department
              </span>
            </div>
            <h3 className="font-title text-title-md text-light-on-surface">
              Flamme {progress.streakDays} jours
            </h3>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Une semaine complète de pratique
            </p>
          </article>

          <article className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-md flex flex-col items-center text-center gap-gutter-xs">
            <div className="w-14 h-14 rounded-full bg-light-tertiary text-light-on-tertiary flex items-center justify-center">
              <span className="material-symbols-outlined material-symbols-filled text-headline-md" aria-hidden="true">
                mic
              </span>
            </div>
            <h3 className="font-title text-title-md text-light-on-surface">Voix d'Or</h3>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {progress.spokenWordsCount} mots prononcés avec Gaston
            </p>
          </article>

          <article className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-md flex flex-col items-center text-center gap-gutter-xs">
            <div
              className={`w-14 h-14 rounded-full flex items-center justify-center ${
                progress.discoveredPeupleIds.length >= 3
                  ? 'bg-light-secondary-container text-light-on-secondary-container'
                  : 'bg-light-surface-container-high text-light-on-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                public
              </span>
            </div>
            <h3 className="font-title text-title-md text-light-on-surface">Explorateur Akan</h3>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {Math.min(3, progress.discoveredPeupleIds.length)} / 3 peuples découverts
            </p>
          </article>
        </div>
      </section>

      {/* Learning History */}
      <section className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-sm text-light-on-surface">
          Historique récent
        </h2>
        <div className="divide-y divide-light-outline-variant">
          {progress.history.map((entry) => (
            <div key={entry.id} className="py-3 flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col">
                <span className="font-title text-title-md text-light-on-surface">
                  {entry.title}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {entry.meta}
                </span>
              </div>
              <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-label-sm tabular-nums shrink-0">
                +{entry.xp} XP
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};
