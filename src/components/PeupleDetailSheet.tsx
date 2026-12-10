import React, { useState } from 'react';
import { ASSETS } from '../data/ivoireData';
import { Peuple } from '../types/ivoire';
import { speakWord } from '../utils/audio';

interface PeupleDetailSheetProps {
  peuple: Peuple;
  onBack: () => void;
  onStartInteractiveCourse: (peupleId: string) => void;
}

export const PeupleDetailSheet: React.FC<PeupleDetailSheetProps> = ({
  peuple,
  onBack,
  onStartInteractiveCourse,
}) => {
  const [activeTab, setActiveTab] = useState<'langue' | 'culture' | 'contes'>('langue');
  const [playingVocabId, setPlayingVocabId] = useState<string | null>(null);
  const [storyPlaying, setStoryPlaying] = useState(false);

  const handlePlayVocab = (id: string, word: string) => {
    setPlayingVocabId(id);
    speakWord(word, { onEnd: () => setPlayingVocabId(null) });
    setTimeout(() => setPlayingVocabId((curr) => (curr === id ? null : curr)), 1600);
  };

  const handlePlayStory = () => {
    setStoryPlaying(true);
    speakWord(`${peuple.history.storyTitle}. ${peuple.history.storyText}`, {
      onEnd: () => setStoryPlaying(false),
    });
  };

  const getCategoryColor = (index: number) => {
    const colors = ['text-light-primary', 'text-light-secondary', 'text-light-tertiary'];
    return colors[index % colors.length];
  };

  return (
    <div className="flex-1 flex flex-col min-w-0">
      {/* Contextual Detail Subheader */}
      <div className="bg-light-surface-container-lowest border-b-2 border-light-outline-variant px-gutter-md lg:px-gutter-lg py-3 flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-light-surface-container-low border-2 border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Peuples</span>
          </button>
          <span className="font-title text-title-lg text-light-on-surface truncate">
            {peuple.name}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onStartInteractiveCourse(peuple.id)}
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-md bg-light-primary text-light-on-primary border-2 border-b-4 border-light-primary-container font-label text-label-md transition-transform duration-150 active:translate-y-0.5 hover:brightness-110 cursor-pointer shrink-0"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            play_arrow
          </span>
          <span className="whitespace-nowrap">Parcours quotidien</span>
        </button>
      </div>

      <main className="flex-1 max-w-6xl w-full mx-auto px-gutter-md lg:px-gutter-lg py-gutter-lg flex flex-col gap-gutter-lg pb-24 lg:pb-gutter-lg">
        {/* Hero Card: Identity + Location + Verification */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-lg items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="px-3 py-1 rounded-full bg-light-surface-container text-light-primary font-label text-label-sm">
                Famille {peuple.family}
              </span>
              <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm inline-flex items-center gap-1">
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                  verified
                </span>
                {peuple.status === 'PUBLIE' ? 'Publié' : peuple.status === 'VALIDÉ' ? 'Validé' : peuple.status === 'EN VÉRIFICATION' ? 'En vérification' : 'Brouillon'}
              </span>
            </div>
            <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-light-on-surface">
              {peuple.heroTitle}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Localisation : {peuple.region}. Langue parlée : {peuple.language}.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm pt-gutter-xs">
              <div className="p-3 rounded-md bg-light-surface-container-low border border-light-outline-variant">
                <span className="font-label text-label-sm text-light-on-surface-variant block">
                  Région
                </span>
                <span className="font-title text-title-md text-light-on-surface">
                  {peuple.regionShort}
                </span>
              </div>
              <div className="p-3 rounded-md bg-light-surface-container-low border border-light-outline-variant">
                <span className="font-label text-label-sm text-light-on-surface-variant block">
                  Artisanat
                </span>
                <span className="font-title text-title-md text-light-on-surface">
                  {peuple.craft}
                </span>
              </div>
              <div className="p-3 rounded-md bg-light-surface-container-low border border-light-outline-variant">
                <span className="font-label text-label-sm text-light-on-surface-variant block">
                  Musique
                </span>
                <span className="font-title text-title-md text-light-on-surface">
                  {peuple.music}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <img
              src={peuple.image || ASSETS.ivoryCoastMap}
              alt={`${peuple.craft} et patrimoine ${peuple.name}`}
              referrerPolicy="no-referrer"
              className="w-full h-56 object-cover rounded-lg border-2 border-light-outline-variant bg-light-surface-container-low"
            />
          </div>
        </section>

        {/* Section Tabs */}
        <section className="flex flex-col gap-gutter-md">
          <div
            role="tablist"
            aria-label="Sections de la fiche peuple"
            className="inline-flex flex-wrap gap-gutter-sm p-1.5 rounded-lg bg-light-surface-container self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'langue'}
              onClick={() => setActiveTab('langue')}
              className={`px-gutter-md py-2 rounded-md font-label text-label-md cursor-pointer transition-colors ${
                activeTab === 'langue'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-high'
              }`}
            >
              Langue & Audio
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'culture'}
              onClick={() => setActiveTab('culture')}
              className={`px-gutter-md py-2 rounded-md font-label text-label-md cursor-pointer transition-colors ${
                activeTab === 'culture'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-high'
              }`}
            >
              Culture & Traditions
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'contes'}
              onClick={() => setActiveTab('contes')}
              className={`px-gutter-md py-2 rounded-md font-label text-label-md cursor-pointer transition-colors ${
                activeTab === 'contes'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-high'
              }`}
            >
              Histoire & Contes
            </button>
          </div>

          {/* Panel 1: Langue & Audio */}
          {activeTab === 'langue' && (
            <div role="tabpanel" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
              {peuple.vocab.map((item, idx) => {
                const isPlaying = playingVocabId === item.id;
                return (
                  <article
                    key={item.id}
                    className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-md flex items-center justify-between gap-gutter-sm"
                  >
                    <div className="flex flex-col">
                      <span className={`font-label text-label-sm ${getCategoryColor(idx)}`}>
                        {item.category}
                      </span>
                      <span className="font-title text-title-lg text-light-on-surface">
                        {item.word}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {item.french}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handlePlayVocab(item.id, item.phonetic || item.word)}
                      aria-label={`Écouter ${item.word}`}
                      className={`w-11 h-11 rounded-full border-2 border-b-4 border-light-on-surface-variant flex items-center justify-center shrink-0 transition-transform active:translate-y-0.5 cursor-pointer ${
                        isPlaying ? 'bg-ivorian-green text-light-on-secondary' : 'bg-sky-blue text-light-on-primary'
                      }`}
                    >
                      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                        {isPlaying ? 'graphic_eq' : 'volume_up'}
                      </span>
                    </button>
                  </article>
                );
              })}
            </div>
          )}

          {/* Panel 2: Culture & Traditions */}
          {activeTab === 'culture' && (
            <div role="tabpanel" className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <article className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
                <h2 className="font-title text-title-lg text-light-on-surface">
                  {peuple.culture.craftTitle}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                  {peuple.culture.craftText}
                </p>
              </article>
              <article className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
                <h2 className="font-title text-title-lg text-light-on-surface">
                  {peuple.culture.musicTitle}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                  {peuple.culture.musicText}
                </p>
              </article>
            </div>
          )}

          {/* Panel 3: Histoire & Contes */}
          {activeTab === 'contes' && (
            <div role="tabpanel" className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <article className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
                <h2 className="font-title text-title-lg text-light-on-surface">
                  {peuple.history.originsTitle}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                  {peuple.history.originsText}
                </p>
              </article>
              <article className="bg-light-surface-container-lowest border-2 border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-sm">
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    {peuple.history.storyTitle}
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                    {peuple.history.storyText}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handlePlayStory}
                  className="self-start inline-flex items-center gap-2 px-gutter-md py-2 rounded-md bg-light-tertiary text-light-on-tertiary border-2 border-b-4 border-light-tertiary-container font-label text-label-md cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {storyPlaying ? 'graphic_eq' : 'auto_stories'}
                  </span>
                  <span>{storyPlaying ? 'Lecture en cours...' : 'Écouter avec Gaston'}</span>
                </button>
              </article>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};
